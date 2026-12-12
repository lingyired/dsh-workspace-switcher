# 构建 + 测试交接（在你们构建机上做）

目标：基于**官方基线** `da0d984253`（release 0.2.3-alpha.4）构建桌面 App，并装入插件
`dsh-workspace-switcher`（分支 `plugin-native`），验证「官方 ui-workspace 保持原样 + 插件提供全部功能；禁用插件回官方」。

插件仓库：https://github.com/lingyired/dsh-workspace-switcher （当前 private）
- 用分支 `plugin-native`（纯插件迁移版）。建议用**具体 commit SHA** pin，保证可复现。

## 1. 检出基线
```
git checkout da0d984253
```

## 2. 把插件接进构建（只改构建清单，不改 ui-workspace 源码）
- `packages/bundle/web-app/package.json` 的 dependencies 增加：
  ```json
  "dsh-workspace-switcher": "github:lingyired/dsh-workspace-switcher#<PLUGIN_COMMIT_SHA>"
  ```
- `packages/bundle/web-app/cordis.patch.yml` 增加一行（放在其它 `- id:` 行附近）：
  ```yaml
  - id: dsh-workspace-switcher
    name: dsh-workspace-switcher
  ```
- 私有仓库鉴权：CI/构建机需能拉私有仓库——配 `GH_TOKEN`/PAT（带 repo 读权限）或用 `git config` 凭据；或先把插件仓库转 public。

## 3. 安装 + 构建 + 打包
```
pnpm install                 # package.json 变了，需更新 lock，别用 --frozen-lockfile
pnpm run build:official
pnpm run package:desktop:mac:arm64:unsigned   # 本机测试用未签名；正式用对应签名/公证变体
```
（本机验证时遇到过：打包需要 `apps/desktop/.env.macos`，可 `cp .env.macos.example .env.macos` 并填 `DSH_DESKTOP_MANDATORY_UPDATE_*`/`DOWNLOAD_TEST_ORIGIN`；Electron 下载可设 `ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/`。）

## 4. 验收清单
1. 侧栏 = 我们的工作区切换器（卡片网格 + Pinned/分区），数据是真实工作区/会话；
2. 卡片 `+` 新建会话；新建会话页工作区选择器在；
3. 工作区右键 →「图标与颜色」能开、能改色/选图标文件并持久化；内置「更改图标/颜色」不重复出现；
4. 会话右键：置顶/取消、重命名、归档、分叉、图标与颜色；
5. 右侧 Issues 面板能开、能按标签过滤、能绑定 issue；
6. 设置里「工作区切换器」分组在；
7. **插件管理器里禁用插件 → 刷新/重开 → 回到官方原样 UI**；启用插件 → 恢复我们的 UI。

## 备选：不改构建、装到 profile
若想保持官方构建零改动：先用基线构建官方 App，然后在它的 DSH_HOME profile 里
`dsh plugin --profile <p> add github:lingyired/dsh-workspace-switcher#<SHA>`（或把 file: 路径指到本地插件）。
