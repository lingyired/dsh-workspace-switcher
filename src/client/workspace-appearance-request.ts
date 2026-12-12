/**
 * Request channel for the Workspace appearance dialog: a context-menu action or
 * the tile's icon button sets the target Workspace here; the switcher body reads
 * it and renders the editor. Kept as a tiny module store so the opener (menu
 * action) and the renderer (switcher body) do not need shared props.
 */

/** A pending request to edit one Workspace's icon/colour. */
export interface WorkspaceAppearanceRequest {
  workspaceId: string
  title?: string
  color?: string
  icon?: string
}

let request: WorkspaceAppearanceRequest | null = null
const listeners = new Set<() => void>()

/** Current request (null when the dialog is closed). */
export function getWorkspaceAppearanceRequest(): WorkspaceAppearanceRequest | null {
  return request
}

/** Subscribe to request changes. */
export function subscribeWorkspaceAppearanceRequest(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Open (or close, with null) the Workspace appearance dialog. */
export function setWorkspaceAppearanceRequest(next: WorkspaceAppearanceRequest | null): void {
  if (request === next) return
  request = next
  for (const listener of listeners) listener()
}
