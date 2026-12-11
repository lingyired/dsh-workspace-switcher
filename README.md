# dsh-workspace-switcher

DSH Web 侧栏插件：把侧栏从「目录树」换成**工作区切换器 + 会话工作台**。

- **工作区卡片网格**（2 列，单选）：选中即过滤下方内容，「全部」聚合所有工作区。
- **会话分区**：已置顶 / Needs you / Working / Today。
- **Issues 集成**：每个工作区可展开 GitHub issue 列表，按 label 过滤、显示仓库与 label 颜色；会话可关联 issue（标题前显示 `#编号`）。
- **外观编辑**：会话/工作区的颜色与图标（内置 409 个图标库 + 自定义上传）。

## 工作原理

- 实现为**独立 DSH 客户端插件**（out-of-tree），自带完整切换器 UI（React + CSS Modules）。
- 以 `priority: -1` 覆盖内置 `sidebar.workspaces` 单槽位（内置在 0，低者优先渲染），因此内置实现保留、可随时禁用本插件回退。
- 数据与行为全部复用 App 已发布的服务：`ctx.workspaces`（工作区/会话/issue/图标/颜色）、`ctx.uiWorkspace`（打开会话、归档、置顶）、`ctx.sessions`（搜索）、`ctx.sidebarRight`（Issues 面板）。
- 右侧 Issues 面板沿用内置实现（不重复注册 `sidebar.right.pane.tab`，避免 keyed 槽位冲突）。

## 构建

```sh
node client/build.mjs      # 产出 client/client.js 与 src/style.js
```

产物 `client/client.js` 是 `window.__ModuleLoader__.load({ id, factory })` 包裹的 CJS bundle，外部依赖仅 `react` / `react/jsx-runtime` / `@deepseek-ai/dsh-client-store` / `@deepseek-ai/dsh-client-ui-primitives/client`（与内置 ui-workspace 一致，其余全部内联）。

## 安装

在目标 profile（如 `~/.dsh/profiles/desktop`）的 `package.json` 中加入依赖并在 `dsh.profile.bundles` 里列名，然后让该包在 profile 的 `node_modules` 可解析（本地开发用 symlink 即可）：

```jsonc
{
  "dependencies": { "dsh-workspace-switcher": "file:/path/to/dsh-workspace-switcher" },
  "dsh": { "profile": { "bundles": ["...", "dsh-workspace-switcher"] } }
}
```

重启 App 后生效。插件自带 `cordis.patch.yml`（`dsh.bundle.patch`），Loader 会挂载它的 Host 行；`dsh.client.platform: web` 让 web 端加载 `./client` bundle。

## 已知限制

- **会话行的行内小按钮**（pin/archive 快捷按钮、hover 卡片）不渲染：这些子槽位由内置 `ui-workspace` 声明，插件不能重复声明（会 `already declared`），因此在插件注册的 occupant 上做了安全降级。切换器主体功能不受影响。
- 与内置实现是两份 UI 代码：DSH 升级若改动 `ui-workspace` 的公开契约（`WorkspaceBrowserProps`、`ctx.workspaces` 方法），本插件需同步跟进。
