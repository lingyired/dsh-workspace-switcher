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
  WorkspaceId, WorkspaceIssuesValue, WorkspaceView,
} from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import {
  IconFolderCloseRegular,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { WorkspaceBrowserProps } from '../contract/slots.ts'
import { ALL_WORKSPACES_KEY, FLAT_SESSION_ORDER_KEY, type SessionOrderBy } from '../stores.ts'
import type { SwitcherSectionSettings } from '../settings.ts'
import {
  deriveFlat, orderByRecency, pinCurrentBlank, reconcileManualOrderFilled, visibleSessionIds,
  type SessionNode, type SessionRowState,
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

/** One in-flight session-row drag: source identity, its pin block, and the current marker. */
interface RowDragState {
  sessionId: SessionId
  pinned: boolean
  over: { id: SessionId; half: 'before' | 'after' } | null
}

/** Apply a visible drop to a complete account order without dropping hidden members. */
function sessionDragOrder(
  order: readonly SessionId[],
  rows: readonly SessionNode[],
  drag: RowDragState,
  over: NonNullable<RowDragState['over']>,
): SessionId[] | undefined {
  const source = rows.find(row => row.id === drag.sessionId)
  const target = rows.find(row => row.id === over.id)
  if (source === undefined || target === undefined || source.blank
    || source.pinned !== drag.pinned || target.pinned !== drag.pinned
    || source.id === target.id || !order.includes(source.id)) return undefined
  const section = rows.filter(row => row.pinned === drag.pinned)
  const sourceIndex = section.findIndex(row => row.id === source.id)
  const withoutSource = section.filter(row => row.id !== source.id)
  const insertAt = withoutSource.findIndex(row => row.id === target.id) + (over.half === 'after' ? 1 : 0)
  if (insertAt === sourceIndex) return undefined
  const next = order.filter(id => id !== source.id)
  const targetIndex = next.indexOf(target.id)
  if (targetIndex === -1) return undefined
  next.splice(targetIndex + (over.half === 'after' ? 1 : 0), 0, source.id)
  return pinCurrentBlank(next, rows.find(row => row.blank)?.id)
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
  /** Which status sections the user has enabled for this switcher. */
  settings: SwitcherSectionSettings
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
  /** Session order mode and the saved manual orders per account. */
  orderBy: SessionOrderBy
  sessionOrderByAccount: Readonly<Record<string, readonly string[]>>
  /** Persist a manual order for one account (switches the view to manual mode). */
  setSessionOrder: (
    accountKey: string,
    order: readonly string[],
    initialOrders: Readonly<Record<string, readonly string[]>>,
  ) => void
  /** Label for the catch-all session list (not date-bounded). */
  allSessionsLabel: string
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
  settings,
  activeWorkspaceKey,
  onSelectWorkspace,
  onOpen,
  setWorkspaceIcon,
  insertWorkspaceBefore,
  onRenameRequest,
  onTogglePin,
  orderBy,
  sessionOrderByAccount,
  setSessionOrder,
  allSessionsLabel,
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
  const accountKey = activeWorkspace === undefined ? FLAT_SESSION_ORDER_KEY : String(activeWorkspace.workspaceId)
  const scopedMembers = useMemo(() => {
    const members = activeWorkspace === undefined ? visible : activeWorkspace.sessionIds
    return members.filter(id => visibleSet.has(id) && list.byId[id] !== undefined)
  }, [activeWorkspace, list.byId, visible, visibleSet])
  const scopedIds = useMemo(() => (orderBy === 'manual'
    ? reconcileManualOrderFilled(scopedMembers, sessionOrderByAccount[accountKey], list.byId, rowState)
    : orderByRecency(scopedMembers, list.byId)), [scopedMembers, orderBy, sessionOrderByAccount, accountKey, list.byId, rowState])
  // Per-account orders captured when a drag switches the view into manual mode.
  const initialOrders = useMemo(() => {
    const orders: Record<string, readonly string[]> = {}
    for (const workspace of workspaces) {
      const members = workspace.sessionIds.filter(id => visibleSet.has(id) && list.byId[id] !== undefined)
      orders[workspace.workspaceId] = reconcileManualOrderFilled(members, sessionOrderByAccount[workspace.workspaceId], list.byId, rowState)
    }
    orders[FLAT_SESSION_ORDER_KEY] = reconcileManualOrderFilled(visible, sessionOrderByAccount[FLAT_SESSION_ORDER_KEY], list.byId, rowState)
    return orders
  }, [workspaces, visible, visibleSet, sessionOrderByAccount, list.byId, rowState])

  const nodes: readonly SessionNode[] = useMemo(
    () => deriveFlat(list, scopedIds, rowState, statuses),
    [list, rowState, scopedIds, statuses],
  )
  const [rowDrag, setRowDrag] = useState<RowDragState | null>(null)
  const commitRowDrop = useCallback((overId: SessionId, half: 'before' | 'after'): void => {
    if (rowDrag === null) return
    const next = sessionDragOrder(scopedIds, nodes, rowDrag, { id: overId, half })
    if (next !== undefined) setSessionOrder(accountKey, next, initialOrders)
    setRowDrag(null)
  }, [rowDrag, scopedIds, nodes, accountKey, setSessionOrder, initialOrders])
  const dragPropsFor = (node: SessionNode) => ({
    start: () => { setRowDrag({ sessionId: node.id, pinned: node.pinned, over: null }) },
    active: rowDrag !== null && rowDrag.sessionId !== node.id,
    marker: rowDrag?.over?.id === node.id ? rowDrag.over.half : null,
    hover: (half: 'before' | 'after') => {
      setRowDrag(current => current === null ? current : { ...current, over: { id: node.id, half } })
    },
    drop: (half: 'before' | 'after') => { commitRowDrop(node.id, half) },
    end: () => { setRowDrag(null) },
  })
  const pinned = nodes.filter(node => node.pinned)
  // Every Session appears in at most one section, by priority: Needs you >
  // Working > Today. Pinned rows live only in the Pinned section above. This
  // avoids the same row showing up three times.
  const base = nodes.filter(node => !node.pinned)
  const needsYou = settings.showNeedsYou
    ? base.filter(node => node.pendingInteraction !== undefined)
    : []
  const needsYouIds = new Set(needsYou.map(node => node.id))
  // "Active" is still working OR a completion the user has not acknowledged
  // yet (unread done / failed); DSH clears `completionUnread` once the Session
  // is opened, so a finished-but-unseen Session stays until the user looks.
  const working = settings.showWorking
    ? base.filter(node => (node.running || node.runningSubagentCount > 0 || node.completed || node.failed)
      && !needsYouIds.has(node.id))
    : []
  const workingIds = new Set(working.map(node => node.id))
  const today = settings.showToday
    ? base.filter(node => !needsYouIds.has(node.id) && !workingIds.has(node.id))
    : []
  // A Session counts as live when it is running itself or has a running
  // sub-agent. Read both the live status map and the list summary so the tile
  // badge matches the "Working" section even when one source lags.
  const sessionRunning = (id: SessionId): boolean => {
    if ((statuses.get(id)?.running ?? list.byId[id]?.running) === true) return true
    const catalog = list.projectionsBySession[id]?.values.subagentCatalog
    return catalog?.some(child => (statuses.get(child.id)?.running ?? list.byId[child.id]?.running) === true) ?? false
  }
  const runningSessionIds = new Set(visible.filter(sessionRunning))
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
      running: members.some(id => runningSessionIds.has(id)),
      pending: members.some(id => statuses.get(id)?.pendingInteraction !== undefined),
      unreadDone: members.some(id => {
        const status = statuses.get(id)
        return status?.completionUnread === true && status.completionFailed !== true
      }),
      unreadFailed: members.some(id => statuses.get(id)?.completionFailed === true),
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
      drag={dragPropsFor(node)}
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
                {tile.running && <span className={css.tileSpinner} role="img" aria-label={t('status.running')} />}
                <span className={css.tileCount}>{tile.count}</span> {t('section.sessions')}
              </span>
            </span>
            {(tile.unreadFailed || tile.unreadDone || tile.pending) && (
              <span className={css.tileBadges}>
                {tile.unreadFailed && (
                  <span className={clsx(css.statusDot, css.dotFailed)} role="img"
                    aria-label={t('status.failed')} title={t('status.failed')} />
                )}
                {tile.unreadDone && (
                  <span className={clsx(css.statusDot, css.dotDone)} role="img"
                    aria-label={t('status.unread')} title={t('status.unread')} />
                )}
                {tile.pending && (
                  <span className={clsx(css.statusDot, css.dotPending)} role="img"
                    aria-label={t('section.needsYou')} title={t('section.needsYou')} />
                )}
              </span>
            )}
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

            {today.length > 0 && (
              <section className={css.section}>
                <h3 className={css.sectionLabel}>{allSessionsLabel}</h3>
                <div className={css.rows}>{today.map(renderRow)}</div>
              </section>
            )}
          </div>
        )}
    </div>
  )
}
