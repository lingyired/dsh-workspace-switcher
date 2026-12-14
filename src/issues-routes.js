/**
 * GitHub issue access for the workspace switcher, owned by this plugin's Host
 * half so a stock DSH needs no changes. Lists/reads a Workspace repo's open
 * issues over the GitHub REST API (HTTPS + token when one is available), and
 * falls back to the `gh` CLI when the API cannot be reached.
 * Registered under `/plugins/dsh-workspace-switcher/{issues,issue}`.
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const run = promisify(execFile)
const PREFIX = '/plugins/dsh-workspace-switcher'
const COMMAND_TIMEOUT_MS = 15_000
const MAX_OUTPUT_BYTES = 2 * 1024 * 1024
const API = 'https://api.github.com'
const USER_AGENT = 'dsh-workspace-switcher'

/**
 * Parse `owner/name` out of a GitHub remote URL.
 * @param remote - a git remote URL.
 * @returns `owner/name`, or null for non-GitHub origins.
 */
export function repoFromRemote(remote) {
  const match = /github\.com[:/]+([^/\s]+)\/([^/\s]+?)(?:\.git)?\s*$/u.exec(String(remote ?? '').trim())
  return match === null ? null : `${match[1]}/${match[2]}`
}

/** `gh auth token` result cache: undefined = not asked yet, null = unavailable. */
let ghTokenCache

/**
 * Resolve a GitHub token: an explicit config value first, then the usual
 * environment variables, then the token `gh` already stores.
 * @param configToken - token from the plugin config, if any.
 * @returns a token, or null when none is available (anonymous API access).
 */
async function resolveToken(configToken) {
  if (typeof configToken === 'string' && configToken.trim() !== '') return configToken.trim()
  const env = String(process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN ?? '').trim()
  if (env !== '') return env
  if (ghTokenCache !== undefined) return ghTokenCache
  try {
    const { stdout } = await run('gh', ['auth', 'token'], { timeout: COMMAND_TIMEOUT_MS })
    ghTokenCache = stdout.trim() === '' ? null : stdout.trim()
  } catch {
    ghTokenCache = null
  }
  return ghTokenCache
}

/**
 * Find the GitHub `owner/name` of the checkout containing a directory, from
 * its `origin` remote (or the first remote when there is no origin).
 * @param dir - a filesystem path inside a checkout.
 * @returns `owner/name`, or null when the directory is not a GitHub checkout.
 */
async function repoForPath(dir) {
  const git = async (args) => (await run('git', ['-C', dir, ...args], { timeout: COMMAND_TIMEOUT_MS, maxBuffer: MAX_OUTPUT_BYTES })).stdout.trim()
  try {
    const repo = repoFromRemote(await git(['remote', 'get-url', 'origin']))
    if (repo !== null) return repo
  } catch { /* no origin remote */ }
  try {
    const first = (await git(['remote'])).split('\n').map(line => line.trim()).filter(Boolean)[0]
    if (first !== undefined) return repoFromRemote(await git(['remote', 'get-url', first]))
  } catch { /* not a git checkout */ }
  return null
}

/**
 * Normalize a `gh --json` row or a REST issue object into the view the UI uses.
 * GitHub numbers issues and pull requests in one sequence, so a row carries
 * `kind` to tell the two apart in the shared list.
 * @param issue - GitHub issue or pull request payload.
 * @param kind - explicit kind for `gh pr` rows (the payload carries no marker there).
 * @returns the issue view.
 */
function toView(issue, kind) {
  const labels = issue.labels ?? []
  const assignees = issue.assignees ?? []
  return {
    number: issue.number,
    title: issue.title,
    // REST rows carry both the API endpoint as `url` and the web page as
    // `html_url`; the panel's "open on GitHub" must land on the web page.
    url: issue.html_url ?? issue.url,
    labels: labels.map(label => (typeof label === 'string' ? label : label.name)),
    labelColors: Object.fromEntries(labels.flatMap(label =>
      typeof label === 'object' && typeof label.color === 'string' && /^[0-9a-f]{6}$/iu.test(label.color)
        ? [[label.name, `#${label.color.toLowerCase()}`]]
        : [])),
    assignees: assignees.map(assignee => (typeof assignee === 'string' ? assignee : assignee.login)),
    updatedAt: issue.updatedAt ?? issue.updated_at,
    kind: kind ?? (issue.pull_request === undefined ? 'issue' : 'pr'),
  }
}

/**
 * GET one GitHub REST API path for a repo.
 * @param repo - `owner/name`.
 * @param path - API path below the repo, query string included.
 * @param token - GitHub token, or null for anonymous access.
 * @returns the decoded JSON payload.
 */
async function apiGet(repo, path, token) {
  const headers = {
    accept: 'application/vnd.github+json',
    'user-agent': USER_AGENT,
    'x-github-api-version': '2022-11-28',
  }
  if (token !== null) headers.authorization = `Bearer ${token}`
  const response = await fetch(`${API}/repos/${repo}${path}`, { headers, signal: AbortSignal.timeout(COMMAND_TIMEOUT_MS) })
  if (!response.ok) throw new Error(`GitHub API responded ${response.status}`)
  return await response.json()
}

