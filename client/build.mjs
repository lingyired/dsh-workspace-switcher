// client/build.mjs — 把 src/client/index.tsx 打包为插件 client bundle
// 1. 先运行 scripts/build-css.mjs 生成 src/style.js（CSS Modules → hash classMap + injectStyles）
// 2. esbuild bundle（cjs / browser / chrome100）
// 3. 用 esbuild 插件把 `import css from './X.module.css'` 重写为
//    `import { X as cls } from '<相对路径>/style.js'; export default cls`
// 4. 用 window.__ModuleLoader__.load({ id, factory }) 包装输出
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, basename, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

// esbuild 不在本包 node_modules（禁用 pnpm install），回退到 DSH checkout 的 .pnpm
let esbuildMain
for (const candidate of [
  new URL('./node_modules/esbuild/lib/main.js', import.meta.url).pathname,
  '/Users/lingsmbp/Documents/github/deepseek-harness/node_modules/.pnpm/esbuild@0.28.1/node_modules/esbuild/lib/main.js',
]) {
  try {
    await import(candidate)
    esbuildMain = candidate
    break
  } catch {
    // try next
  }
}
if (!esbuildMain) throw new Error('esbuild not found; run pnpm install or point to an existing esbuild')
const { build } = await import(esbuildMain)

const here = dirname(fileURLToPath(import.meta.url))
const packageRoot = resolve(here, '..')
const clientSrc = join(packageRoot, 'src', 'client')
const stylePath = join(packageRoot, 'src', 'style.js')
const outputPath = join(packageRoot, 'client', 'client.js')
const loaderId = process.env.DSH_WORKSPACE_SWITCHER_CLIENT_ID ?? 'dsh-workspace-switcher'

// 1) 生成 style.js（幂等，重复运行无害）
console.log('generating src/style.js via scripts/build-css.mjs ...')
await import(join(packageRoot, 'scripts', 'build-css.mjs'))

// style.js 的 named exports（如 WorkSwitcher、Rows、IssuesPanel、AppearanceGlyph、SessionAppearanceEditor）
const styleSrc = await readFile(stylePath, 'utf8')
const namedExports = new Set([...styleSrc.matchAll(/export const (\w+) /g)].map((m) => m[1]))

// 2) CSS Modules → style.js named export 的 esbuild 插件
const cssModulePlugin = {
  name: 'css-modules-to-style-js',
  setup(pluginBuild) {
    pluginBuild.onResolve({ filter: /\.module\.css$/ }, (args) => ({
      path: args.path,
      namespace: 'ws-css-module',
      pluginData: { importerDir: resolve(dirname(args.importer)) },
    }))
    pluginBuild.onLoad({ filter: /.*/, namespace: 'ws-css-module' }, (args) => {
      const cssPath = resolve(args.pluginData.importerDir, args.path)
      const plain = basename(cssPath, '.module.css')
      if (!namedExports.has(plain)) {
        throw new Error(
          `css module ${cssPath} has no matching named export ${plain} in ${stylePath}; ` +
            'run scripts/build-css.mjs to regenerate',
        )
      }
      const rel = relative(args.pluginData.importerDir, stylePath).split(sep).join('/')
      return {
        contents: `import { ${plain} as cls } from ${JSON.stringify(rel.endsWith('.js') ? rel : rel + '.js')}\nexport default cls\n`,
        loader: 'js',
        resolveDir: args.pluginData.importerDir,
      }
    })
  },
}

// 3) external：react / react/jsx-runtime / clsx / 全部 @deepseek-ai 包
const external = [
  'react',
  'react/jsx-runtime',
  // Bump with the exact set the built-in ui-workspace bundle externalises:
  // everything else must be inlined, because the web module table only holds
  // these five (+ the package's own client row).
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-store',
  '@deepseek-ai/dsh-client-ui-primitives/client',
]

const result = await build({
  entryPoints: [join(clientSrc, 'index.tsx')],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome100'],
  jsx: 'automatic',
  external,
  plugins: [cssModulePlugin],
  write: false,
  minify: process.env.NODE_ENV === 'production',
  legalComments: 'none',
  logLevel: 'info',
})

const bundled = result.outputFiles?.[0]?.text
if (!bundled) throw new Error('esbuild did not produce a client bundle')

const wrapped = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(loaderId)},
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    var React = require("react");
${bundled}
    return module.exports;
  }
});
`

await mkdir(dirname(outputPath), { recursive: true })
await writeFile(outputPath, wrapped, 'utf8')
console.log(`Wrote ${outputPath} (${(wrapped.length / 1024).toFixed(1)} KiB)`)