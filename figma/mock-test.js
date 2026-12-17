// Minimal Figma API mock that enforces the rules most likely to break a real run.
const fs = require('fs'), vm = require('vm')
const loaded = new Set(); let ids = 0; const problems = []
const ENUM = {
  layoutMode: ['NONE', 'HORIZONTAL', 'VERTICAL'], primaryAxisAlignItems: ['MIN', 'MAX', 'CENTER', 'SPACE_BETWEEN'], counterAxisAlignItems: ['MIN', 'MAX', 'CENTER', 'BASELINE'],
  primaryAxisSizingMode: ['FIXED', 'AUTO'], counterAxisSizingMode: ['FIXED', 'AUTO'], textAutoResize: ['NONE', 'WIDTH_AND_HEIGHT', 'HEIGHT', 'TRUNCATE'], strokeAlign: ['INSIDE', 'OUTSIDE', 'CENTER'], textCase: ['ORIGINAL', 'UPPER', 'LOWER', 'TITLE'], layoutWrap: ['NO_WRAP', 'WRAP']
}
class Node {
  constructor(type) { this.type = type; this.id = 'n' + (++ids); this.children = []; this.parent = null; this.width = 100; this.height = 100; this._p = {}; if (type !== 'TEXT' && type !== 'RECTANGLE') this._p.layoutMode = 'NONE' }
  appendChild(c) { if (c.parent) c.parent.children.splice(c.parent.children.indexOf(c), 1); c.parent = this; this.children.push(c) }
  resize(w, h) { if (!(w > 0 && h > 0)) throw Error('resize must be > 0: ' + w + 'x' + h); this.width = w; this.height = h }
  findOne(fn) { for (const c of this.children) { if (fn(c)) return c; const r = c.findOne(fn); if (r) return r } return null }
  createInstance() { if (this.type !== 'COMPONENT') throw Error('not component'); const clone = n => { const x = new Node(n.type === 'COMPONENT' ? 'INSTANCE' : n.type); Object.assign(x._p, n._p); x.fontName = n.fontName; n.children.forEach(c => x.appendChild(clone(c))); return x }; return clone(this) }
  async setFillStyleIdAsync(id) { this._fillStyle = id }
}
const proxy = (type) => new Proxy(new Node(type), {
  set(t, k, v) {
    if (ENUM[k] && !ENUM[k].includes(v)) throw Error(`bad enum ${k}=${v}`)
    if (k === 'characters') { if (!t.fontName || !loaded.has(JSON.stringify(t.fontName))) throw Error('font not loaded: ' + JSON.stringify(t.fontName)) }
    if (k === 'fontName' && !loaded.has(JSON.stringify(v))) throw Error('font not loaded ' + JSON.stringify(v))
    if (k === 'layoutSizingHorizontal' || k === 'layoutSizingVertical') {
      const pAuto = t.parent && t.parent._p.layoutMode && t.parent._p.layoutMode !== 'NONE'
      if (v === 'FILL' && !pAuto) throw Error('FILL needs auto-layout parent')
      if (v === 'HUG' && t.type !== 'TEXT' && (!t._p.layoutMode || t._p.layoutMode === 'NONE')) throw Error('HUG needs auto-layout frame or text')
      t._p[k] = v; return true
    }
    if (k in ENUM || k === 'itemSpacing') { t._p[k] = v; return true }
    t[k] = v; return true
  },
  get(t, k) { if (k in t._p) return t._p[k]; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v }
})
const page = () => proxy('PAGE')
const figma = {
  createFrame: () => proxy('FRAME'), createComponent: () => proxy('COMPONENT'), createText: () => proxy('TEXT'), createRectangle: () => proxy('RECTANGLE'),
  createNodeFromSvg: (s) => { if (!s.startsWith('<svg')) throw Error('svg'); return proxy('FRAME') },
  createPage: page, setCurrentPageAsync: async () => { }, createPaintStyle: () => ({ id: 's' + (++ids) }), createTextStyle: () => ({ id: 't' + (++ids), set fontName(v) { if (!loaded.has(JSON.stringify(v))) throw Error('style font not loaded') } }),
  getLocalPaintStylesAsync: async () => [], getLocalTextStylesAsync: async () => [],
  listAvailableFontsAsync: async () => ['Inter|Regular','Inter|Medium','Inter|Semi Bold','Inter|Bold','Space Grotesk|Regular','Space Grotesk|Medium','Space Grotesk|SemiBold','Space Grotesk|Bold','JetBrains Mono|Regular','JetBrains Mono|Medium','JetBrains Mono|SemiBold','JetBrains Mono|Bold'].map(x => ({ fontName: { family: x.split('|')[0], style: x.split('|')[1] } })),
  loadFontAsync: async (f) => { const ok = ['Inter|Regular','Inter|Medium','Inter|Semi Bold','Inter|Bold','Space Grotesk|Regular','Space Grotesk|Medium','Space Grotesk|SemiBold','Space Grotesk|Bold','JetBrains Mono|Regular','JetBrains Mono|Medium','JetBrains Mono|SemiBold','JetBrains Mono|Bold'].includes(f.family + '|' + f.style); if (ok) loaded.add(JSON.stringify(f)); else throw Error('no font ' + f.family + ' ' + f.style) },
  viewport: { scrollAndZoomIntoView: () => { } }, closePlugin: (m) => console.log('closePlugin:', m)
}
const code = fs.readFileSync(process.argv[2], 'utf8')
vm.runInNewContext(code, { figma, console: { ...console, warn: (...a) => problems.push(a.join(' ')) } })
setTimeout(() => { if (problems.length) { console.log('WARNINGS', problems.length); console.log(problems.slice(0, 20).join('\n')); process.exitCode = 1 } else console.log('no sizing warnings') }, 300)
