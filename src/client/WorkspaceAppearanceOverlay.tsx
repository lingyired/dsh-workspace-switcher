/**
 * Shell overlay that renders the Workspace appearance dialog whenever the
 * module request store holds a target. Pure: it reads the request store and
 * receives save/settle callbacks through its inject face, so it needs no slot
 * props or service hooks.
 */
import { type ReactNode, useSyncExternalStore } from 'react'
import type { InjectFace, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots/client'
import { WorkspaceAppearanceEditor } from './rows/WorkspaceAppearanceEditor.tsx'
import {
  getWorkspaceAppearanceRequest, subscribeWorkspaceAppearanceRequest,
} from './workspace-appearance-request.ts'

/** Injected writes the overlay drives. */
interface WorkspaceAppearanceOverlayInjected {
  settle: () => void
  save: (workspaceId: string, patch: { color?: string | null; icon?: string | null }) => Promise<void>
}

type Props = InjectFace<WorkspaceAppearanceOverlayInjected> & PropsLocale<'workspace'>

/**
 * Render the appearance dialog for the pending Workspace, or nothing.
 * @param props - injected save/settle callbacks and the locale seat.
 * @returns the dialog or null.
 */
export function WorkspaceAppearanceOverlay({ settle, save, t }: Props): ReactNode {
  const request = useSyncExternalStore(subscribeWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest)
  if (request === null) return null
  return (
    <WorkspaceAppearanceEditor
      request={request}
      title={request.title ?? ''}
      color={request.color}
      icon={request.icon}
      settle={settle}
      save={(patch) => save(request.workspaceId, patch)}
      t={t}
    />
  )
}
