// Renders spec.js to a static preview.html (used for visual QA, PNG previews, and as an html.to.design import source).
const D = require('./spec.js')
const fs = require('fs')
const comps = Object.fromEntries(D.components.map(c => [c.name, c.node]))
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const pad = p => p == null ? null : typeof p === 'number' ? [p, p, p, p] : p.length === 2 ? [p[0], p[1], p[0], p[1]] : p
const shadows = { card: '0 12px 36px #2f22520c, 0 2px 6px #30235607', node: '0 4px 15px #4e36850a', btn: '0 3px 5px #4128ae24' }
const J = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between' }

function instance(n) {
  const base = JSON.parse(JSON.stringify(comps[n.comp]))
  if (n.text != null) { const stack = [base]; while (stack.length) { const x = stack.shift(); if (x.t === 'T') { x.text = n.text; break } stack.push(...(x.kids || [])) } }
  if (n.w) base.w = n.w
  base.name = n.comp
  return base
}

function sizing(n, pdir) {
  const s = []
  const axis = (val, prop, mainDir) => {
    if (typeof val === 'number') s.push(`${prop}:${val}px`, 'flex-shrink:0')
    else if (val === 'fill') {
      if (pdir === mainDir) s.push('flex:1 1 0', `min-${prop}:0`)
      else s.push('align-self:stretch')
    }
  }
  axis(n.w, 'width', 'H'); axis(n.h, 'height', 'V')
  return s
}

function render(n, pdir) {
  if (!n) return ''
  if (n.t === 'I') return render(instance(n), pdir)
  const st = sizing(n, pdir)
  if (n.t === 'T') {
    st.push(`font-size:${n.size}px`, `font-weight:${n.weight}`, `color:${n.color}`, `line-height:${n.lh ? n.lh + 'px' : '1.21'}`)
    if (n.ls) st.push(`letter-spacing:${n.ls}px`)
    if (n.upper) st.push('text-transform:uppercase')
    if (n.mono) st.push("font-family:'JetBrains Mono',ui-monospace,monospace", 'white-space:pre-wrap')
    else if (n.head) st.push("font-family:'Space Grotesk',Inter,sans-serif")
    if (n.w == null) st.push('white-space:nowrap')
    return `<div class=t data-name="${esc(n.name || n.text.slice(0, 40))}" style="${st.join(';')}">${esc(n.text)}</div>`
  }
  if (n.t === 'R') {
    st.push(`background:${n.fill || 'transparent'}`)
    if (n.radius) st.push(`border-radius:${n.radius}px`)
    return `<div data-name="Rect" style="${st.join(';')}"></div>`
  }
  if (n.t === 'V') {
    const a = n.filled ? `fill="${n.color}" stroke="none"` : `fill="none" stroke="${n.color}" stroke-width="${n.stroke}" stroke-linecap="round" stroke-linejoin="round"`
    return `<svg style="flex-shrink:0" width="${n.size}" height="${n.size}" viewBox="0 0 24 24" ${a}><path d="${n.d}"/></svg>`
  }
  // frame
  st.push('display:flex', `flex-direction:${n.dir === 'H' ? 'row' : 'column'}`, `align-items:${n.align === 'center' ? 'center' : n.align === 'end' ? 'flex-end' : 'flex-start'}`)
  if (n.justify) st.push(`justify-content:${J[n.justify]}`)
  if (n.gap) st.push(`gap:${n.gap}px`)
  const p = pad(n.pad); if (p) st.push(`padding:${p.map(x => x + 'px').join(' ')}`)
  if (n.fill) st.push(`background:${n.fill}`)
  if (n.radius) st.push(`border-radius:${n.radius}px`)
  const sh = []
  if (n.stroke) sh.push(`inset 0 0 0 ${n.strokeW || 1}px ${n.stroke}`)
  if (n.shadow) sh.push(shadows[n.shadow])
  if (sh.length) st.push(`box-shadow:${sh.join(',')}`)
  if (n.clip) st.push('overflow:hidden')
  st.push('box-sizing:border-box')
  const kids = (n.kids || []).map(k => render(k, n.dir === 'H' ? 'H' : 'V')).join('')
  return `<div data-name="${esc(n.name || 'Frame')}" style="${st.join(';')}">${kids}</div>`
}

const frames = [['00', D.cover, null], ...D.screens.map(s => [s.key, s.node, D.sticky(s)])]
const body = frames.map(([k, f, st]) => `<section id="f${k}" class=row><div class=frame>${render(f)}</div>${st ? `<div class=side>${render(st)}</div>` : ''}</section>`).join('\n')
const compSheet = `<section id=components class=row><div class="frame comps">${D.components.map(c => `<div class=comp><small>${c.name}</small>${render(c.node)}</div>`).join('')}</div></section>`
const html = `<!doctype html><html lang=en><meta charset=utf-8><title>Integration Studio · Design frames (concept)</title>
<link rel=preconnect href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel=stylesheet>
<style>body{margin:0;background:#d9d5cc;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;padding:40px}.row{display:flex;gap:40px;align-items:flex-start;margin-bottom:120px}.frame>div{box-shadow:0 10px 40px #00000014}.comps{display:flex;flex-wrap:wrap;gap:24px;width:1440px;background:#fff;padding:32px;box-sizing:border-box}.comp{display:flex;flex-direction:column;gap:8px;align-items:flex-start}.comp small{font-size:11px;color:#69697f}</style>
<body>${body}${compSheet}</body></html>`
fs.writeFileSync(process.argv[2] || 'preview.html', html)
console.log('wrote', frames.length, 'frames')
