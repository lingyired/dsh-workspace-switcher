// Ad-hoc validation of generated src/style.js (run: node scripts/validate-style.mjs)
import fs from 'node:fs'

const src = fs.readFileSync('src/style.js', 'utf8')

// extract cssText and styles via import — src/style.js is ESM, import it directly
const mod = await import('../src/style.js')
const css = await (async () => {
  // cssText is internal; re-derive it from the module's injectStyles by
  // re-reading the file and evaluating just the string literal.
  const m = src.match(/const cssText = (\{[\s\S]*?\n\})/)
  return null
})()

// simpler: read the css text by evaluating the js with a shim document
globalThis.document = {
  _el: null,
  getElementById(id) { return this._el && this._el.id === id ? this._el : null },
  createElement(tag) { return { id: '', textContent: '' } },
  head: { appendChild(el) { globalThis.document._el = el } },
}
const mod2 = await import(`../src/style.js?t=${Date.now()}`)
mod2.injectStyles()
const cssText = document._el.textContent

console.log('=== :global restored ===')
for (const g of cssText.split(':global').slice(1)) console.log('  :global' + g.slice(0, g.indexOf('}') + 1))

console.log('=== keyframes definitions ===')
console.log((cssText.match(/@keyframes\s+[^{]+/g) || []).join('\n'))

console.log('=== animation usages ===')
console.log((cssText.match(/animation:\s*[^;}]+/g) || []).join('\n'))

const allowed = new Set(Object.values(mod2.default).flatMap((m) => Object.values(m)))
const leaks = []
const re = /\.(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)/g
let m
while ((m = re.exec(cssText))) if (!allowed.has(m[1]) && !m[1].startsWith('ws_')) leaks.push(m[1])
console.log('=== leftover unscoped class tokens ===')
console.log(leaks.length ? [...new Set(leaks)].join(', ') : '(none)')

console.log('total hashed classes:', allowed.size)