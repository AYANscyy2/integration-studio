// Flags 'fill' children inside parents that hug on that axis (Figma would silently resize them).
const D = require('./spec.js'); const comps = Object.fromEntries(D.components.map(c => [c.name, c.node])); let bad = []
function mode(n, axis) { const v = axis === 'w' ? n.w : n.h; return typeof v === 'number' ? 'fixed' : v === 'fill' ? 'fill' : 'hug' }
function walk(n, path, resolved) { // resolved: {w:bool,h:bool} whether this node has definite size
  if (!n) return
  if (n.t === 'I') { if (n.w === 'fill' && !resolved.w) bad.push(path + ' > ' + n.comp); return }
  for (const k of n.kids || []) {
    if (!k) continue
    const name = path + ' > ' + (k.name || k.text || k.comp || k.t)
    for (const ax of ['w', 'h']) if ((k[ax] === 'fill') && !resolved[ax]) bad.push(name + ' [' + ax + ']')
    const r = { w: mode(k, 'w') === 'fixed' || (mode(k, 'w') === 'fill' && resolved.w), h: mode(k, 'h') === 'fixed' || (mode(k, 'h') === 'fill' && resolved.h) }
    walk(k, name, r)
  }
}
const all = [D.cover, ...D.screens.map(s => s.node), ...D.screens.map(s => D.sticky(s)), ...D.components.map(c => c.node)]
for (const f of all) walk(f, f.name, { w: mode(f, 'w') === 'fixed', h: mode(f, 'h') === 'fixed' })
console.log(bad.length ? 'HUG-PARENT FILL ISSUES:\n' + [...new Set(bad)].join('\n') : 'lint clean')
