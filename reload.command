#!/usr/bin/env bash
# 重建侧栏插件并重启「DeepSeek Harness」正式版，用于让最新的 UI 改动生效。
# 双击运行（或在终端执行）。桌面版没有刷新窗口，纯 UI 改动也只能重启，这个脚本把它一步做完。
set -euo pipefail
APP="/Applications/DeepSeek Harness.app"
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
export PATH="$HOME/.nvm/versions/node/v24.22.3/bin:$PATH"

echo "==> 构建 client bundle ..."
node client/build.mjs

echo "==> 退出 DeepSeek Harness ..."
osascript -e 'quit app "DeepSeek Harness"' >/dev/null 2>&1 || true
for _ in $(seq 1 40); do
  pgrep -f "Contents/MacOS/DeepSeek Harness" >/dev/null 2>&1 || break
  sleep 0.25
done

echo "==> 重新打开 ..."
open -a "$APP"
echo "完成。窗口重新打开后即可看到最新效果。"
