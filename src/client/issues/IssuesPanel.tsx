/**
 * Right-panel GitHub page: every open GitHub issue and pull request of one
 * Workspace, with the actions that turn one into work — start a new Session
 * bound to it, or bind the current Session to it.
 */
import { type CSSProperties, Fragment, type ReactNode, useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import type {
  WorkspaceId, WorkspaceIssueValue, WorkspaceIssuesValue,
} from '@deepseek-ai/dsh-api-workspace-controller/client'
import { relativeTime } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import {
  IconPinFillRegular, IconPinOutlineRegular, IconRefreshOutlineRegular, IconRightUpOutlineRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type {
  HostObservable, InjectFace, PropsHooks, PropsLocale, PropsRuntime,
} from '@deepseek-ai/dsh-client-ui-slots/client'
import css from './IssuesPanel.module.css'
import { ALL_WORKSPACES_KEY } from '../stores.ts'

/** Host actions the Issues page drives. */
export interface IssuesPanelInjected {
  hooks: {
    /** The Workspace currently selected in the switcher (or the All key). */
    selectedWorkspaceKey: HostObservable<string | undefined>
    /** Whether the Issues column is pinned open. */
    issuesPinned: HostObservable<boolean>
  }
  /** List one Workspace's open issues. */
  listIssues: (workspaceId: WorkspaceId) => Promise<WorkspaceIssuesValue>
  /** Read one issue's body for inline display. */
  getIssue: (workspaceId: WorkspaceId, number: number) => Promise<WorkspaceIssueValue>
  /** Link or unlink the current Session's issue. */
  bindSessionIssue: (sessionId: SessionId, issue: number | null) => Promise<void>
  /** Open a new Session already bound to the issue, with a prompt draft. */
  newSessionForIssue: (workspaceId: WorkspaceId, issue: number, title: string) => void
  /** Open a URL outside the harness. */
  openExternal: (url: string) => void
  /** Localized label for the synthetic "no label" filter chip. */
  noLabelText: string
  /** Toggle whether the Issues column stays pinned open. */
  toggleIssuesPin: () => void
  /** Localized label while pinned (action: unpin). */
  issuesPinOnLabel: string
  /** Localized label while not pinned (action: pin). */
  issuesPinOffLabel: string
}

/** Sentinel filter key standing for issues that carry no label at all. */
const NO_LABEL = '__no_label__'

/** GitHub numbers issues and pull requests in one sequence; a row says which. */
type IssueKind = 'issue' | 'pr'

/**
 * Read a row's kind, defaulting to a plain issue.
 * @param row - a list row (older Host responses carry no kind).
 * @returns the row kind.
 */
function issueKind(row: { readonly kind?: IssueKind }): IssueKind {
  return row.kind === 'pr' ? 'pr' : 'issue'
}

/** Props assembled by the right-panel tab seat. */
export type IssuesPanelProps = PropsRuntime<'sidebar.right.pane.tab'>
  & PropsLocale<'workspace'>
  & InjectFace<IssuesPanelInjected>
  & PropsHooks<IssuesPanelInjected['hooks']>

/** Markdown image syntax, the form GitHub issue bodies use for screenshots. */
const MARKDOWN_IMAGE = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/gu

/**
 * Last good issue list per Workspace, kept for the lifetime of the page. A
 * Workspace switch shows the cached list at once and revalidates in the
 * background, so the panel never blanks while reloading.
 */
const issuesCache = new Map<string, WorkspaceIssuesValue>()

/** Rewrite an HTML image tag into the markdown form so one renderer handles both. */
function normalizeIssueImages(body: string): string {
  return body.replace(
    /<img\b[^>]*?\bsrc\s*=\s*["'](https?:\/\/[^"']+)["'][^>]*>/giu,
    (_tag, src: string) => `![](${src})`,
  )
}

/**
 * Render an issue body with its inline images.
 * @param props - raw markdown body and localized copy.
 * @returns text blocks and images in source order.
 */
function IssueBody({ body, t }: { readonly body: string; readonly t: IssuesPanelProps['t'] }): ReactNode {
  const normalized = normalizeIssueImages(body)
  const parts: ReactNode[] = []
  let cursor = 0
  let index = 0
  for (const match of normalized.matchAll(MARKDOWN_IMAGE)) {
    /* v8 ignore next -- matchAll always reports an index. */
    const start = match.index ?? 0
    if (start > cursor) parts.push(<span key={`t${index}`} className={css.bodyText}>{normalized.slice(cursor, start)}</span>)
    parts.push(
      <img
        key={`i${index}`}
        className={css.bodyImage}
        src={match[2]}
        /* v8 ignore next -- the capture group is always a string. */
        alt={match[1] ?? ''}
        loading="lazy"
        referrerPolicy="no-referrer"
      />,
    )
    cursor = start + match[0].length
    index += 1
  }
  if (cursor < normalized.length) parts.push(<span key={`t${index}`} className={css.bodyText}>{normalized.slice(cursor)}</span>)
  /* v8 ignore next -- the caller renders the empty-body copy before this component. */
  if (parts.length === 0) parts.push(<span key="empty" className={css.bodyText}>{t('issues.noBody')}</span>)
  return <>{parts}</>
}

/**
 * Render the Workspace Issues page.
 * @param props - tab params, current Session, Host actions, and copy.
 * @returns the issue list with its selection actions.
 */
export function IssuesPanel({
  sessionId, useTabInfo, useWorkspaces, listIssues, getIssue, bindSessionIssue, newSessionForIssue,
  openExternal, noLabelText, toggleIssuesPin, issuesPinOnLabel, issuesPinOffLabel,
  useSelectedWorkspaceKey, useIssuesPinned, t,
}: IssuesPanelProps): ReactNode {
  const { tab } = useTabInfo()
  const params = tab.navigation.params as {
    readonly workspaceId?: WorkspaceId
    readonly issueNumber?: number
  } | undefined
  const items = useWorkspaces(state => state.items)
  const sessionIssues = useWorkspaces(state => state.sessionIssues ?? {})
  // Follow the left switcher's selected Workspace so the panel stays in sync
  // when the user flips Workspaces; an All/unknown selection falls back to the
  // tab's own target or the current Session's Workspace.
  const selectedKey = useSelectedWorkspaceKey(key => key)
  const issuesPinned = useIssuesPinned(value => value)
  const followedWorkspaceId = selectedKey !== undefined
    && selectedKey !== ALL_WORKSPACES_KEY
    && items.some(workspace => workspace.workspaceId === selectedKey)
    ? selectedKey as WorkspaceId
    : undefined
  const workspaceId = followedWorkspaceId
    ?? params?.workspaceId
    ?? items.find(workspace => workspace.sessionIds.includes(sessionId))?.workspaceId
  const [page, setPage] = useState<WorkspaceIssuesValue | null>(null)
  const [loading, setLoading] = useState(false)
  const [refresh, setRefresh] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  // Labels the user has filtered OUT. Empty means every label is included
  // (all checked), matching the old left-side Issues filter's default.
  const [excludedLabels, setExcludedLabels] = useState<ReadonlySet<string>>(() => new Set())
  const [detail, setDetail] = useState<{ readonly number: number; readonly value: WorkspaceIssueValue } | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  const loadDetail = (number: number): void => {
    /* v8 ignore next -- the list only renders once workspaceId resolved. */
    if (workspaceId === undefined) return
    setDetailLoading(true)
    setDetail(null)
    getIssue(workspaceId, number).then((value) => {
      setDetail({ number, value })
      setDetailLoading(false)
    }).catch((reason: unknown) => {
      console.warn('issue detail lookup failed:', reason)
      setDetail({ number, value: { status: 'unavailable', repo: null, reason: 'gh-failed' } })
      setDetailLoading(false)
    })
  }

  useEffect(() => {
    if (workspaceId === undefined) {
      setPage(null)
      setLoading(false)
      return
    }
    let cancelled = false
    // Stale-while-revalidate: show the cached list immediately, then always
    // reload and replace it with fresh data.
    const cached = issuesCache.get(workspaceId)
    if (cached !== undefined) setPage(cached)
    setLoading(true)
    listIssues(workspaceId).then((value) => {
      if (cancelled) return
      issuesCache.set(workspaceId, value)
      setPage(value)
      setLoading(false)
    }).catch((reason: unknown) => {
      if (cancelled) return
      console.warn('issue panel lookup failed:', reason)
      // Keep a list that is already on screen; only report the failure when
      // there is nothing cached to show for this Workspace.
      if (cached === undefined) setPage({ status: 'unavailable', repo: null, reason: 'gh-failed' })
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [workspaceId, refresh, listIssues])

  // Switching Workspace resets the label filter and any open issue body.
  useEffect(() => {
    setExcludedLabels(new Set())
    setSelected(null)
    setDetail(null)
  }, [workspaceId])

  const toggleExcluded = (key: string): void => {
    setExcludedLabels((current) => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const issues = page?.status === 'ok' ? page.issues : []
  const labels = useMemo(
    () => [...new Set(issues.flatMap(issue => issue.labels))].sort((a, b) => a.localeCompare(b)),
    [issues],
  )
  // Show an issue unless one of its labels is filtered out; unlabeled issues
  // follow the synthetic "no label" chip.
  const visibleIssues = issues.filter(issue => (issue.labels.length === 0
    ? !excludedLabels.has(NO_LABEL)
    : issue.labels.every(label => !excludedLabels.has(label))))
  const boundIssue = sessionIssues[sessionId]
  const selectedIssue = issues.find(issue => issue.number === selected)
  const requestedIssue = params?.issueNumber

  useEffect(() => {
    if (requestedIssue === undefined || !issues.some(issue => issue.number === requestedIssue)) return
    setSelected(requestedIssue)
    loadDetail(requestedIssue)
    // Only the requested tab parameter expands; later manual selection is the user's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedIssue, page])

  return (
    <div className={css.root}>
      <div className={css.header}>
        <span className={css.repo}>{page?.status === 'ok' ? page.repo ?? t('section.issues') : t('section.issues')}</span>
        {page?.status === 'ok' && (
          <span className={css.count}>{t('issues.openCount', { n: issues.length })}</span>
        )}
        {loading && <span className={css.refreshing}>{t('issues.refreshing')}</span>}
        <button
          type="button"
          className={clsx(css.pin, issuesPinned && css.pinOn)}
          aria-pressed={issuesPinned}
          aria-label={issuesPinned ? issuesPinOnLabel : issuesPinOffLabel}
          title={issuesPinned ? issuesPinOnLabel : issuesPinOffLabel}
          onClick={toggleIssuesPin}
        >
          {issuesPinned ? <IconPinFillRegular /> : <IconPinOutlineRegular />}
        </button>
        <button
          type="button"
          className={clsx(css.refresh, loading && css.spinning)}
          aria-label={loading ? t('issues.refreshing') : t('issues.refresh')}
          aria-busy={loading}
          disabled={loading}
          onClick={() => { setRefresh(value => value + 1) }}
        >
          <IconRefreshOutlineRegular />
        </button>
      </div>

      {page?.status === 'ok' && issues.length > 0 && (
        <div className={css.filters} aria-label={t('issues.filterLabel')}>
          <button
            type="button"
            className={clsx(css.filter, !excludedLabels.has(NO_LABEL) && css.filterActive)}
            aria-pressed={!excludedLabels.has(NO_LABEL)}
            onClick={() => { toggleExcluded(NO_LABEL) }}
          >
            {noLabelText}
          </button>
          {labels.map(label => (
            <button
              key={label}
              type="button"
              className={clsx(css.filter, !excludedLabels.has(label) && css.filterActive)}
              aria-pressed={!excludedLabels.has(label)}
              onClick={() => { toggleExcluded(label) }}
            >
              {label}
            </button>
          ))}
          {excludedLabels.size > 0 && (
            <button
              type="button"
              className={clsx(css.filter, css.filterReset)}
              onClick={() => { setExcludedLabels(new Set()) }}
            >
              {t('issues.labelsSelectAll')}
            </button>
          )}
        </div>
      )}

      <div className={css.list}>
        {loading && page === null && <div className={css.note}>…</div>}
        {page?.status === 'unavailable' && (
          <div className={css.note}>
            {page.reason === 'no-repo'
              ? t('issues.noRepo')
              : page.reason === 'subprocess-unavailable'
                ? t('issues.unavailable')
                : page.message === undefined ? t('issues.failed') : page.message}
          </div>
        )}
        {page?.status === 'ok' && issues.length === 0 && (
          <div className={css.note}>{t('issues.empty')}</div>
        )}
        {visibleIssues.map(issue => (
          <Fragment key={issue.number}>
            <button
              type="button"
              className={clsx(css.row, selected === issue.number && css.selected)}
              aria-expanded={selected === issue.number}
              onClick={() => {
                if (selected === issue.number) {
                  setSelected(null)
                  setDetail(null)
                  return
                }
                setSelected(issue.number)
                loadDetail(issue.number)
              }}
            >
              <span className={clsx(css.number, issueKind(issue) === 'pr' && css.prNumber)}>
                {issueKind(issue) === 'pr' ? 'PR#' : '#'}{issue.number}
              </span>
              <span className={css.rowText}>
                <span className={css.titleLine}>
                  <span className={css.title}>{issue.title}</span>
                  {issue.labels.map(label => (
                    <span
                      key={label}
                      className={css.label}
                      style={issue.labelColors?.[label] === undefined
                        ? undefined
                        : ({ '--dsh-label-color': issue.labelColors[label] } as CSSProperties)}
                    >
                      {label}
                    </span>
                  ))}
                </span>
                <span className={css.meta}>
                  {boundIssue === issue.number
                    && <span className={css.bound}>● {t('issues.boundToCurrent')}</span>}
                  {(() => {
                    const { unit, n } = relativeTime(Date.parse(issue.updatedAt), Date.now())
                    return unit === 'now' ? t('time.now') : t(`time.${unit}`, { n })
                  })()}
                </span>
              </span>
            </button>
            {selected === issue.number && (
              <div className={css.detail}>
                {detailLoading && detail === null && <div className={css.detailNote}>…</div>}
                {detail?.number === issue.number && detail.value.status === 'unavailable' && (
                  <div className={css.detailNote}>
                    {detail.value.reason === 'no-repo'
                      ? t('issues.noRepo')
                      : detail.value.reason === 'subprocess-unavailable'
                        ? t('issues.unavailable')
                        : detail.value.message ?? t('issues.failed')}
                  </div>
                )}
                {detail?.number === issue.number && detail.value.status === 'ok' && (
                  <>
                    <div className={css.detailMeta}>
                      {detail.value.issue.author} · {detail.value.issue.state}
                    </div>
                    <div className={css.body}>
                      {detail.value.issue.body.trim() === ''
                        ? t('issues.noBody')
                        : <IssueBody body={detail.value.issue.body} t={t} />}
                    </div>
                  </>
                )}
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <div className={css.footer}>
        <div className={css.status}>
          {boundIssue !== undefined
            ? t('issues.panel.current', { n: boundIssue })
            : selectedIssue === undefined
              ? t('issues.panel.none')
              : t('issues.panel.selected', { n: selectedIssue.number })}
        </div>
        <div className={css.actions}>
          <button
            type="button"
            className={css.secondary}
            disabled={selectedIssue === undefined}
            onClick={() => {
              /* v8 ignore next -- a disabled button cannot dispatch clicks; the guard protects programmatic dispatch. */
              if (selectedIssue !== undefined) openExternal(selectedIssue.url)
            }}
          >
            <IconRightUpOutlineRegular />
            {t('issues.openInGitHub')}
          </button>
          <button
            type="button"
            className={css.primary}
            disabled={selectedIssue === undefined || workspaceId === undefined}
            onClick={() => {
              /* v8 ignore next 3 -- a disabled button cannot dispatch clicks; the guard protects programmatic dispatch. */
              if (selectedIssue !== undefined && workspaceId !== undefined) {
                newSessionForIssue(workspaceId, selectedIssue.number, selectedIssue.title)
              }
            }}
          >
            {t('issues.newSession')}
          </button>
          <button
            type="button"
            className={css.secondary}
            disabled={selectedIssue === undefined}
            onClick={() => {
              /* v8 ignore next -- a disabled button cannot dispatch clicks; the guard protects programmatic dispatch. */
              if (selectedIssue === undefined) return
              void bindSessionIssue(
                sessionId,
                boundIssue === selectedIssue.number ? null : selectedIssue.number,
              )
            }}
          >
            {selectedIssue !== undefined && boundIssue === selectedIssue.number
              ? t('issues.unbind')
              : t('issues.bind')}
          </button>
        </div>
      </div>
    </div>
  )
}
