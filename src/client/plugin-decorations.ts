/**
 * Module store for this plugin's own workspace/session decorations (colour +
 * icon), persisted to the plugin's Host routes and mirrored in browser-local
 * storage. The UI reads it through `useDecorations` instead of the
 * locally-added `workspaces` service fields, so the feature works on a stock
 * DSH; the mirror keeps a choice on this machine even when a Host write cannot
 * land, and a Host document still fills in ids the mirror does not know.
 */
import {
  type DecorationsDocument, type Decoration,
  fetchDecorations, putWorkspaceDecoration, putSessionDecoration, putSessionIssue,
} from './plugin-routes.ts'

/** Browser-local copy of the document, keyed by this app's origin. */
const LOCAL_KEY = 'dsh-workspace-switcher:decorations'

/** Read the local mirror, tolerating absent or corrupt storage. */
function readLocal(): DecorationsDocument {
  try {
    const raw = globalThis.localStorage?.getItem(LOCAL_KEY)
    const parsed: unknown = raw === null || raw === undefined ? undefined : JSON.parse(raw)
    if (parsed !== null && typeof parsed === 'object') {
      const doc = parsed as Partial<DecorationsDocument>
      return { workspaces: doc.workspaces ?? {}, sessions: doc.sessions ?? {} }
    }
  } catch { /* storage unavailable or corrupt */ }
  return { workspaces: {}, sessions: {} }
}

/** Persist the document to the local mirror (best effort). */
function writeLocal(doc: DecorationsDocument): void {
  try { globalThis.localStorage?.setItem(LOCAL_KEY, JSON.stringify(doc)) } catch { /* storage unavailable */ }
}

let state: DecorationsDocument = readLocal()
const listeners = new Set<() => void>()
let loadStarted = false

function emit(): void {
  for (const listener of listeners) listener()
}

/**
 * Apply one patch to a decoration, dropping fields the patch clears.
 * @param entry - the current decoration, if any.
 * @param patch - colour/icon/issue overrides; null clears a field.
 * @returns the next decoration, or undefined when nothing remains.
 */
function patched(entry: Decoration | undefined, patch: Decoration): Decoration | undefined {
  const next: Decoration = { ...entry, ...patch }
  if (next.color === null) delete next.color
  if (next.icon === null) delete next.icon
  if (next.issue === null) delete next.issue
  return Object.keys(next).length === 0 ? undefined : next
}

/**
 * Replace one bucket entry, keeping the document immutable and mirrored.
 * @param bucket - 'workspaces' or 'sessions'.
 * @param id - entry id.
 * @param patch - fields to merge; null clears.
 */
function setEntry(bucket: keyof DecorationsDocument, id: string, patch: Decoration): void {
  const entries = { ...state[bucket] }
  const entry = patched(entries[id], patch)
  if (entry === undefined) delete entries[id]
  else entries[id] = entry
  state = { ...state, [bucket]: entries }
  writeLocal(state)
  emit()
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
 * The local mirror wins per id, so a Host write that never landed cannot
 * erase a choice made here.
 */
export async function loadDecorations(): Promise<void> {
  if (loadStarted) return
  loadStarted = true
  try {
    const host = await fetchDecorations()
    state = {
      workspaces: { ...host.workspaces, ...state.workspaces },
      sessions: { ...host.sessions, ...state.sessions },
    }
    writeLocal(state)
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
  setEntry('workspaces', workspaceId, patch)
  try { await putWorkspaceDecoration(workspaceId, patch) } catch (reason) { console.warn('workspace decoration not saved to the Host:', reason) }
}

/**
 * Optimistically set a session decoration and persist it.
 * @param sessionId - target session id.
 * @param patch - colour and/or icon overrides.
 */
export async function saveSessionDecoration(sessionId: string, patch: Decoration): Promise<void> {
  setEntry('sessions', sessionId, patch)
  try { await putSessionDecoration(sessionId, patch) } catch (reason) { console.warn('session decoration not saved to the Host:', reason) }
}

/**
 * Optimistically bind/clear a session's GitHub issue and persist it.
 * @param sessionId - target session id.
 * @param issue - issue number, or null to clear.
 */
export async function saveSessionIssue(sessionId: string, issue: number | null): Promise<void> {
  setEntry('sessions', sessionId, { issue })
  try { await putSessionIssue(sessionId, issue) } catch (reason) { console.warn('session issue not saved to the Host:', reason) }
}
