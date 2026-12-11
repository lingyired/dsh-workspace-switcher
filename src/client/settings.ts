/**
 * Workspace-switcher section visibility, persisted browser-locally so the
 * choice survives reloads and restarts. Kept tiny and framework-free so both
 * the switcher body and the Settings row read the same shape.
 */

/** Which of the switcher's status sections are shown below the Workspace tiles. */
export interface SwitcherSectionSettings {
  /** The "Needs you" section (Sessions awaiting an approval / question / plan). */
  showNeedsYou: boolean
  /** The "Working" section (running, plus finished-but-unread Sessions). */
  showWorking: boolean
  /** The "Today" catch-all list. */
  showToday: boolean
}

/** Browser-local storage key for the section settings. */
export const SETTINGS_KEY = 'dsh-workspace-switcher:settings'

/** Defaults: every section on, matching the pre-settings behavior. */
export const DEFAULT_SECTION_SETTINGS: SwitcherSectionSettings = {
  showNeedsYou: true,
  showWorking: true,
  showToday: true,
}

/**
 * Read the persisted section settings, tolerating absent or corrupt storage.
 * @returns the stored settings merged over the defaults.
 */
export function readSectionSettings(): SwitcherSectionSettings {
  try {
    const raw = globalThis.localStorage?.getItem(SETTINGS_KEY)
    const parsed: unknown = raw === null || raw === undefined ? {} : JSON.parse(raw)
    const value = typeof parsed === 'object' && parsed !== null ? parsed as Partial<SwitcherSectionSettings> : {}
    return { ...DEFAULT_SECTION_SETTINGS, ...value }
  } catch {
    return { ...DEFAULT_SECTION_SETTINGS }
  }
}
