/**
 * The Workspace Issues tab type: what the right panel's Issues page IS. The
 * type opens for one Workspace and lists that Workspace's open GitHub issues.
 */
import type { SidebarRightTabDefinition } from '@deepseek-ai/dsh-client-ui-sidebar-right/client'
import type { TranslateNS } from '@deepseek-ai/dsh-client-locale/client'
import type { WorkspaceId } from '@deepseek-ai/dsh-api-workspace-controller/client'

/** The tab kind this package owns. */
export const ISSUES_KIND = 'workspace-issues'

/** Implementation identity and the key its body/title register under. */
export const ISSUES_ID = '@deepseek-ai/dsh-client-ui-workspace#issues'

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
    priority: 'builtin',
    title: () => t('section.issues'),
    guide: [{
      id: 'workspace-issues',
      order: 40,
      title: () => t('section.issues'),
      description: () => t('issues.guide.description'),
    }],
  }
}
