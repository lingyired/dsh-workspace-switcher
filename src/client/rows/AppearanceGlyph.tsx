/** Render a stored appearance icon: line icon, uploaded image, or a text glyph. */
import type { ReactNode } from 'react'
import { APPEARANCE_ICONS } from './appearance-icons.ts'
import { APPEARANCE_ICON_BODIES } from './icons-data.ts'
import css from './AppearanceGlyph.module.css'

/**
 * Render a 24x24 icon body from the plugin catalog.
 * @param props - trusted static SVG group body and pixel size.
 * @returns the inline SVG.
 */
export function IconBody({ body, size }: { readonly body: string; readonly size: number }): ReactNode {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  )
}

/**
 * @param props - stored icon value and the line-icon size.
 * @returns the line icon, image, or plain glyph.
 */
export function AppearanceGlyph({ icon, size = 14 }: {
  readonly icon: string
  readonly size?: number
}): ReactNode {
  if (icon.startsWith('data:')) return <img className={css.image} src={icon} alt="" />
  // Sessions store `icon:<catalog id>`; Workspaces store the catalog id alone
  // (`lucide:…` / `brand:…`). Both resolve against the same artwork.
  const prefixed = icon.startsWith('icon:')
  if (prefixed || icon.startsWith('lucide:') || icon.startsWith('brand:')) {
    const key = prefixed ? icon.slice(5) : icon
    const body = APPEARANCE_ICON_BODIES[key]
    if (body !== undefined) return <IconBody body={body} size={size} />
    const entry = APPEARANCE_ICONS.find(candidate => candidate.name === key)
    if (entry !== undefined) return <entry.component size={size} />
  }
  return <>{icon}</>
}
