/** Uploaded Workspace tile icons: square PNG encoding and the file picker used by menus. */
import type { WorkspaceId } from '@deepseek-ai/dsh-api-workspace-controller/client'

/** Preset Workspace tile accent colours offered by the workspace context menu. */
export const WORKSPACE_COLORS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
] as readonly string[]

/** Uploaded Workspace icon edge in CSS pixels. */
const ICON_SIZE = 64

/**
 * Read an uploaded image and encode it as a square PNG data URL.
 * @param file - user-selected image file.
 * @returns the encoded icon.
 */
export function encodeWorkspaceIcon(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => { reject(reader.error ?? new Error('read failed')) }
    reader.onload = () => {
      const image = new Image()
      image.onerror = () => { reject(new Error('decode failed')) }
      image.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = ICON_SIZE
        canvas.height = ICON_SIZE
        const context = canvas.getContext('2d')
        if (context === null) { reject(new Error('no 2d context')); return }
        const scale = Math.max(ICON_SIZE / image.width, ICON_SIZE / image.height)
        const width = image.width * scale
        const height = image.height * scale
        context.drawImage(image, (ICON_SIZE - width) / 2, (ICON_SIZE - height) / 2, width, height)
        resolve(canvas.toDataURL('image/png'))
      }
      image.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

/** Ask for one image file through a transient file input. */
export function pickWorkspaceIcon(): Promise<File | undefined> {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.hidden = true
    input.onchange = () => {
      resolve(input.files?.[0])
      input.remove()
    }
    input.oncancel = () => {
      resolve(undefined)
      input.remove()
    }
    document.body.appendChild(input)
    input.click()
  })
}

/** Encode and save a picked icon for one Workspace. */
export async function uploadWorkspaceIcon(
  workspaceId: WorkspaceId,
  setIcon: (workspaceId: WorkspaceId, icon: string | null) => Promise<unknown>,
): Promise<void> {
  const file = await pickWorkspaceIcon()
  if (file === undefined) return
  await setIcon(workspaceId, await encodeWorkspaceIcon(file))
}
