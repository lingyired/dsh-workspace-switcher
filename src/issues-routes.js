/**
 * GitHub issue access for the workspace switcher, owned by this plugin's Host
 * half so a stock DSH needs no changes. Lists/reads a Workspace repo's open
 * issues by shelling out to `gh` (falls back to nothing when unavailable).
 * Registered under `/plugins/dsh-workspace-switcher/{issues,issue}`.
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const PREFIX = '/plugins/dsh-workspace-switcher'
const COMMAND_TIMEOUT_MS = 15_000
const MAX_OUTPUT_BYTES = 2 * 1024 * 1024

/**
 * Parse `owner/name` out of a GitHub remote URL.
 * @param remote - a git remote URL.
 * @returns `owner/name`, or null for non-GitHub origins.
 */
export function repoFromRemote(remote) {
  const match = /github\.com[:/]+([^/\s]+)\/([^/\s]+?)(?:\.git)?\s*$/u.exec(String(remote ?? '').trim())
  return match === null ? null : `${match[1]}/${match[2]}`
}

function toView(issue) {
  return {
    number: issue.number,
    title: issue.title,
    url: issue.url,
    labels: (issue.labels ?? []).map(label => label.name),
    labelColors: Object.fromEntries((issue.labels ?? []).flatMap(label =>
      typeof label.color === 'string' && /^[0-9a-f]{6}$/iu.test(label.color)
        ? [[label.name, `#${label.color.toLowerCase()}`]]
        : [])),
    assignees: (issue.assignees ?? []).map(assignee => assignee.login),
    updatedAt: issue.updatedAt,
  }
}

/**
 * List a repo directory's open GitHub issues via `gh`.
 * @param dir - a filesystem path inside a GitHub checkout.
 * @param limit - max rows.
 * @returns issue views.
 */
export async function listIssuesForPath(dir, limit = 50) {
  const { stdout } = await run('gh', [
    'issue', 'list',
    '--json', 'number,title,url,labels,assignees,updatedAt',
    '--limit', String(limit), '--state', 'open',
  ], { cwd: dir, timeout: COMMAND_TIMEOUT_MS, maxBuffer: MAX_OUTPUT_BYTES })
  const rows = JSON.parse(stdout)
  return Array.isArray(rows) ? rows.map(toView) : []
}

/**
 * Read one GitHub issue's detail via `gh`.
 * @param dir - a filesystem path inside a GitHub checkout.
 * @param number - issue number.
 * @returns the issue view plus body/author/state/createdAt.
 */
export async function getIssueForPath(dir, number) {
  const { stdout } = await run('gh', [
    'issue', 'view', String(number),
    '--json', 'number,title,url,labels,assignees,updatedAt,body,author,state,createdAt',
  ], { cwd: dir, timeout: COMMAND_TIMEOUT_MS, maxBuffer: MAX_OUTPUT_BYTES })
  const row = JSON.parse(stdout)
  return {
    ...toView(row),
    body: row.body ?? '',
    author: row.author?.login ?? '',
    state: row.state ?? 'OPEN',
    createdAt: row.createdAt,
  }
}

function sendJson(res, code, payload) {
  try {
    res.statusCode = code
    res.setHeader('content-type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(payload))
  } catch { /* response already gone */ }
}

/**
 * Register the issue routes against the Host web server and workspace registry.
 * @param ctx - Host context.
 */
export function registerIssueRoutes(ctx) {
  try {
    if (ctx === undefined || ctx === null || typeof ctx.inject !== 'function') return
    ctx.inject(['webServer', 'connection', 'workspaceRegistry'], (hostCtx) => {
      try {
        const webServer = hostCtx?.webServer
        const connection = hostCtx?.connection
        const registry = hostCtx?.workspaceRegistry
        if (webServer === undefined || webServer === null || typeof webServer.register !== 'function') return
        const route = (path, handler) => {
          const register = () => webServer.register({
            kind: 'exact',
            path: `${PREFIX}${path}`,
            handler: async (req, res) => {
              const rejection = connection?.requestRejection?.(req)
              if (rejection !== undefined) { sendJson(res, rejection, { error: rejection === 401 ? 'unauthorized' : 'forbidden' }); return }
              try { await handler(req, res) } catch (error) { sendJson(res, error?.status ?? 500, { error: error?.status ? error.message : 'internal error' }) }
            },
          })
          return typeof ctx.effect === 'function' ? ctx.effect(register, `dsh-workspace-switcher: issue route ${path}`) : register()
        }
        const pathOf = (workspaceId) => {
          try {
            const entity = registry?.get?.(workspaceId) ?? registry?.resolve?.(workspaceId)
            return typeof entity?.path === 'string' ? entity.path : undefined
          } catch { return undefined }
        }
        route('/issues', async (req, res) => {
          const url = new URL(req.url ?? '/', 'http://local')
          const workspaceId = url.searchParams.get('workspaceId') ?? ''
          const dir = pathOf(workspaceId)
          if (dir === undefined) { sendJson(res, 404, { status: 'error', message: 'unknown workspace' }); return }
          try {
            const issues = await listIssuesForPath(dir)
            sendJson(res, 200, { status: 'ok', issues })
          } catch (error) {
            sendJson(res, 200, { status: 'error', message: String(error?.message ?? error) })
          }
        })
        route('/issue', async (req, res) => {
          const url = new URL(req.url ?? '/', 'http://local')
          const workspaceId = url.searchParams.get('workspaceId') ?? ''
          const number = Number(url.searchParams.get('number') ?? '0')
          const dir = pathOf(workspaceId)
          if (dir === undefined || !Number.isFinite(number) || number <= 0) { sendJson(res, 400, { status: 'error', message: 'bad request' }); return }
          try { sendJson(res, 200, { status: 'ok', issue: await getIssueForPath(dir, number) }) }
          catch (error) { sendJson(res, 200, { status: 'error', message: String(error?.message ?? error) }) }
        })
      } catch { /* registration failure must not break boot */ }
    })
  } catch { /* no durable store */ }
}
