/**
 * Workspace appearance dialog: colour swatches + a custom colour well, plus an
 * icon that can be picked from an image file. Mirrors the Session appearance
 * dialog's layout; opened from the workspace context menu or the tile icon.
 */
import { type CSSProperties, type ReactNode, useMemo, useState } from 'react'
import { Button, Modal } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { WorkspaceBrowserProps } from '../contract/slots.ts'
import { APPEARANCE_PLUGIN_ICONS, SESSION_COLOR_PRESETS } from './appearance-icons.ts'
import { AppearanceGlyph, IconBody } from './AppearanceGlyph.tsx'
import { encodeWorkspaceIcon } from '../workspace-icon.ts'
import type { WorkspaceAppearanceRequest } from '../workspace-appearance-request.ts'
import css from './SessionAppearanceEditor.module.css'

type Props = Pick<WorkspaceBrowserProps, 't'> & {
  readonly request: WorkspaceAppearanceRequest
  readonly title: string
  readonly color: string | undefined
  readonly icon: string | undefined
  readonly settle: () => void
  readonly save: (patch: { color?: string | null; icon?: string | null }) => Promise<void>
}

/**
 * Render the Workspace icon-and-colour dialog.
 * @param props - current appearance, save/settle actions, and copy.
 * @returns the appearance dialog.
 */
export function WorkspaceAppearanceEditor({ request, title, color: initialColor, icon: initialIcon, settle, save, t }: Props): ReactNode {
  const [color, setColor] = useState<string | undefined>(initialColor)
  const [icon, setIcon] = useState<string | undefined>(initialIcon)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const icons = useMemo(
    () => normalizedQuery === ''
      ? APPEARANCE_PLUGIN_ICONS
      : APPEARANCE_PLUGIN_ICONS.filter(entry =>
        entry.keywords.some(keyword => keyword.toLowerCase().includes(normalizedQuery))),
    [normalizedQuery],
  )
  const clearAll = (): void => { setColor(undefined); setIcon(undefined) }
  const confirm = (): void => {
    setSaving(true)
    setError(false)
    save({ color: color ?? null, icon: icon ?? null }).then(() => {
      setSaving(false)
      settle()
    }).catch(() => {
      setSaving(false)
      setError(true)
    })
  }
  return (
    <Modal
      open
      onClose={() => { if (!saving) settle() }}
      closeLabel={t('close')}
      title={t('menu.appearance')}
      description={title}
      footer={(
        <>
          <Button variant="ghost" className={css.footerClear} disabled={saving} onClick={clearAll}>
            {t('menu.clearAppearance')}
          </Button>
          <Button variant="outline" disabled={saving} onClick={settle}>{t('cancel')}</Button>
          <Button variant="primary" disabled={saving} onClick={confirm}>{t('save')}</Button>
        </>
      )}
    >
      <div className={css.sections}>
        <section className={css.section}>
          <h3 className={css.heading}>{t('appearance.color')}</h3>
          <div className={css.swatches}>
            {SESSION_COLOR_PRESETS.map(preset => (
              <button
                key={preset}
                type="button"
                className={css.swatch}
                style={{ '--dsh-swatch': preset } as CSSProperties}
                aria-label={preset}
                aria-pressed={color === preset}
                onClick={() => { setColor(preset) }}
              />
            ))}
          </div>
          <div className={css.colorRow}>
            <span className={css.rowLabel}>{t('appearance.customColor')}</span>
            <input
              type="color"
              className={css.colorInput}
              value={color ?? '#3b82f6'}
              aria-label={t('appearance.customColor')}
              onChange={(event) => { setColor(event.target.value) }}
            />
          </div>
        </section>

        <section className={css.section}>
          <h3 className={css.heading}>{t('appearance.icon')}</h3>
          <div className={css.iconRow}>
            <span className={css.iconPreview}>
              {icon === undefined
                ? <span className={css.iconPlaceholder}>{t('appearance.icon')}</span>
                : <AppearanceGlyph icon={icon} size={22} />}
            </span>
            <label className={css.filePick}>
              {t('workspace.changeIcon')}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file === undefined) return
                  encodeWorkspaceIcon(file).then(setIcon).catch(() => { setError(true) })
                }}
              />
            </label>
            {icon !== undefined && (
              <button type="button" className={css.removeIcon} onClick={() => { setIcon(undefined) }}>
                {t('menu.clearAppearance')}
              </button>
            )}
          </div>
          <input
            className={css.search}
            value={query}
            placeholder={t('appearance.search')}
            onChange={(event) => { setQuery(event.target.value) }}
          />
          <div className={css.icons}>
            {icons.map(entry => (
              <button
                key={entry.id}
                type="button"
                className={css.iconButton}
                aria-label={entry.label}
                aria-pressed={icon === entry.id}
                onClick={() => { setIcon(entry.id) }}
              >
                <IconBody body={entry.body} size={16} />
              </button>
            ))}
            {icons.length === 0 && <span className={css.note}>{t('appearance.noMatch')}</span>}
          </div>
          {error && <span className={css.error}>{t('appearance.saveFailed')}</span>}
        </section>
      </div>
    </Modal>
  )
}
