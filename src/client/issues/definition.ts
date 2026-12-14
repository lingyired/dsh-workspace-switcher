/**
 * The Workspace Issues tab type: what the right panel's Issues page IS. The
 * type opens for one Workspace and lists that Workspace's open GitHub issues.
 */
import type { SidebarRightTabDefinition } from '@deepseek-ai/dsh-client-ui-sidebar-right/client'
import type { TranslateNS } from '@deepseek-ai/dsh-client-locale/client'
import type { WorkspaceId } from '@deepseek-ai/dsh-api-workspace-controller/client'
import { GithubIcon } from './GithubIcon.tsx'

/** The tab kind this package owns. */
export const ISSUES_KIND = 'workspace-issues'

/**
 * Implementation identity and the key its body/title register under. Private to
 * this plugin (not the built-in `@deepseek-ai/dsh-client-ui-workspace#issues`)
 * so the two can never collide on the keyed body slot; the `extension` band
 * below lets this registration shadow the built-in type when both exist.
 */
export const ISSUES_ID = 'dsh-workspace-switcher#issues'

declare module '@deepseek-ai/dsh-client-ui-sidebar-right/client' {
  interface SidebarRightTabParamsMap {
    /** Issues page of one Workspace. */
    'workspace-issues': { readonly workspaceId: WorkspaceId; readonly issueNumber?: number }
  }
}

/**
 * Build the Issues type with locale-live copy.
 * @param t - workspace namespace translate, read fresh on every label call.
 * @returns the definition to register.
 */
export function issuesDefinition(t: TranslateNS<'workspace'>): SidebarRightTabDefinition {
  return {
    id: ISSUES_ID,
    kind: ISSUES_KIND,
    priority: 'extension',
    title: () => t('section.issues'),
    guide: [{
      id: 'workspace-issues',
      order: 40,
      icon: GithubIcon,
      title: () => t('section.issues'),
      description: () => t('issues.guide.description'),
    }],
  }
}
