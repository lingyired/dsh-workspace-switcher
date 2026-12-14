/**
 * Module store for this plugin's own workspace/session decorations (colour +
 * icon), loaded from and persisted to the plugin's Host routes. The UI reads it
 * through `useDecorations` instead of the locally-added `workspaces` service
 * fields, so the feature works on a stock DSH.
 */
import {
  type DecorationsDocument, type Decoration,
  fetchDecorations, putWorkspaceDecoration, putSessionDecoration, putSessionIssue,
} from './plugin-routes.ts'

let state: DecorationsDocument = { workspaces: {}, sessions: {} }
const listeners = new Set<() => void>()
let loadStarted = false

function emit(): void {
  for (const listener of listeners) listener()
}

/**
 * Current decorations snapshot (stable identity until it changes).
 * @returns the decorations document.
 */
export function getDecorations(): DecorationsDocument {
  return state
}

/**
 * Subscribe to decoration changes.
 * @param listener - notified on every change.
 * @returns unsubscribe.
 */
export function subscribeDecorations(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/**
 * Load decorations from the Host once (idempotent, retries after failure).
 */
export async function loadDecorations(): Promise<void> {
  if (loadStarted) return
  loadStarted = true
  try {
    state = await fetchDecorations()
    emit()
  } catch {
    loadStarted = false
  }
}

/**
 * Optimistically set a workspace decoration and persist it.
 * @param workspaceId - target workspace id.
 * @param patch - colour and/or icon overrides.
 */
export async function saveWorkspaceDecoration(workspaceId: string, patch: Decoration): Promise<void> {
  state = { ...state, workspaces: { ...state.workspaces, [workspaceId]: { ...state.workspaces[workspaceId], ...patch } } }
  emit()
  try { await putWorkspaceDecoration(workspaceId, patch) } catch (reason) { console.warn('workspace decoration not saved:', reason) }
}

/**
 * Optimistically set a session decoration and persist it.
 * @param sessionId - target session id.
 * @param patch - colour and/or icon overrides.
 */
export async function saveSessionDecoration(sessionId: string, patch: Decoration): Promise<void> {
  state = { ...state, sessions: { ...state.sessions, [sessionId]: { ...state.sessions[sessionId], ...patch } } }
  emit()
  try { await putSessionDecoration(sessionId, patch) } catch (reason) { console.warn('session decoration not saved:', reason) }
}

/**
 * Optimistically bind/clear a session's GitHub issue and persist it.
 * @param sessionId - target session id.
 * @param issue - issue number, or null to clear.
 */
export async function saveSessionIssue(sessionId: string, issue: number | null): Promise<void> {
  state = { ...state, sessions: { ...state.sessions, [sessionId]: { ...state.sessions[sessionId], issue } } }
  emit()
  try { await putSessionIssue(sessionId, issue) } catch { /* best-effort */ }
}