/**
 * List open issues and pull requests via the `gh` CLI. `gh issue list` omits
 * pull requests, so both commands run and their rows merge by last update.
 * A failing pull-request lookup must not hide the issues.
 */
async function listIssuesViaGh(dir, limit) {
  const fields = 'number,title,url,labels,assignees,updatedAt'
  const options = { cwd: dir, timeout: COMMAND_TIMEOUT_MS, maxBuffer: MAX_OUTPUT_BYTES }
  const [issueRun, prRun] = await Promise.all([
    run('gh', ['issue', 'list', '--json', fields, '--limit', String(limit), '--state', 'open'], options),
    run('gh', ['pr', 'list', '--json', fields, '--limit', String(limit), '--state', 'open'], options)
      .catch(() => ({ stdout: '[]' })),
  ])
  const issues = JSON.parse(issueRun.stdout)
  const pullRequests = JSON.parse(prRun.stdout)
  const rows = [
    ...(Array.isArray(issues) ? issues.map(row => toView(row, 'issue')) : []),
    ...(Array.isArray(pullRequests) ? pullRequests.map(row => toView(row, 'pr')) : []),
  ]
  return rows
    .sort((a, b) => (Date.parse(b.updatedAt ?? '') || 0) - (Date.parse(a.updatedAt ?? '') || 0))
    .slice(0, limit)
}

/** Read one issue via the `gh` CLI. */
async function getIssueViaGh(dir, number) {
  const { stdout } = await run('gh', [
    'issue', 'view', String(number),
    '--json', 'number,title,url,labels,assignees,updatedAt,body,author,state,createdAt',
  ], { cwd: dir, timeout: COMMAND_TIMEOUT_MS, maxBuffer: MAX_OUTPUT_BYTES })
  return JSON.parse(stdout)
}

/**
 * List open issues and pull requests over the REST API. The issues endpoint
 * returns both (pull requests carry a `pull_request` marker), already sorted
 * by last update, so rows are collected until `limit` is reached.
 * @param repo - `owner/name`.
 * @param limit - max rows.
 * @param token - GitHub token, or null.
 * @returns issue and pull-request views.
 */
async function listIssuesViaApi(repo, limit, token) {
  const perPage = Math.min(100, Math.max(limit, 30))
  const out = []
  for (let page = 1; out.length < limit && page <= 5; page += 1) {
    const rows = await apiGet(repo, `/issues?state=open&sort=updated&direction=desc&per_page=${perPage}&page=${page}`, token)
    if (!Array.isArray(rows) || rows.length === 0) break
    for (const row of rows) {
      out.push(toView(row))
      if (out.length >= limit) break
    }
    if (rows.length < perPage) break
  }
  return out
}

/** Detail fields shared by both sources. */
function detailOf(row) {
  return {
    ...toView(row),
    body: row.body ?? '',
    author: row.author?.login ?? row.user?.login ?? '',
    state: row.state ?? 'OPEN',
    createdAt: row.createdAt ?? row.created_at,
  }
}

/**
 * List a repo directory's open GitHub issues and pull requests: REST API when
 * the checkout is on github.com, `gh` as the fallback (and for other GitHub hosts).
 * @param dir - a filesystem path inside a GitHub checkout.
 * @param limit - max rows.
 * @param options - `{ token }` to override the resolved GitHub token.
 * @returns the resolved `owner/name` (or null) plus issue and pull-request views.
 */
export async function listIssuesForPath(dir, limit = 50, options = {}) {
  const repo = await repoForPath(dir)
  if (repo !== null) {
    try {
      return { repo, issues: await listIssuesViaApi(repo, limit, await resolveToken(options.token)) }
    } catch (error) {
      try {
        return { repo, issues: await listIssuesViaGh(dir, limit) }
      } catch {
        throw error
      }
    }
  }
  return { repo: null, issues: await listIssuesViaGh(dir, limit) }
}

/**
 * Read one GitHub issue's detail: REST API first, `gh` as the fallback.
 * @param dir - a filesystem path inside a GitHub checkout.
 * @param number - issue number.
 * @param options - `{ token }` to override the resolved GitHub token.
 * @returns the issue view plus body/author/state/createdAt.
 */
export async function getIssueForPath(dir, number, options = {}) {
  const repo = await repoForPath(dir)
  if (repo !== null) {
    try {
      return detailOf(await apiGet(repo, `/issues/${number}`, await resolveToken(options.token)))
    } catch (error) {
      try {
        return detailOf(await getIssueViaGh(dir, number))
      } catch {
        throw error
      }
    }
  }
  return detailOf(await getIssueViaGh(dir, number))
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
 * @param config - plugin config (may carry `githubToken`).
 */
export function registerIssueRoutes(ctx, config) {
  try {
    const token = config !== null && typeof config === 'object' && typeof config.githubToken === 'string' ? config.githubToken : undefined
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
            const { repo, issues } = await listIssuesForPath(dir, 50, { token })
            sendJson(res, 200, { status: 'ok', repo, issues })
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
          try { sendJson(res, 200, { status: 'ok', issue: await getIssueForPath(dir, number, { token }) }) }
          catch (error) { sendJson(res, 200, { status: 'error', message: String(error?.message ?? error) }) }
        })
      } catch { /* registration failure must not break boot */ }
    })
  } catch { /* no durable store */ }
}
