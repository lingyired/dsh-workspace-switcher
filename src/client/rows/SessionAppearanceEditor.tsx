/** Session row appearance editor: colour palette with system picker and a searchable glyph picker. */
import { type CSSProperties, type ReactNode, useCallback, useMemo, useState } from 'react'
import { Button, Modal } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { WorkspaceSessionAppearance } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { SessionAppearanceRequest, WorkspaceBrowserProps } from '../contract/slots.ts'
import { APPEARANCE_PLUGIN_ICONS, SESSION_COLOR_PRESETS } from './appearance-icons.ts'
import { IconBody } from './AppearanceGlyph.tsx'
import css from './SessionAppearanceEditor.module.css'

type Props = Pick<WorkspaceBrowserProps, 't'> & {
  readonly request: SessionAppearanceRequest
  readonly settle: () => void
  readonly save: WorkspaceBrowserProps['setSessionAppearance']
}

/**
 * Edit one Session's row tint and leading glyph.
 * @param props - captured request, save/settle actions, and copy.
 * @returns the appearance dialog.
 */
export function SessionAppearanceEditor({ request, settle, save, t }: Props): ReactNode {
  const [color, setColor] = useState<string | undefined>(request.appearance?.color)
  const [icon, setIcon] = useState<string | undefined>(request.appearance?.icon)
  const [query, setQuery] = useState('')
  const [custom, setCustom] = useState(request.appearance?.icon?.startsWith('icon:') === true
    ? ''
    : request.appearance?.icon ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)
  const normalizedQuery = query.trim().toLowerCase()
  const icons = useMemo(
    () => normalizedQuery === ''
      ? APPEARANCE_PLUGIN_ICONS
      : APPEARANCE_PLUGIN_ICONS.filter(entry =>
        entry.keywords.some(keyword => keyword.toLowerCase().includes(normalizedQuery))),
    [normalizedQuery],
  )
  const close = useCallback((): void => {
    if (saving) return
    settle()
  }, [saving, settle])
  const clearColor = useCallback((): void => { setColor(undefined) }, [])
  const clearIcon = useCallback((): void => { setIcon(undefined); setCustom('') }, [])
  const confirm = useCallback((): void => {
    setSaving(true)
    setError(false)
    const next: WorkspaceSessionAppearance = {
      ...color === undefined ? {} : { color },
      ...icon === undefined ? {} : { icon },
    }
    save(request.sessionId, next).then(() => {
      setSaving(false)
      settle()
    }).catch(() => {
      setSaving(false)
      setError(true)
    })
  }, [color, icon, request.sessionId, save, settle])
  return (
    <Modal
      open
      onClose={close}
      closeLabel={t('close')}
      title={t('menu.appearance')}
      description={request.displayTitle}
      footer={(
        <>
          <Button variant="outline" disabled={saving} onClick={close}>{t('cancel')}</Button>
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
          <div className={css.row}>
            <label className={css.custom}>
              <span>{t('appearance.customColor')}</span>
              <input
                type="color"
                value={color ?? '#3b82f6'}
                onChange={(event) => { setColor(event.target.value) }}
              />
            </label>
            <Button variant="outline" onClick={clearColor}>
              {t('menu.clearAppearance')}
            </Button>
          </div>
        </section>

        <section className={css.section}>
          <h3 className={css.heading}>{t('appearance.icon')}</h3>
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
                aria-pressed={icon === `icon:${entry.id}`}
                onClick={() => { setIcon(`icon:${entry.id}`); setCustom('') }}
              >
                <IconBody body={entry.body} size={16} />
              </button>
            ))}
            {icons.length === 0 && <span className={css.note}>{t('appearance.noMatch')}</span>}
          </div>
          <label className={css.custom}>
            <span>{t('appearance.customIcon')}</span>
            <input
              className={css.input}
              aria-label={t('appearance.customIcon')}
              value={custom}
              maxLength={8}
              onChange={(event) => {
                setCustom(event.target.value)
                setIcon(event.target.value.trim() === '' ? undefined : event.target.value.trim())
              }}
            />
          </label>
          <Button variant="outline" onClick={clearIcon}>
            {t('menu.clearAppearance')}
          </Button>
        </section>
        {error && <div className={css.error}>{t('appearance.saveFailed')}</div>}
      </div>
    </Modal>
  )
}
