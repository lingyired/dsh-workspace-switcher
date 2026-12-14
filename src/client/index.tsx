/**
 * dsh-workspace-switcher — client half.
 *
 * Replaces the built-in `sidebar.workspaces` occupant with the Workspace
 * switcher view (tile grid + Pinned / Needs you / Working / Today sections +
 * per-Workspace issue chips). The right-panel Issues page stays owned by the
 * built-in ui-workspace package: registering the same `sidebar.right.pane.tab`
 * key here would throw, and re-using it keeps the switcher's "Issues" entry
 * wired to the same panel.
 *
 * Everything behavioral delegates to services the App already publishes:
 * - `ctx.workspaces` (IWorkspaces): list / create / rename / delete /
 *   insertBefore / icons / colours / session appearance / issues.
 * - `ctx.uiWorkspace` (UiWorkspace): open / startSession / archive / pin.
 * - `ctx.sessions` (ISessions): search.
 * - `ctx.sidebarRight`: open the Issues tab.
 * - Global props (useSessions / useWorkspaces / useHostInfo / useContextMenu
 *   and friends) arrive through the slot runtime; none are rebuilt here.
 *
 * The split from the built-in implementation: the whole WorkSwitcher UI
 * (rows, icons, appearance editor, issues chips, styles) is copied into this
 * package; only the tiny assembly below is plugin-specific.
 */
