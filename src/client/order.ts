/**
 * Browser-local manual session order per account (a Workspace id, or the flat
 * all-Workspaces account). Absent accounts fall back to recency. Self-contained
 * so drag reordering does not depend on the built-in view store's order actions.
 */

/** Persisted manual orders keyed by account. */
export interface SessionOrderState {
  byAccount: Readonly<Record<string, readonly string[]>>
}

const ORDER_KEY = 'dsh-workspace-switcher:order:v1'

function load(): SessionOrderState {
  try {
    const raw = globalThis.localStorage?.getItem(ORDER_KEY)
    const parsed: unknown = raw === null || raw === undefined ? {} : JSON.parse(raw)
    const byAccount = typeof parsed === 'object' && parsed !== null
      && typeof (parsed as { byAccount?: unknown }).byAccount === 'object'
      && (parsed as { byAccount?: unknown }).byAccount !== null
      ? (parsed as { byAccount: Record<string, readonly string[]> }).byAccount
      : {}
    return { byAccount }
  } catch {
    return { byAccount: {} }
  }
}

let state: SessionOrderState = load()
const listeners = new Set<() => void>()

/** Current order state snapshot (stable until it changes). */
export function getOrderState(): SessionOrderState {
  return state
}

/** Subscribe to order changes; returns an unsubscribe. */
export function subscribeOrder(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/**
 * Save one account's manual order and notify subscribers.
 * @param accountKey - Workspace id, or the flat all-Workspaces account key.
 * @param order - the full ordered Session ids for that account.
 */
export function setAccountOrder(accountKey: string, order: readonly string[]): void {
  state = { byAccount: { ...state.byAccount, [accountKey]: [...order] } }
  try { globalThis.localStorage?.setItem(ORDER_KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  for (const listener of listeners) listener()
}
