/**
 * Dedicated Settings section for the workspace switcher: its own navigation
 * entry in the Settings sidebar, holding the section-visibility toggles. Reads
 * and writes the shared section-settings store so the sidebar updates live.
 */
import { type ReactNode, useSyncExternalStore } from 'react'
import {
  getSectionSettings, subscribeSectionSettings, updateSectionSettings,
  type SwitcherSectionSettings,
} from './settings.ts'

const rowStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '12px 0',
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
 * Render the switcher Settings page.
 * @returns the section title and its visibility toggles.
 */
export function SwitcherSettingsSection(): ReactNode {
  const settings = useSyncExternalStore(subscribeSectionSettings, getSectionSettings, getSectionSettings)
  const rows: { key: keyof SwitcherSectionSettings; label: string; hint: string }[] = [
    { key: 'showNeedsYou', label: '待你处理', hint: '等你审批、回答或确认计划的会话。' },
    { key: 'showWorking', label: '进行中', hint: '正在生成，或已完成但你还没打开看过的会话。' },
    { key: 'showToday', label: '全部会话', hint: '其余会话的默认列表（不限当天）。' },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '2px 0' }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, lineHeight: '28px', color: 'var(--dsw-alias-label-primary)' }}>
        工作区切换器
      </h2>
      <p style={{ margin: 0, fontSize: 12.5, lineHeight: '19px', color: 'var(--dsw-alias-label-tertiary)' }}>
        选择左侧工作区下面显示哪些分区。关掉的分区里的会话不会丢，会按「待你处理 → 进行中 → 全部会话」的顺序落到下一个开着的分区。
      </p>
      <div style={{
        display: 'flex', flexDirection: 'column', marginTop: 8,
        padding: '0 14px', border: '0.5px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-lg)',
        background: 'var(--dsw-alias-bg-layer-1)',
      }}>
        {rows.map((row) => (
          <label key={row.key} style={rowStyle}>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
              <span style={{ fontSize: 13, color: 'var(--dsw-alias-label-primary)' }}>{row.label}</span>
              <span style={{ fontSize: 12, color: 'var(--dsw-alias-label-tertiary)' }}>{row.hint}</span>
            </span>
            <input
              type="checkbox"
              style={checkboxStyle}
              checked={settings[row.key]}
              onChange={(event) => { updateSectionSettings({ [row.key]: event.target.checked }) }}
            />
          </label>
        ))}
        <label style={{ ...rowStyle, borderBottom: 'none', cursor: 'default' }}>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <span style={{ fontSize: 13, color: 'var(--dsw-alias-label-primary)' }}>工作区显示行数</span>
            <span style={{ fontSize: 12, color: 'var(--dsw-alias-label-tertiary)' }}>超出后收进「还有 N 个」。</span>
          </span>
          <select
            value={settings.tileRows}
            onChange={(event) => { updateSectionSettings({ tileRows: Number(event.target.value) }) }}
            style={{
              height: 28, padding: '0 8px', fontSize: 12.5,
              border: '1px solid var(--dsw-alias-border-l2)', borderRadius: 'var(--dsw-radius-sm)',
              background: 'var(--dsw-alias-bg-layer-2)', color: 'var(--dsw-alias-label-primary)',
            }}
          >
            {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} 行</option>)}
          </select>
        </label>
      </div>
    </div>
  )
}
