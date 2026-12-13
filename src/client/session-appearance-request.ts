/**
 * Request channel for the Session appearance dialog: the session context-menu
 * action sets the target here; the switcher body reads it and renders the
 * editor. Mirrors the workspace request store so the opener (menu action) and
 * the renderer (switcher body) share no props.
 */
import type { SessionAppearanceRequest } from './contract/slots.ts'

let request: SessionAppearanceRequest | null = null
const listeners = new Set<() => void>()

/** Current request (null when the dialog is closed). */
export function getSessionAppearanceRequest(): SessionAppearanceRequest | null {
  return request
}

/**
 * Subscribe to request changes.
 * @param listener - notified on every change.
 * @returns unsubscribe.
 */
export function subscribeSessionAppearanceRequest(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/**
 * Open (or close, with null) the Session appearance dialog.
 * @param next - the pending request, or null to dismiss.
 */
export function setSessionAppearanceRequest(next: SessionAppearanceRequest | null): void {
  if (request === next) return
  request = next
  for (const listener of listeners) listener()
}
