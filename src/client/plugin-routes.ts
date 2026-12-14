/**
 * Client helpers for this plugin's own Host routes (`/plugins/dsh-workspace-switcher/*`).
 * These replace the newer `workspaces.setWorkspaceColor/Icon`, `setSessionAppearance`
 * and issue endpoints that only exist in a locally modified ui-workspace; the routes
 * are owned by this plugin's Host half so a stock DSH needs no changes.
 */

/** Route prefix owned by the Host half; keep in sync with `src/index.js`. */
export const ROUTE_PREFIX = '/plugins/dsh-workspace-switcher'

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${ROUTE_PREFIX}${path}`, {
    credentials: 'same-origin',
    headers: { accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`GET ${path} -> ${response.status}`)
  return await response.json() as T
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${ROUTE_PREFIX}${path}`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`POST ${path} -> ${response.status}`)
  return await response.json() as T
}

/** One decorated entity's colour/icon overrides. */
export interface Decoration {
  color?: string | null
  icon?: string | null
  issue?: number | null
}

/** Full decorations document served by the Host half. */
export interface DecorationsDocument {
  workspaces: Record<string, Decoration>
  sessions: Record<string, Decoration>
}

/**
 * Fetch the current decorations document.
 * @returns workspace and session decoration maps.
 */
export async function fetchDecorations(): Promise<DecorationsDocument> {
  const doc = await getJson<Partial<DecorationsDocument>>('/decorations')
  return { workspaces: doc.workspaces ?? {}, sessions: doc.sessions ?? {} }
}

/**
 * Persist one workspace's colour/icon decoration.
 * @param workspaceId - target workspace id.
 * @param patch - colour and/or icon overrides.
 */
export async function putWorkspaceDecoration(workspaceId: string, patch: Decoration): Promise<void> {
  await postJson('/workspaces', { workspaceId, ...patch })
}

/**
 * Persist one session's colour/icon decoration.
 * @param sessionId - target session id.
 * @param patch - colour and/or icon overrides.
 */
export async function putSessionDecoration(sessionId: string, patch: Decoration): Promise<void> {
  await postJson('/sessions', { sessionId, ...patch })
}

/** One GitHub issue or pull-request row as the switcher UI expects it. */
export interface IssueView {
  number: number
  title: string
  url: string
  labels: string[]
  labelColors: Record<string, string>
  assignees: string[]
  updatedAt: string
  /** Which row this is; both share one number sequence. */
  kind?: 'issue' | 'pr'
}

/**
 * List a workspace's open GitHub issues and pull requests through the plugin Host route.
 * @param workspaceId - workspace id.
 * @returns status, the resolved repo, and issue/PR rows.
 */
export async function fetchIssues(workspaceId: string): Promise<{ status: string; repo?: string | null; issues?: IssueView[]; message?: string }> {
  return await getJson(`/issues?workspaceId=${encodeURIComponent(workspaceId)}`)
}

/**
 * Read one issue's detail through the plugin Host route.
 * @param workspaceId - workspace id.
 * @param number - issue number.
 */
export async function fetchIssue(workspaceId: string, number: number): Promise<{ status: string; issue?: IssueView & { body?: string; author?: string; state?: string; createdAt?: string }; message?: string }> {
  return await getJson(`/issue?workspaceId=${encodeURIComponent(workspaceId)}&number=${number}`)
}

/**
 * Persist one session's bound GitHub issue number (or clear it).
 * @param sessionId - target session id.
 * @param issue - issue number, or null to clear.
 */
export async function putSessionIssue(sessionId: string, issue: number | null): Promise<void> {
  await postJson('/sessions', { sessionId, issue })
}