import { type ReactNode, useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { workspaceDisplayTitle } from './default-workspace.ts'
import { getSectionSettings, subscribeSectionSettings } from './settings.ts'
import { getDecorations, subscribeDecorations, loadDecorations, saveWorkspaceDecoration, saveSessionDecoration, saveSessionIssue } from './plugin-decorations.ts'
import { fetchIssues, fetchIssue } from './plugin-routes.ts'
import { SwitcherSettingsSection } from './SwitcherSettingsSection.tsx'
import type { WorkspaceId, WorkspaceView } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type {
  HostObservable, PropsRenderSlots, SnapshotSelectorHook,
} from '@deepseek-ai/dsh-client-ui-slots/client'
import { ALL_WORKSPACES_KEY, createWorkspaceViewStore } from './stores.ts'
import { currentRowSessionId, type SessionRowState } from './tree.ts'
import { WorkSwitcher } from './rows/WorkSwitcher.tsx'
import { SessionAppearanceEditor } from './rows/SessionAppearanceEditor.tsx'
import { WorkspaceAppearanceEditor } from './rows/WorkspaceAppearanceEditor.tsx'
import {
  getWorkspaceAppearanceRequest, setWorkspaceAppearanceRequest, subscribeWorkspaceAppearanceRequest,
} from './workspace-appearance-request.ts'
import {
  getSessionAppearanceRequest, setSessionAppearanceRequest, subscribeSessionAppearanceRequest,
} from './session-appearance-request.ts'
import type { SessionAppearanceRequest, WorkspaceBrowserProps } from './contract/slots.ts'
import { ISSUES_ID, ISSUES_KIND, issuesDefinition } from './issues/definition.ts'
import { IssuesPanel, type IssuesPanelInjected } from './issues/IssuesPanel.tsx'
import { zh as LOC_zh, en as LOC_en, ja as LOC_ja, es as LOC_es, fr as LOC_fr, de as LOC_de, ru as LOC_ru, pt as LOC_pt } from './locales.ts'
import { injectStyles } from '../style.js'

/** Open the one Workspace's Issues panel with no issue preselected. */
interface IssuesPanelInput {
  openIssuesPanel: (workspaceId: WorkspaceId, issueNumber?: number) => void
}

/** Plugin identity, matching the host bundle row id. */
export const name = 'dsh-workspace-switcher'

/** Required services of the client half. */
export const inject: readonly string[] = [
  'slots', 'locale', 'workspaces', 'sessions', 'uiWorkspace',
  'contextMenus', 'remote', 'remoteAccess', 'uiSession', 'uiSession.sessionStatus',
  'sidebarRight', 'shortcuts',
]

/** A static observable keeps hook subscriptions no-op when the source is absent. */
function constantObservable<T>(value: T): HostObservable<T> {
  return {
    getSnapshot: () => value,
    subscribe: () => () => {},
  }
}

/**
 * The switcher occupant: prepares the scoped row state from global sources
 * and renders the copied WorkSwitcher body with the injected callbacks.
 */
const noopRenderSlot = (): null => null
const noopRenderFactorySlot = (): null => null
/** Browser-local flag keeping the right Issues column pinned open. */
const ISSUES_PIN_KEY = 'dsh-workspace-switcher:issues-pinned'
/** Browser-local map of Workspace id → the Session last opened in it. */
const LAST_SESSION_KEY = 'dsh-workspace-switcher:last-session'

/** Read the remembered last-Session map, tolerating absent/corrupt storage. */
function readLastSessionMap(): Record<string, string> {
  try {
    const raw = globalThis.localStorage?.getItem(LAST_SESSION_KEY)
    const parsed: unknown = raw === null || raw === undefined ? {} : JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? parsed as Record<string, string> : {}
  } catch {
    return {}
  }
}

function SwitcherSection(props: WorkspaceBrowserProps & IssuesPanelInput): ReactNode {
  const list = props.useSessions(state => state)
  const storedWorkspaces = props.useWorkspaces(state => state.items)
  const officialSessionIssues = props.useWorkspaces(state => state.sessionIssues ?? {})
  const officialSessionAppearance = props.useWorkspaces(state => state.sessionAppearance ?? {})
  const decos = useSyncExternalStore(subscribeDecorations, getDecorations, getDecorations)
  useEffect(() => { void loadDecorations() }, [])
  const sessionAppearance = useMemo(() => {
    const out: Record<string, unknown> = { ...(officialSessionAppearance as Record<string, unknown>) }
    for (const [id, decor] of Object.entries(decos.sessions)) out[id] = { ...(out[id] as Record<string, unknown> | undefined), ...decor }
    return out
  }, [officialSessionAppearance, decos])
  const sessionIssues = useMemo(() => {
    const out: Record<string, number> = { ...(officialSessionIssues as Record<string, number>) }
    for (const [id, decor] of Object.entries(decos.sessions)) {
      if (typeof decor.issue === 'number' && decor.issue > 0) out[id] = decor.issue
      else if (decor.issue === null) delete out[id]
    }
    return out
  }, [officialSessionIssues, decos])
  const pinnedSessionIds = props.useWorkspaces(state => state.pinnedSessionIds)
  const archivedSessionIds = props.useWorkspaces(state => state.archivedSessionIds)
  const activeWorkspaceKey = props.useStore(state => state.activeWorkspaceKey ?? ALL_WORKSPACES_KEY)
  const archivedFilter = props.useStore(state => state.archivedFilter ?? 'default')
  const home = props.useHostInfo(info => info.home)
  const defaultWorkspaceName = props.t('workspace.defaultName')
  const workspaces = useMemo(
    () => storedWorkspaces.map((workspace: WorkspaceView) => {
      const decor = decos.workspaces[String(workspace.workspaceId)]
      return {
        ...workspace,
        title: workspaceDisplayTitle(workspace.title, defaultWorkspaceName),
        ...(decor?.color !== undefined ? { color: decor.color } : {}),
        ...(decor?.icon !== undefined ? { icon: decor.icon } : {}),
      }
    }),
    [storedWorkspaces, defaultWorkspaceName, decos],
  )
  const rowState = useMemo<SessionRowState>(
    () => ({ pinnedSessionIds, archivedSessionIds, archivedFilter }),
    [pinnedSessionIds, archivedSessionIds, archivedFilter],
  )
  const currentRowId = currentRowSessionId(list)
  const issuesPinned = props.useIssuesPinned((value) => value)
  const sectionSettings = useSyncExternalStore(subscribeSectionSettings, getSectionSettings, getSectionSettings)
  const appearanceRequest = props.useSessionAppearanceRequest((value) => value)
  const wsAppearance = useSyncExternalStore(subscribeWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest)
  // Remember the Session currently open in each Workspace so switching tiles
  // can return to it later.
  const lastSessionByWorkspace = useRef<Record<string, string>>(readLastSessionMap())
  useEffect(() => {
    if (currentRowId === undefined) return
    const workspace = workspaces.find(candidate => candidate.sessionIds.includes(currentRowId))
    if (workspace === undefined) return
    const map = lastSessionByWorkspace.current
    if (map[workspace.workspaceId] === currentRowId) return
    map[workspace.workspaceId] = currentRowId
    try { globalThis.localStorage?.setItem(LAST_SESSION_KEY, JSON.stringify(map)) } catch { /* storage unavailable */ }
  }, [currentRowId, workspaces])
  const handleSelectWorkspace = (key: string): void => {
    // Selecting the already-active tile is a no-op (don't yank the Session).
    if (key === activeWorkspaceKey) return
    props.actions.setActiveWorkspaceKey(key)
    if (key === ALL_WORKSPACES_KEY) return
    const remembered = lastSessionByWorkspace.current[key]
    if (remembered === undefined || remembered === currentRowId) return
    const workspace = workspaces.find(candidate => candidate.workspaceId === key)
    if (workspace === undefined || !workspace.sessionIds.includes(remembered as SessionId)) return
    if (list.byId[remembered] === undefined) return
    props.open(remembered as SessionId)
  }
  const selectedWorkspaceId = activeWorkspaceKey !== ALL_WORKSPACES_KEY
    && workspaces.some((workspace) => workspace.workspaceId === activeWorkspaceKey)
    ? activeWorkspaceKey as WorkspaceId
    : undefined
  // While pinned, keep the right Issues column open on the selected Workspace,
  // re-asserting after each Workspace or Session change (a per-Session surface
  // starts collapsed, so this is what makes "pinned" survive session switches).
  useEffect(() => {
    if (!issuesPinned || selectedWorkspaceId === undefined) return
    props.openIssuesPanel(selectedWorkspaceId)
    // openIssuesPanel is a stable injected callback; excluded to avoid reopens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [issuesPinned, selectedWorkspaceId, currentRowId])
  return (
    <>
      <WorkSwitcher
    list={list}
    workspaces={workspaces}
    rowState={rowState}
    sessionIssues={sessionIssues}
    sessionAppearance={sessionAppearance}
    currentId={currentRowId}
    now={Date.now()}
    home={home}
    settings={sectionSettings}
    activeWorkspaceKey={activeWorkspaceKey}
    allSessionsLabel={(props as unknown as { allSessionsLabel?: string }).allSessionsLabel ?? ''}
    onNewSession={(workspaceId) => { props.startSession(workspaceId) }}
    onSelectWorkspace={handleSelectWorkspace}
    onOpen={props.open}
    listIssues={props.listIssues}
    openIssuesPanel={props.openIssuesPanel}
    setWorkspaceIcon={props.setWorkspaceIcon}
    insertWorkspaceBefore={props.insertWorkspaceBefore}
    onRenameRequest={props.requestSessionRename}
    onTogglePin={(props as unknown as { togglePin?: (id: SessionId, pinned: boolean) => void }).togglePin ?? (() => {})}
    useSessionStatus={props.useSessionStatus}
    useSessionAccess={props.useSessionAccess}
    useContextMenu={props.useContextMenu}
    useContextMenuOpener={props.useContextMenuOpener}
    renderSlot={props.renderSlot ?? noopRenderSlot}
    renderFactorySlot={props.renderFactorySlot ?? noopRenderFactorySlot}
        t={props.t}
      />
      {appearanceRequest !== null && (
        <SessionAppearanceEditor
          key={appearanceRequest.sessionId}
          request={appearanceRequest}
          settle={props.settleSessionAppearance}
          save={(sessionId, appearance) => saveSessionDecoration(String(sessionId), appearance as { color?: string | null; icon?: string | null })}
          t={props.t}
        />
      )}
      {wsAppearance !== null && (() => {
        const target = workspaces.find(workspace => workspace.workspaceId === wsAppearance.workspaceId)
        return (
          <WorkspaceAppearanceEditor
            request={wsAppearance}
            title={target?.title ?? ''}
            color={target?.color}
            icon={target?.icon}
            settle={() => { setWorkspaceAppearanceRequest(null) }}
            save={async (patch) => {
              await saveWorkspaceDecoration(String(wsAppearance.workspaceId), patch as { color?: string | null; icon?: string | null })
            }}
            t={props.t}
          />
        )
      })()}
    </>
  )
}

/** Drop a direct child row slot call unused in the switcher. */
type RenderRowSlots = PropsRenderSlots<
  | 'sidebar.workspaces.session.row.action'
  | 'sidebar.session.row.trailing'
  | 'sidebar.session.row.leading'
  | 'sidebar.session.row.hover'
>

/** Register the switcher as the sidebar browsing region once slots are live. */
export function apply(ctx: any): void {
  injectStyles()
  const workspaces = ctx.get('workspaces')
  const sessions = ctx.get('sessions')
  const uiWorkspace = ctx.get('uiWorkspace')
  const sidebarRight = ctx.get('sidebarRight')
  // The same persisted key the built-in browser uses, so a user currently on
  // the switcher keeps their selection; the plugin only reads it.
  const viewHandle = createWorkspaceViewStore()
  const viewInstance = viewHandle.create()
  const viewStore = { ...viewHandle, create: () => viewInstance }
  // The shell's plain "New Session" (sidebar header button, keyboard command)
  // calls `uiWorkspace.startSession()` with no Workspace, so the built-in picks
  // the current Session's Workspace or the most recent one. Honor the
  // switcher's selected tile instead: when no Workspace or options are given,
  // route the new Session to the selected Workspace (a real one, not All).
  const selectedWorkspaceId = (): WorkspaceId | undefined => {
    const key = (viewInstance.getSnapshot() as { activeWorkspaceKey?: string }).activeWorkspaceKey
    if (key === undefined || key === ALL_WORKSPACES_KEY) return undefined
    const items = workspaces.list.getSnapshot().items as readonly WorkspaceView[]
    return items.some(workspace => workspace.workspaceId === key) ? key as WorkspaceId : undefined
  }
  const originalStartSession = uiWorkspace.startSession.bind(uiWorkspace)
  // A plain New Session reuses the Workspace's existing blank draft
  // (ui-workspace's connectBlank), which may still carry an issue binding and
  // prompt from an earlier Issues-panel start. Only the Issues flow should
  // bind an issue, so a plain + / New Session resets that blank first.
  const clearIssueDraft = (workspaceId: WorkspaceId): void => {
    try {
      const snapshot = workspaces.list.getSnapshot()
      const workspace = (snapshot.items as readonly WorkspaceView[]).find(item => item.workspaceId === workspaceId)
      if (workspace === undefined) return
      const list = sessions.list.getSnapshot()
      const blank = list.ids.find((id: SessionId) => {
        const summary = list.byId[id]
        return summary !== undefined && summary.blank === true
          && summary.cwd === (workspace as { path?: string }).path
          && workspace.sessionIds.includes(id)
          && !snapshot.archivedSessionIds.includes(id)
      })
      if (blank === undefined) return
      if (typeof getDecorations().sessions[String(blank)]?.issue !== 'number') return
      void saveSessionIssue(String(blank), null)
      const binding = (sessions as { binding?: (id: SessionId) => unknown }).binding?.(blank)
      const conversation = ctx.get('conversation')
      if (binding !== undefined && conversation !== undefined) {
        conversation.input.requestDraftInitialization(binding, { whenDraftExists: 'replace' })
      }
    } catch (reason: unknown) {
      console.warn('could not clear the issue draft before a new session:', reason)
    }
  }
  const patchedStartSession = (workspaceId?: WorkspaceId, options?: unknown): void => {
    const target = workspaceId ?? (options === undefined ? selectedWorkspaceId() : undefined)
    if (options === undefined && target !== undefined) clearIssueDraft(target)
    originalStartSession(target, options)
  }
  try {
    uiWorkspace.startSession = patchedStartSession
  } catch (reason: unknown) {
    console.warn('could not route New Session to the selected Workspace:', reason)
  }
  ctx.effect(() => () => {
    try {
      if (uiWorkspace.startSession === patchedStartSession) delete uiWorkspace.startSession
    } catch { /* best-effort restore on dispose */ }
  }, 'dsh-workspace-switcher: new-session workspace')
  const hostInfo: HostObservable<unknown> = {
    getSnapshot: () => ctx.remote.$host,
    subscribe: (listener: () => void) => ctx.on('connection/reset', listener),
  }
  // Workspace context-menu entry that opens the shared icon-and-colour dialog
  // (the same one the tile icon button opens).
  ctx.effect(() => ctx.contextMenus.register({
    id: 'workspace.dsw-appearance',
    target: 'workspace',
    order: 155,
    resolve: ({ workspaceId }: { workspaceId: WorkspaceId }) => [{
      id: 'dsw-appearance',
      label: ctx.locale.bind('workspace-switcher')('menu.appearance'),
      icon: { key: 'workspace.appearance' },
      run: () => { setWorkspaceAppearanceRequest({ workspaceId: String(workspaceId) }) },
    }],
  }), 'dsh-workspace-switcher: workspace appearance menu')
  // Session context-menu entry for the same shared icon-and-colour dialog.
  // Stock ui-workspace registers no appearance action for sessions, so the
  // plugin owns both the entry and the request store it feeds.
  ctx.effect(() => ctx.contextMenus.register({
    id: 'session.dsw-appearance',
    target: 'session',
    order: 155,
    resolve: ({ sessionId, displayTitle }: { sessionId: SessionId; displayTitle: string }) => [{
      id: 'dsw-appearance',
      label: ctx.locale.bind('workspace-switcher')('menu.appearance'),
      icon: { key: 'workspace.appearance' },
      run: () => {
        const official = (workspaces.list.getSnapshot() as {
          sessionAppearance?: Record<string, { color?: string; icon?: string }>
        }).sessionAppearance?.[String(sessionId)]
        const decor = getDecorations().sessions[String(sessionId)]
        const merged = { ...(official ?? {}), ...(decor ?? {}) }
        const appearance = {
          ...(typeof merged.color === 'string' ? { color: merged.color } : {}),
          ...(typeof merged.icon === 'string' ? { icon: merged.icon } : {}),
        }
        setSessionAppearanceRequest({
          sessionId,
          displayTitle,
          ...(Object.keys(appearance).length === 0 ? {} : { appearance }),
        })
      },
    }],
  }), 'dsh-workspace-switcher: session appearance menu')
  // The built-in ui-workspace still contributes its own "更改图标" and "颜色"
  // entries, which we cannot unregister. Hide those two rows in the shared menu
  // so only our combined "图标与颜色" remains.
  ctx.effect(() => {
    const workspaceLocale = ctx.locale.bind('workspace-switcher')
    const hidden = new Set([workspaceLocale('workspace.changeIcon'), workspaceLocale('menu.colorGroup')])
    const hideRows = (): void => {
      for (const menu of document.querySelectorAll('[data-context-menu]')) {
        for (const button of menu.querySelectorAll<HTMLElement>('button[role="menuitem"]')) {
          const text = button.textContent?.trim()
          if (text !== undefined && hidden.has(text)) button.style.display = 'none'
        }
      }
    }
    const observer = new MutationObserver(() => { hideRows() })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => { observer.disconnect() }
  }, 'dsh-workspace-switcher: hide built-in workspace icon/color menu rows')
  // Session appearance wiring owned by this plugin: the menu entry above sets
  // the request, the switcher body renders the editor, and settle dismisses it.
  const sessionAppearanceRequest: HostObservable<SessionAppearanceRequest | null> = {
    getSnapshot: getSessionAppearanceRequest,
    subscribe: subscribeSessionAppearanceRequest,
  }
  const settleSessionAppearance = (): void => { setSessionAppearanceRequest(null) }
  const openIssuesPanel = (workspaceId: WorkspaceId, issueNumber?: number): void => {
    try {
      sidebarRight?.openTab(ISSUES_KIND, {
        params: issueNumber === undefined ? { workspaceId } : { workspaceId, issueNumber },
      })
    } catch (reason: unknown) {
      // No Session on screen (or the right column has no store yet): the
      // pinned auto-open retries on the next workspace/session change.
      console.warn('open issues panel skipped:', reason)
    }
  }
  // The built-in ui-workspace registers its Issues tab type only when
  // `ctx.get('sidebarRight')` is ready at its own apply time, and never retries.
  // A composition where that service arrives later (as when this plugin, which
  // injects `sidebarRight`, is present) leaves the kind unregistered, so opening
  // it throws "no tab type is registered". Register this plugin's own Issues
  // type unconditionally: a private id plus the `extension` band never collides
  // with (and shadows) the built-in `builtin`-band type when that one exists.
  const sidebarRightTabs = ctx.get('sidebarRightTabs')
  // Switcher-private copy (a label the built-in `workspace` namespace lacks):
  // own namespace, so it never collides with the built-in dictionary.
  const SWITCHER_NS = 'workspace-switcher'
  const SWITCHER_TEXTS: Record<string, { noLabel: string; pinIssuesOn: string; pinIssuesOff: string; allSessions: string }> = {
    zh: { noLabel: '无标签', pinIssuesOn: '取消固定右侧 GitHub 面板', pinIssuesOff: '固定右侧 GitHub 面板', allSessions: '全部会话' },
    en: { noLabel: 'No label', pinIssuesOn: 'Unpin the GitHub panel', pinIssuesOff: 'Pin the GitHub panel', allSessions: 'All sessions' },
    ja: { noLabel: 'ラベルなし', pinIssuesOn: 'Issues パネルの固定を解除', pinIssuesOff: 'Issues パネルを固定', allSessions: 'すべてのセッション' },
    es: { noLabel: 'Sin etiqueta', pinIssuesOn: 'Desfijar el panel Issues', pinIssuesOff: 'Fijar el panel Issues', allSessions: 'Todas las sesiones' },
    fr: { noLabel: 'Sans étiquette', pinIssuesOn: 'Détacher le panneau Issues', pinIssuesOff: 'Épingler le panneau Issues', allSessions: 'Toutes les sessions' },
    de: { noLabel: 'Ohne Label', pinIssuesOn: 'Issues-Fenster lösen', pinIssuesOff: 'Issues-Fenster anheften', allSessions: 'Alle Sitzungen' },
    ru: { noLabel: 'Без метки', pinIssuesOn: 'Открепить панель Issues', pinIssuesOff: 'Закрепить панель Issues', allSessions: 'Все сеансы' },
    pt: { noLabel: 'Sem rótulo', pinIssuesOn: 'Desafixar o painel Issues', pinIssuesOff: 'Fixar o painel Issues', allSessions: 'Todas as sessões' },
  }
  const SWITCHER_FULL: Record<string, Record<string, string>> = {
    zh: LOC_zh, en: LOC_en, ja: LOC_ja, es: LOC_es, fr: LOC_fr, de: LOC_de, ru: LOC_ru, pt: LOC_pt,
  }
  for (const [locale, dict] of Object.entries(SWITCHER_TEXTS)) {
    ctx.effect(
      () => {
        try {
          return ctx.locale.register(SWITCHER_NS, locale, { ...(SWITCHER_FULL[locale] ?? {}), ...dict })
        } catch (reason: unknown) {
          // A hot reload can reapply before the prior disposer runs; the
          // existing dictionary already serves the key in that case.
          console.warn(`locale ${SWITCHER_NS}/${locale} already registered:`, reason)
          return () => {}
        }
      },
      `dsh-workspace-switcher: locale ${locale}`,
    )
  }
  const tSwitcher = ctx.locale.bind(SWITCHER_NS)
  const selectedWorkspaceKey: HostObservable<string | undefined> = {
    getSnapshot: () => (viewInstance.getSnapshot() as { activeWorkspaceKey?: string }).activeWorkspaceKey,
    subscribe: (listener: () => void) => viewInstance.subscribe(listener),
  }
  // Pinned-open flag for the right Issues column, shared by the switcher (which
  // re-asserts the open on Workspace/Session changes) and the panel's own pin
  // button. Persisted browser-locally so the choice survives restarts.
  let issuesPinnedValue = (() => {
    try { return globalThis.localStorage?.getItem(ISSUES_PIN_KEY) === '1' } catch { return false }
  })()
  const issuesPinnedListeners = new Set<() => void>()
  const issuesPinned: HostObservable<boolean> = {
    getSnapshot: () => issuesPinnedValue,
    subscribe: (listener: () => void) => {
      issuesPinnedListeners.add(listener)
      return () => { issuesPinnedListeners.delete(listener) }
    },
  }
  const toggleIssuesPin = (): void => {
    issuesPinnedValue = !issuesPinnedValue
    try { globalThis.localStorage?.setItem(ISSUES_PIN_KEY, issuesPinnedValue ? '1' : '0') } catch { /* storage unavailable */ }
    for (const listener of issuesPinnedListeners) listener()
  }
  // Section visibility lives in a module store (see settings.ts), read by the
  // switcher body and written by the Settings row below.
  ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'dsh-workspace-switcher',
    order: 50,
    label: () => '工作区切换器',
  }, SwitcherSettingsSection as any)), 'dsh-workspace-switcher: settings section')
  if (sidebarRight !== undefined && sidebarRightTabs !== undefined) {
    const t = ctx.locale.bind('workspace-switcher')
    const issuePanelInjected = (): IssuesPanelInjected => ({
      hooks: { selectedWorkspaceKey, issuesPinned },
      toggleIssuesPin,
      issuesPinOnLabel: tSwitcher('pinIssuesOn'),
      issuesPinOffLabel: tSwitcher('pinIssuesOff'),
      listIssues: (workspaceId: WorkspaceId) => fetchIssues(workspaceId),
      getIssue: (workspaceId: WorkspaceId, number: number) => fetchIssue(workspaceId, number),
      bindSessionIssue: (sessionId: SessionId, issue: number | null) => saveSessionIssue(String(sessionId), issue),
      newSessionForIssue: (workspaceId: WorkspaceId, issue: number, title: string) => {
        // `openWorkspace` only forwards `agentPreset`, so initialize the draft
        // through the conversation input the same way ui-workspace's
        // `startSession` does, while the beforeOpen hook still has the new id.
        const conversation = ctx.get('conversation')
        void uiWorkspace.openWorkspace(workspaceId, (sessionId: SessionId) => {
          void saveSessionIssue(String(sessionId), issue)
          const binding = sessions.binding(sessionId)
          if (binding !== undefined && conversation !== undefined) {
            conversation.input.requestDraftInitialization(binding, {
              prompt: t('issues.prompt', { n: issue, title }),
              whenDraftExists: 'append',
            })
          }
        })
      },
      openExternal: (url: string) => { window.open(url, '_blank', 'noopener') },
      noLabelText: tSwitcher('noLabel'),
    })
    ctx.effect(() => sidebarRightTabs.register(issuesDefinition(t)), 'dsh-workspace-switcher: issues type')
    ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
      name: 'sidebar.right.pane.tab',
      key: ISSUES_ID,
      locale: 'workspace-switcher',
      inject: issuePanelInjected,
    }, IssuesPanel)), 'dsh-workspace-switcher: issues body')
  }
  const injected = (): Record<string, unknown> => ({
    settleWorkspaceAction: () => {},
    settleSessionAppearance,
    setSessionAppearance: (sessionId: SessionId, appearance: unknown) =>
      saveSessionDecoration(String(sessionId), appearance as { color?: string | null; icon?: string | null }),
    startSession: (workspaceId?: WorkspaceId, options?: unknown) =>
      uiWorkspace.startSession(workspaceId, options),
    open: (sessionId: SessionId) => uiWorkspace.openSession(sessionId),
    listIssues: (workspaceId: WorkspaceId) => fetchIssues(workspaceId),
    bindSessionIssue: (sessionId: SessionId, issue: number | null) => saveSessionIssue(String(sessionId), issue),
    openIssuesPanel,
    setWorkspaceIcon: (workspaceId: WorkspaceId, icon: string | null) =>
      saveWorkspaceDecoration(String(workspaceId), { icon }),
    setWorkspaceColor: (workspaceId: WorkspaceId, color: string | null) =>
      saveWorkspaceDecoration(String(workspaceId), { color }),
    searchSessions: async (query: string, signal: AbortSignal) => {
      const result = await sessions.search(query, signal)
      if (!result.ok) throw new Error(result.error.message)
      return result.value
    },
    searchResultLimit: sessions.searchResultLimit,
    requestSessionRename: () => {},
    notifyArchivedNotOpenable: () => {},
    issuesPinOnLabel: tSwitcher('pinIssuesOn'),
    issuesPinOffLabel: tSwitcher('pinIssuesOff'),
    allSessionsLabel: tSwitcher('allSessions'),
    renameWorkspace: (workspaceId: WorkspaceId, title: string) =>
      workspaces.rename(workspaceId, title),
    deleteWorkspace: (workspaceId: WorkspaceId) => workspaces.delete(workspaceId),
    insertWorkspaceBefore: (workspaceId: WorkspaceId, beforeWorkspaceId?: WorkspaceId) =>
      workspaces.insertBefore(workspaceId, beforeWorkspaceId),
    unarchiveSession: (sessionId: SessionId) => uiWorkspace.unarchiveSession(sessionId),
    // Registry-level pin toggle: writes the Host `pinnedSessionIds` set that
    // drives both the Pinned section and each row's pin state, so the same
    // control can pin and unpin symmetrically.
    togglePin: (sessionId: SessionId, pinned: boolean) => {
      const pending = pinned ? workspaces.pinSession(sessionId) : workspaces.unpinSession(sessionId)
      pending.catch((reason: unknown) => { console.warn('pin toggle rejected:', reason) })
    },
    createWorkspace: (input: { path: string }) => workspaces.create(input),
    requestSearch: () => {},
    requestAddWorkspace: () => {},
    closeAddWorkspace: () => {},
    setDirectoryBusy: () => {},
    hooks: {
      workspaceActionRequest: constantObservable(null),
      sessionAppearanceRequest,
      contextMenuOpener: ctx.contextMenus.opener,
      directoryFlow: constantObservable(false),
      hostInfo,
      workspaceShortcuts: constantObservable({}),
      shortcuts: constantObservable([]),
      issuesPinned,
    },
  })
  // Registering at a lower priority than the built-in browser (default 0)
  // shadows it: the switcher becomes the sidebar browsing region while the
  // built-in stays available when this plugin is disabled. The child holes
  // (row actions, trailing/leading/hover) are declared by the built-in
  // ui-workspace registration — redeclaring them here would throw
  // "slot is already declared", so this registration deliberately omits
  // `children` and renders them through the existing declarations.
  ctx.slots.inject('sidebar.workspaces', () => ctx.slots.register(
    {
      name: 'sidebar.workspaces',
      priority: -1,
      store: viewStore,
      inject: injected,
      locale: 'workspace-switcher',
    },
    SwitcherSection as any,
  ))
}
