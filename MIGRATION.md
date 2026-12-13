# 迁移说明：工作区切换器改为纯插件实现（官方 ui-workspace 不改）

## 目标
官方 DSH（packages/client/ui-workspace 保持原样）安装本插件后获得全部功能；禁用/卸载插件则回到官方原样。

## 结构
- 客户端（`src/client`）：覆盖 `sidebar.workspaces` UI（WorkSwitcher/Rows/IssuesPanel/外观编辑器），数据走插件自己的 Host 路由，不再调用 ui-workspace 新增的
  `setWorkspaceColor / setWorkspaceIcon / setSessionAppearance / listIssues / getIssue / setSessionIssue`。
- Host 半（`src/index.js` + `src/issues-routes.js`）：
  - 装饰存储：`dataDir/decorations.json`（workspace/session 的 color/icon、session 的 issue），原子写；单测已验持久化。
  - 路由（`/plugins/dsh-workspace-switcher/*`）：`GET /decorations`、`POST /workspaces`、`POST /sessions`、`GET /issues?workspaceId=`、`GET /issue?workspaceId=&number=`。
  - Issues 走 GitHub REST API（HTTPS）：仓库从工作区 git remote 解析，token 依次取插件配置
    `githubToken`、环境变量 `GH_TOKEN`/`GITHUB_TOKEN`、`gh auth token`；API 失败时回退 `gh` CLI。
- 依赖的官方服务仅是**官方基线本来就有**的：`workspaces`（rename/delete/insertBefore/pin/unpin/unarchive）、`uiWorkspace`（open/startSession/archive）、`sessions`（search）、`sidebarRight`。

## 已知未完成
- 「官方原样 + 只装插件」的桌面构建端到端验证：插件路由在 `dsh web` 调试实例会被 App 鉴权 fence 拦（401），必须在打包后的桌面 App 内验证（和 dsh-session-row-tint 一样）。
- 建议顺手做：会话-issue 绑定 chip 在 IssuesPanel 的展示再走查一次；https+token 版 issues 取数（去 gh 依赖）。

## 构建/验证
- 客户端构建：`node client/build.mjs`（本 worktree 需 `node_modules/@deepseek-ai` 与 `clsx` 符号链接，见已建）。
- 最终验证：从官方基线 `da0d984253`（release 0.2.3-alpha.4）构建桌面 App + 在 profile 安装本插件，实测：装插件=我们的界面/功能；禁用插件=官方原样。
