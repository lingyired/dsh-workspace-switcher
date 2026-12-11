/**
 * Settings row for the workspace switcher: toggles which status sections the
 * switcher shows below the Workspace tiles. Registered into the app's
 * `settings.general.item` slot; state lives in the shared switcher settings
 * observable so the sidebar updates the moment a toggle flips.
 */
import { type ReactNode, useState } from 'react'
import type {
  HostObservable, InjectFace, PropsHooks,
} from '@deepseek-ai/dsh-client-ui-slots/client'
import type { SwitcherSectionSettings } from './settings.ts'

/** Injected writes the row drives. */
interface SwitcherSettingsInjected {
  updateSettings: (patch: Partial<SwitcherSectionSettings>) => void
}

/** Props assembled by the settings.general.item seat. */
export type SwitcherSettingsItemProps =
  PropsHooks<{ switcherSettings: HostObservable<SwitcherSectionSettings> }>
  & InjectFace<SwitcherSettingsInjected>

const rowStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '10px 0',
  borderBottom: '0.5px solid var(--dsw-alias-border-l2)',
  fontSize: 13,
  color: 'var(--dsw-alias-label-primary)',
  cursor: 'pointer',
} as const

const checkboxStyle = {
  width: 16,
  height: 16,
  accentColor: 'var(--dsw-alias-brand-primary)',
  cursor: 'pointer',
} as const

/**
 * Render the switcher's section-visibility settings.
 * @param props - the shared settings observable and its updater.
 * @returns a collapsible settings block.
 */
export function SwitcherSettingsItem(props: SwitcherSettingsItemProps): ReactNode {
  const settings = props.useSwitcherSettings(value => value)
  const { updateSettings } = props
  const [open, setOpen] = useState(false)
  const rows: { key: keyof SwitcherSectionSettings; label: string }[] = [
    { key: 'showNeedsYou', label: '显示「待你处理」区' },
    { key: 'showWorking', label: '显示「进行中」区' },
    { key: 'showToday', label: '显示「今天」区' },
  ]
  return (
    <div style={{ width: '100%', boxSizing: 'border-box' }}>
      <button
        type="button"
        onClick={() => { setOpen(current => !current) }}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, width: '100%',
          padding: '16px 0', border: 'none', borderBottom: '1px solid var(--dsw-alias-border-l2)',
          background: 'transparent', cursor: 'pointer', font: 'inherit', color: 'inherit', textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 4, minWidth: 0 }}>
          <span style={{ fontSize: 14, lineHeight: '22px', color: 'var(--dsw-alias-label-primary)' }}>工作区切换器</span>
          <span style={{ fontSize: 12, lineHeight: '18px', color: 'var(--dsw-alias-label-tertiary)' }}>
            选择下方显示哪些分区。
          </span>
        </span>
        <span style={{ flex: 'none', color: 'var(--dsw-alias-label-tertiary)', transition: 'transform .16s ease', transform: open ? 'rotate(180deg)' : 'none' }}>
          ▾
        </span>
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', padding: '2px 0 12px' }}>
          {rows.map(row => (
            <label key={row.key} style={rowStyle}>
              <span>{row.label}</span>
              <input
                type="checkbox"
                style={checkboxStyle}
                checked={settings[row.key]}
                onChange={(event) => { updateSettings({ [row.key]: event.target.checked }) }}
              />
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
