/**
 * Workspace switcher body: a two-column Workspace tile grid over a
 * Workspace-scoped session list split into Pinned, Needs you, Working, and
 * Today. Selecting a tile filters the list; the All tile aggregates every
 * Workspace. Sections are projections of the same scoped rows, so a running
 * or waiting Session appears both in its status section and in Today.
 */
import { type CSSProperties, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import clsx from 'clsx'
import type { SessionListState } from '@deepseek-ai/dsh-api-session-controller/client'
import type {
  WorkspaceId, WorkspaceIssueView, WorkspaceIssuesValue, WorkspaceView,
} from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import {
  IconFolderCloseRegular, IconRefreshOutlineRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { WorkspaceBrowserProps } from '../contract/slots.ts'
import { ALL_WORKSPACES_KEY } from '../stores.ts'
import {
  deriveFlat, visibleSessionIds, type SessionNode, type SessionRowState,
} from '../tree.ts'
import { SessionNodeItem } from './Rows.tsx'
import { encodeWorkspaceIcon } from '../workspace-icon.ts'
import css from './WorkSwitcher.module.css'

/** Workspace tiles shown before the "more" disclosure expands the grid; the All tile takes one cell of the two-row grid. */
const TILE_LIMIT = 3

/** One in-flight tile drag: source identity plus the current insertion marker. */
interface TileDragState {
  workspaceId: WorkspaceId
  over: { id: WorkspaceId; half: 'before' | 'after' } | null
}

/** Resolve an insertion side across an expanded tile. */
function tileHalf(e: { clientX: number; currentTarget: HTMLElement }): 'before' | 'after' {
  const rect = e.currentTarget.getBoundingClientRect()
  return e.clientX < rect.left + rect.width / 2 ? 'before' : 'after'
}

/** Props of the switcher body, threaded from the browser root. */
export interface WorkSwitcherProps {
  list: SessionListState
  workspaces: readonly WorkspaceView[]
  rowState: SessionRowState
  sessionIssues: Readonly<Record<string, number>>
  sessionAppearance: Readonly<Record<string, { color?: string | undefined; icon?: string | undefined }>>
  currentId: SessionId | undefined
  now: number
  home: string | undefined
  activeWorkspaceKey: string
  onSelectWorkspace: (key: string) => void
  onOpen: (id: SessionId) => void
  listIssues: (workspaceId: WorkspaceId) => Promise<WorkspaceIssuesValue>
  openIssuesPanel: (workspaceId: WorkspaceId, issueNumber?: number) => void
  setWorkspaceIcon: (workspaceId: WorkspaceId, icon: string | null) => Promise<void>
  insertWorkspaceBefore: (workspaceId: WorkspaceId, beforeWorkspaceId?: WorkspaceId) => Promise<void>
  onRenameRequest: (id: SessionId, currentTitle: string) => void
  /** Toggle a Session's Pinned-registry membership; the argument is the desired state after the click. */
  onTogglePin: (id: SessionId, pinned: boolean) => void
  useSessionStatus: WorkspaceBrowserProps['useSessionStatus']
  useSessionAccess: WorkspaceBrowserProps['useSessionAccess']
  useContextMenu: WorkspaceBrowserProps['useContextMenu']
  useContextMenuOpener: WorkspaceBrowserProps['useContextMenuOpener']
  renderSlot: WorkspaceBrowserProps['renderSlot']
  renderFactorySlot: WorkspaceBrowserProps['renderFactorySlot']
  t: WorkspaceBrowserProps['t']
}

/**
 * Render the workspace switcher body.
 * @param props - scoped Sessions, Workspace order, selection, row actions, and copy.
 * @returns the tile grid followed by the visible sections.
 */
export function WorkSwitcher({
  list,
  workspaces,
  rowState,
  sessionIssues,
  sessionAppearance,
  currentId,
  now,
  home,
  activeWorkspaceKey,
  onSelectWorkspace,
  onOpen,
  listIssues,
  openIssuesPanel,
  setWorkspaceIcon,
  insertWorkspaceBefore,
  onRenameRequest,
  onTogglePin,
  useSessionStatus,
  useSessionAccess,
  useContextMenu,
  useContextMenuOpener,
  renderSlot,
  renderFactorySlot,
  t,
}: WorkSwitcherProps): ReactNode {
  const statuses = useSessionStatus(state => state)
  const { getTriggerProps } = useContextMenu()
  const [tilesExpanded, setTilesExpanded] = useState(false)
  const iconTarget = useRef<WorkspaceId | null>(null)
  const iconInput = useRef<HTMLInputElement | null>(null)
  const [issuePage, setIssuePage] = useState<WorkspaceIssuesValue | null>(null)
  const [issuesLoading, setIssuesLoading] = useState(false)
  const [issuesRefresh, setIssuesRefresh] = useState(0)
  const [excludedLabels, setExcludedLabels] = useState<ReadonlySet<string>>(new Set())
  const [tileDrag, setTileDrag] = useState<TileDragState | null>(null)
  const tileDropCommitted = useRef(false)
  const visible = useMemo(
    () => visibleSessionIds(list, rowState.archivedSessionIds, rowState.archivedFilter),
    [list, rowState.archivedFilter, rowState.archivedSessionIds],
  )
  const visibleSet = useMemo(() => new Set(visible), [visible])
  const fallbackKey = activeWorkspaceKey !== ALL_WORKSPACES_KEY
    && !workspaces.some(workspace => workspace.workspaceId === activeWorkspaceKey)
    ? ALL_WORKSPACES_KEY
    : activeWorkspaceKey
  const activeWorkspace = workspaces.find(workspace => workspace.workspaceId === fallbackKey)
  const scopedIds = useMemo(() => {
    const members = activeWorkspace === undefined ? visible : activeWorkspace.sessionIds
    return members
      .filter(id => visibleSet.has(id) && list.byId[id] !== undefined)
      .sort((a, b) => {
        const left = list.byId[a]
        const right = list.byId[b]
        /* v8 ignore next -- scopedIds is filtered to known summaries. */
        if (left === undefined || right === undefined) return 0
        if (left.blank !== right.blank) return left.blank ? -1 : 1
        return left.updatedAt === right.updatedAt ? 0 : right.updatedAt - left.updatedAt
      })
  }, [activeWorkspace, list.byId, visible, visibleSet])
  const issueList: readonly WorkspaceIssueView[] = issuePage?.status === 'ok' ? issuePage.issues : []
  const issueLabels = useMemo(
    () => [...new Set(issueList.flatMap(issue => issue.labels))].sort((a, b) => a.localeCompare(b)),
    [issueList],
  )
  const visibleIssues = excludedLabels.size === 0
    ? issueList
    : issueList.filter(issue => issue.labels.every(label => !excludedLabels.has(label)))
  const labelColors = useMemo(() => {
    const colors: Record<string, string> = {}
    for (const issue of issueList) {
      for (const label of issue.labels) {
        const color = issue.labelColors?.[label]
        if (color !== undefined) colors[label] = color
      }
    }
    return colors
  }, [issueList])
  useEffect(() => { setExcludedLabels(new Set()) }, [activeWorkspace?.workspaceId])
  useEffect(() => {
    if (activeWorkspace === undefined) {
      setIssuePage(null)
      setIssuesLoading(false)
      return
    }
    let cancelled = false
    setIssuesLoading(true)
    listIssues(activeWorkspace.workspaceId).then((value) => {
      if (cancelled) return
      setIssuePage(value)
      setIssuesLoading(false)
    }).catch((reason: unknown) => {
      if (cancelled) return
      console.warn('issue lookup failed:', reason)
      setIssuePage({ status: 'unavailable', repo: null, reason: 'gh-failed' })
      setIssuesLoading(false)
    })
    return () => { cancelled = true }
  }, [activeWorkspace?.workspaceId, listIssues, issuesRefresh])

  const nodes: readonly SessionNode[] = useMemo(
    () => deriveFlat(list, scopedIds, rowState, statuses),
    [list, rowState, scopedIds, statuses],
  )
  const pinned = nodes.filter(node => node.pinned)
  const needsYou = nodes.filter(node => node.pendingInteraction !== undefined)
  const working = nodes.filter(node => node.running || node.runningSubagentCount > 0)
  // Pinned Sessions render only in the dedicated Pinned section above; the
  // Today list keeps the unpinned remainder so a pinned row is not duplicated.
  const today = nodes.filter(node => !node.pinned)
  const tiles = workspaces.map((workspace) => {
    const members = workspace.sessionIds.filter(id => visibleSet.has(id))
    return {
      key: workspace.workspaceId as string,
      workspaceId: workspace.workspaceId,
      title: workspace.title,
      path: workspace.path,
      icon: workspace.icon,
      color: workspace.color,
      count: members.length,
      pending: members.some(id => statuses.get(id)?.pendingInteraction !== undefined),
    }
  })
  const shownTiles = tilesExpanded ? tiles : tiles.slice(0, TILE_LIMIT)
  const hiddenTiles = tiles.length - shownTiles.length
  const tileMarker = tileDrag?.over ?? null

  const startTileDrag = useCallback((workspaceId: WorkspaceId, event: React.DragEvent): void => {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('application/x-dsh-workspace', workspaceId)
    setTileDrag({ workspaceId, over: null })
    tileDropCommitted.current = false
  }, [])
  const moveTileDrag = useCallback((workspaceId: WorkspaceId, half: 'before' | 'after'): void => {
    setTileDrag(drag => drag === null || drag.workspaceId === workspaceId ? drag : { ...drag, over: { id: workspaceId, half } })
  }, [])
  const commitTileDrag = useCallback((event: React.DragEvent): void => {
    event.preventDefault()
    if (tileDropCommitted.current) return
    tileDropCommitted.current = true
    const drag = tileDrag
    setTileDrag(null)
    if (drag === null || drag.over === null) return
    const over = drag.over
    const siblings = tiles
    const rowIndex = siblings.findIndex(tile => tile.workspaceId === over.id)
    /* v8 ignore next -- dragovers only ever target tiles from this grid. */
    if (rowIndex === -1) return
    const anchor = over.half === 'before' ? over.id : siblings[rowIndex + 1]?.workspaceId
    if (anchor === drag.workspaceId) return
    void insertWorkspaceBefore(drag.workspaceId, anchor).catch((reason: unknown) => {
      console.warn('workspace reorder rejected:', reason)
    })
  }, [insertWorkspaceBefore, tileDrag, tiles])
  const cancelTileDrag = useCallback((): void => { setTileDrag(null) }, [])

  const renderRow = (node: SessionNode): ReactNode => (
    <SessionNodeItem
      key={node.id}
      node={node}
      currentId={currentId}
      now={now}
      onOpen={onOpen}
      onRenameRequest={onRenameRequest}
      onTogglePin={onTogglePin}
      renderSlot={renderSlot}
      renderFactorySlot={renderFactorySlot}
      useContextMenu={useContextMenu}
      useContextMenuOpener={useContextMenuOpener}
      home={home}
      issueNumber={sessionIssues[node.id]}
      appearance={sessionAppearance[node.id]}
      useSessionAccess={useSessionAccess}
      t={t}
    />
  )

  return (
    <div className={css.root}>
      <div className={css.tiles}>
        <button
          type="button"
          className={clsx(css.tile, fallbackKey === ALL_WORKSPACES_KEY && css.selected)}
          onClick={() => { onSelectWorkspace(ALL_WORKSPACES_KEY) }}
        >
          <span className={css.tileIcon}><IconFolderCloseRegular /></span>
          <span className={css.tileText}>
            <span className={css.tileName}>{t('switcher.all')}</span>
            <span className={css.tileMeta}>
              <span className={css.tileCount}>{visible.length}</span> {t('section.sessions')}
            </span>
          </span>
        </button>
        {shownTiles.map(tile => (
          <div
            key={tile.key}
            role="button"
            tabIndex={0}
            className={clsx(css.tile, fallbackKey === tile.key && css.selected, tile.color !== undefined && css.tinted)}
            style={tile.color === undefined ? undefined : ({ '--dsh-workspace-tint': tile.color } as CSSProperties)}
            {...getTriggerProps({
              kind: 'workspace',
              value: { workspaceId: tile.workspaceId, path: tile.path, displayTitle: tile.title },
            })}
            draggable
            onDragStart={(event) => { startTileDrag(tile.workspaceId, event) }}
            onDragOver={(event) => {
              if (tileDrag === null) return
              event.preventDefault()
              moveTileDrag(tile.workspaceId, tileHalf(event))
            }}
            onDrop={(event) => { commitTileDrag(event) }}
            onDragEnd={(event) => {
              if (event.dataTransfer.dropEffect === 'none') cancelTileDrag()
            }}
            onClick={() => { onSelectWorkspace(tile.key) }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              onSelectWorkspace(tile.key)
            }}
            title={tile.title}
          >
            {tileMarker?.id === tile.workspaceId && tileMarker.half === 'before' && (
              <span className={css.insertMark} data-side="before" />
            )}
            <button
              type="button"
              className={css.tileIcon}
              aria-label={t('workspace.changeIcon')}
              onClick={(event) => {
                event.stopPropagation()
                iconTarget.current = tile.workspaceId
                /* v8 ignore next -- the input is mounted with this button. */
                if (iconInput.current !== null) iconInput.current.dataset.workspaceId = tile.key
                iconInput.current?.click()
              }}
            >
              {tile.icon === undefined
                ? <IconFolderCloseRegular />
                : <img className={css.tileImage} src={tile.icon} alt="" />}
            </button>
            <span className={css.tileText}>
              <span className={css.tileName}>{tile.title}</span>
              <span className={css.tileMeta}>
                <span className={css.tileCount}>{tile.count}</span> {t('section.sessions')}
              </span>
            </span>
            {tile.pending && <span className={css.pendingDot} />}
          </div>
        ))}
      </div>

      <input
        ref={iconInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0]
          const workspaceId = (iconTarget.current ?? event.target.dataset.workspaceId ?? null) as WorkspaceId | null
          event.target.value = ''
          if (file === undefined || workspaceId === null) return
          encodeWorkspaceIcon(file).then((icon) => {
            return setWorkspaceIcon(workspaceId, icon)
          }).catch((reason: unknown) => {
            console.warn('workspace icon rejected:', reason)
          })
        }}
      />

      {(hiddenTiles > 0 || (tilesExpanded && tiles.length > TILE_LIMIT)) && (
        <button
          type="button"
          className={css.more}
          onClick={() => { setTilesExpanded(value => !value) }}
        >
          {tilesExpanded ? t('sessions.collapse') : t('switcher.more', { n: hiddenTiles })}
        </button>
      )}

      {nodes.length === 0
        ? <div className={css.empty}>{t('empty.none')}</div>
        : (
          <div className={css.sections}>
            {pinned.length > 0 && (
              <section className={css.section}>
                <h3 className={css.sectionLabel}>{t('row.pinned')}</h3>
                <div className={css.rows}>{pinned.map(renderRow)}</div>
              </section>
            )}
            {needsYou.length > 0 && (
              <section className={css.section}>
                <h3 className={css.sectionLabel}>{t('section.needsYou')}</h3>
                <div className={css.rows}>{needsYou.map(renderRow)}</div>
              </section>
            )}
            {working.length > 0 && (
              <section className={css.section}>
                <h3 className={css.sectionLabel}>{t('status.running')}</h3>
                <div className={css.rows}>{working.map(renderRow)}</div>
              </section>
            )}
            {activeWorkspace !== undefined && (
              <section className={css.section}>
                <div className={css.issuesHead}>
                  <h3 className={css.sectionLabel}>{t('section.issues')}</h3>
                  {issuePage?.status === 'ok' && (
                    <span className={css.repoChip}>{issuePage.repo}</span>
                  )}
                  {issuePage?.status === 'ok' && (
                    <span className={css.issueCount}>
                      {issuesLoading ? t('issues.refreshing') : t('issues.openCount', { n: visibleIssues.length })}
                    </span>
                  )}
                  <button
                    type="button"
                    className={clsx(css.issueRefresh, issuesLoading && css.spinning)}
                    aria-label={issuesLoading ? t('issues.refreshing') : t('issues.refresh')}
                    aria-busy={issuesLoading}
                    disabled={issuesLoading}
                    onClick={() => { setIssuesRefresh(value => value + 1) }}
                  >
                    <IconRefreshOutlineRegular />
                  </button>
                </div>
                {issueLabels.length > 0 && (
                  <details className={css.labelMenu}>
                    <summary className={css.labelSummary} aria-label={t('issues.filterLabel')}>
                      <span>{t('issues.labelsMenu')}</span>
                      <span className={css.labelSummaryState}>
                        {excludedLabels.size === 0
                          ? t('issues.allLabels')
                          : t('issues.labelsExcluded', { n: excludedLabels.size })}
                      </span>
                    </summary>
                    <div className={css.labelBody}>
                      {issueLabels.map(label => (
                        <label key={label} className={css.labelOption}>
                          <input
                            type="checkbox"
                            checked={!excludedLabels.has(label)}
                            onChange={(event) => {
                              setExcludedLabels((current) => {
                                const next = new Set(current)
                                if (event.target.checked) next.delete(label)
                                else next.add(label)
                                return next
                              })
                            }}
                          />
                          <span
                            className={css.labelDot}
                            style={labelColors[label] === undefined
                              ? undefined
                              : ({ '--dsh-label-color': labelColors[label] } as CSSProperties)}
                          />
                          <span className={css.labelName}>{label}</span>
                        </label>
                      ))}
                      {excludedLabels.size > 0 && (
                        <button
                          type="button"
                          className={css.labelReset}
                          onClick={() => { setExcludedLabels(new Set()) }}
                        >
                          {t('issues.labelsSelectAll')}
                        </button>
                      )}
                    </div>
                  </details>
                )}
                {issuesLoading && issuePage === null
                  ? <div className={css.issueNote}>…</div>
                  : issuePage?.status === 'unavailable'
                    ? (
                      <div className={css.issueNote}>
                        {issuePage.reason === 'no-repo'
                          ? t('issues.noRepo')
                          : issuePage.reason === 'subprocess-unavailable'
                            ? t('issues.unavailable')
                            : issuePage.message === undefined ? t('issues.failed') : issuePage.message}
                      </div>
                    )
                    : visibleIssues.length === 0
                      ? <div className={css.issueNote}>{t('issues.empty')}</div>
                      : (
                        <div className={css.issueRows}>
                          {visibleIssues.slice(0, 5).map(issue => (
                            <button
                              key={issue.number}
                              type="button"
                              className={css.issueRow}
                              onClick={() => { openIssuesPanel(activeWorkspace.workspaceId, issue.number) }}
                            >
                              <span className={css.issueNumber}>#{issue.number}</span>
                              <span className={css.issueText}>
                                <span className={css.issueTitle}>{issue.title}</span>
                                {issue.labels.length > 0 && (
                                  <span className={css.issueLabels}>
                                    {issue.labels.slice(0, 2).map(label => (
                                      <span
                                        key={label}
                                        className={css.issueLabel}
                                        style={issue.labelColors?.[label] === undefined
                                          ? undefined
                                          : ({ '--dsh-label-color': issue.labelColors[label] } as CSSProperties)}
                                      >
                                        {label}
                                      </span>
                                    ))}
                                  </span>
                                )}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                {issuePage?.status === 'ok' && issueList.length > 0 && (
                  <button
                    type="button"
                    className={css.issueMore}
                    onClick={() => { openIssuesPanel(activeWorkspace.workspaceId) }}
                  >
                    {t('issues.viewAll', { n: issueList.length })}
                  </button>
                )}
              </section>
            )}

            {today.length > 0 && (
              <section className={css.section}>
                <h3 className={css.sectionLabel}>{t('section.today')}</h3>
                <div className={css.rows}>{today.map(renderRow)}</div>
              </section>
            )}
          </div>
        )}
    </div>
  )
}
