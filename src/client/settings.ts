/**
 * Workspace-switcher section visibility, persisted browser-locally so the
 * choice survives reloads and restarts. A tiny module-level snapshot store is
 * shared by the switcher body (reads) and the Settings row (writes) without
 * depending on slot inject-hook plumbing.
 */

/** Which of the switcher's status sections are shown below the Workspace tiles. */
export interface SwitcherSectionSettings {
  /** The "Needs you" section (Sessions awaiting an approval / question / plan). */
  showNeedsYou: boolean
  /** The "Working" section (running, plus finished-but-unread Sessions). */
  showWorking: boolean
  /** The "Today" catch-all list. */
  showToday: boolean
  /** How many rows of Workspace tiles to show before the "more" disclosure. */
  tileRows: number
}

/** Browser-local storage key for the section settings (v2: defaults changed). */
export const SETTINGS_KEY = 'dsh-workspace-switcher:settings:v2'

/** Defaults: only the Pinned area and one default session list; the extra
 *  status sections are opt-in. */
export const DEFAULT_SECTION_SETTINGS: SwitcherSectionSettings = {
  showNeedsYou: false,
  showWorking: false,
  showToday: true,
  tileRows: 2,
}

function load(): SwitcherSectionSettings {
  try {
    const raw = globalThis.localStorage?.getItem(SETTINGS_KEY)
    const parsed: unknown = raw === null || raw === undefined ? {} : JSON.parse(raw)
    const value = typeof parsed === 'object' && parsed !== null ? parsed as Partial<SwitcherSectionSettings> : {}
    return { ...DEFAULT_SECTION_SETTINGS, ...value }
  } catch {
    return { ...DEFAULT_SECTION_SETTINGS }
  }
}

let current: SwitcherSectionSettings = load()
const listeners = new Set<() => void>()

/** Current section settings snapshot (stable identity until they change). */
export function getSectionSettings(): SwitcherSectionSettings {
  return current
}

/** Subscribe to section-settings changes; returns an unsubscribe. */
export function subscribeSectionSettings(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Merge a patch, persist it, and notify subscribers. */
export function updateSectionSettings(patch: Partial<SwitcherSectionSettings>): void {
  current = { ...current, ...patch }
  try { globalThis.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(current)) } catch { /* storage unavailable */ }
  for (const listener of listeners) listener()
}
