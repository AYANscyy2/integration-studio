// ---- Figma builder: turns DESIGN into native auto-layout frames, components and styles ----
const WEIGHT = { 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold' }
const FAMILY = { body: 'Inter', head: 'Space Grotesk', mono: 'JetBrains Mono' }
const RESOLVED = {} // 'Space Grotesk|600' -> FontName actually available in this Figma
const norm = s => s.toLowerCase().replace(/[^a-z]/g, '')
function fontFor(n) {
  const fam = n.mono ? FAMILY.mono : n.head ? FAMILY.head : FAMILY.body
  return RESOLVED[fam + '|' + n.weight] || RESOLVED['Inter|' + n.weight] || { family: 'Inter', style: 'Regular' }
}
function rgb(hex) {
  const h = hex.replace('#', '')
  const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255
  return { color: { r: n(0), g: n(2), b: n(4) }, a: h.length === 8 ? n(6) : 1 }
}
function solid(hex) { const { color, a } = rgb(hex); return { type: 'SOLID', color, opacity: a } }
const SHADOW = {
  card: [[0, 12, 36, '#2f22520c'], [0, 2, 6, '#30235607']],
  node: [[0, 4, 15, '#4e36850a']],
  btn: [[0, 3, 5, '#4128ae24']]
}
function effects(level) {
  return (SHADOW[level] || []).map(([x, y, r, hex]) => { const { color, a } = rgb(hex); return { type: 'DROP_SHADOW', color: { ...color, a }, offset: { x, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' } })
}
const pads = p => p == null ? [0, 0, 0, 0] : typeof p === 'number' ? [p, p, p, p] : p.length === 2 ? [p[0], p[1], p[0], p[1]] : p
const JUST = { start: 'MIN', center: 'CENTER', end: 'MAX', between: 'SPACE_BETWEEN' }
const ALIGN = { start: 'MIN', center: 'CENTER', end: 'MAX' }
const COMPONENTS = {}
const STYLE_BY_HEX = {}

function applySizing(node, n, parent) {
  const parentAuto = parent && 'layoutMode' in parent && parent.layoutMode !== 'NONE'
  const selfAuto = node.type !== 'TEXT' && 'layoutMode' in node && node.layoutMode !== 'NONE'
  const pick = (v) => {
    if (typeof v === 'number') return 'FIXED'
    if (v === 'fill') return parentAuto ? 'FILL' : 'FIXED'
    if (node.type === 'TEXT' || selfAuto) return 'HUG'
    return 'FIXED'
  }
  if (!parentAuto && node.type !== 'TEXT' && !selfAuto) return
  try { node.layoutSizingHorizontal = pick(n.w) } catch (e) { console.warn('sizing H', n.name, e.message) }
  try { node.layoutSizingVertical = node.type === 'TEXT' ? 'HUG' : pick(n.h) } catch (e) { console.warn('sizing V', n.name, e.message) }
}

async function paint(node, hex) {
  node.fills = [solid(hex)]
  const id = STYLE_BY_HEX[hex.toLowerCase()]
  if (id && node.setFillStyleIdAsync) { try { await node.setFillStyleIdAsync(id) } catch (e) { } }
}

async function build(n, parent) {
  if (!n) return null
  if (n.t === 'I') {
    const comp = COMPONENTS[n.comp]
    if (!comp) throw new Error('Unknown component ' + n.comp)
    const inst = comp.createInstance()
    parent.appendChild(inst)
    if (n.text != null) { const t = inst.findOne(x => x.type === 'TEXT'); if (t) t.characters = n.text }
    applySizing(inst, { w: n.w || 'hug', h: 'hug' }, parent)
    return inst
  }
  if (n.t === 'T') {
    const t = figma.createText()
    t.fontName = fontFor(n)
    t.characters = n.text
    t.name = n.name || n.text.slice(0, 40)
    t.fontSize = n.size
    await paint(t, n.color)
    t.lineHeight = n.lh ? { value: n.lh, unit: 'PIXELS' } : { unit: 'AUTO' }
    if (n.ls) t.letterSpacing = { value: n.ls, unit: 'PIXELS' }
    if (n.upper) t.textCase = 'UPPER'
    parent.appendChild(t)
    if (n.w == null) t.textAutoResize = 'WIDTH_AND_HEIGHT'
    else {
      t.textAutoResize = 'HEIGHT'
      if (typeof n.w === 'number') t.resize(n.w, t.height)
      applySizing(t, n, parent)
      t.textAutoResize = 'HEIGHT'
    }
    return t
  }
  if (n.t === 'R') {
    const r = figma.createRectangle()
    r.name = n.name || 'Rect'
    r.resize(typeof n.w === 'number' ? Math.max(n.w, 0.01) : 1, typeof n.h === 'number' ? Math.max(n.h, 0.01) : 1)
    if (n.fill) await paint(r, n.fill); else r.fills = []
    if (n.radius) r.cornerRadius = n.radius
    parent.appendChild(r)
    applySizing(r, n, parent)
    return r
  }
  if (n.t === 'V') {
    const a = n.filled ? `fill="${n.color}"` : `fill="none" stroke="${n.color}" stroke-width="${n.stroke}" stroke-linecap="round" stroke-linejoin="round"`
    const v = figma.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${n.size}" height="${n.size}" viewBox="0 0 24 24"><path ${a} d="${n.d}"/></svg>`)
    v.name = 'Icon'
    v.fills = []
    parent.appendChild(v)
    applySizing(v, { w: n.size, h: n.size }, parent)
    return v
  }
  // Frame or component
  const f = n.component ? figma.createComponent() : figma.createFrame()
  f.name = n.name || 'Frame'
  f.fills = []
  if (n.fill) await paint(f, n.fill)
  f.layoutMode = n.dir === 'H' ? 'HORIZONTAL' : 'VERTICAL'
  f.itemSpacing = n.gap || 0
  const [pt, pr, pb, pl] = pads(n.pad)
  f.paddingTop = pt; f.paddingRight = pr; f.paddingBottom = pb; f.paddingLeft = pl
  f.primaryAxisAlignItems = JUST[n.justify] || 'MIN'
  f.counterAxisAlignItems = ALIGN[n.align] || 'MIN'
  if (n.radius) f.cornerRadius = n.radius
  if (n.stroke) { f.strokes = [solid(n.stroke)]; f.strokeWeight = n.strokeW || 1; f.strokeAlign = 'INSIDE' }
  if (n.shadow) f.effects = effects(n.shadow)
  f.clipsContent = !!n.clip
  f.resize(typeof n.w === 'number' ? n.w : 100, typeof n.h === 'number' ? n.h : 100)
  if (parent) parent.appendChild(f)
  for (const k of n.kids || []) await build(k, f)
  applySizing(f, n, parent)
  if (!parent || !('layoutMode' in parent) || parent.layoutMode === 'NONE') {
    // top-level: fixed numbers stay fixed, hug otherwise
    f.primaryAxisSizingMode = (n.dir === 'H' ? typeof n.w : typeof n.h) === 'number' ? 'FIXED' : 'AUTO'
    f.counterAxisSizingMode = (n.dir === 'H' ? typeof n.h : typeof n.w) === 'number' ? 'FIXED' : 'AUTO'
  }
  return f
}

async function loadFonts() {
  let avail = []
  try { avail = await figma.listAvailableFontsAsync() } catch (e) { }
  for (const fam of Object.values(FAMILY)) {
    for (const w of [400, 500, 600, 700]) {
      const want = norm(WEIGHT[w])
      const hit = avail.find(f => f.fontName.family === fam && norm(f.fontName.style) === want)
      const cand = hit ? hit.fontName : { family: fam, style: WEIGHT[w] }
      try { await figma.loadFontAsync(cand); RESOLVED[fam + '|' + w] = cand } catch (e) {
        try { const alt = { family: fam, style: WEIGHT[w].replace(' ', '') }; await figma.loadFontAsync(alt); RESOLVED[fam + '|' + w] = alt } catch (e2) { }
      }
    }
  }
  for (const w of [400, 500, 600, 700]) if (!RESOLVED['Inter|' + w]) { await figma.loadFontAsync({ family: 'Inter', style: WEIGHT[w] }); RESOLVED['Inter|' + w] = { family: 'Inter', style: WEIGHT[w] } }
}

async function makeStyles(C) {
  const named = { 'Brand/Charcoal': C.ink, 'Brand/Accent': C.acc, 'Surface/Paper': C.paper, 'Text/Ink': C.ink, 'Text/Muted': C.muted, 'Text/Body': C.body, 'Surface/White': C.white, 'Surface/Canvas': C.canvas, 'Line/Edge': C.edge, 'Status/OK': C.okInk, 'Status/OK bg': C.okBg, 'Status/Review': C.amberInk, 'Status/Review bg': C.amberBg, 'Status/Error': C.errInk, 'Status/Error bg': C.errBg, 'Surface/Card dark': C.char2, 'Surface/Code': C.code }
  const existing = (figma.getLocalPaintStylesAsync ? await figma.getLocalPaintStylesAsync() : []).reduce((m, s) => (m[s.name] = s, m), {})
  for (const [name, hex] of Object.entries(named)) {
    const st = existing['Studio/' + name] || figma.createPaintStyle()
    st.name = 'Studio/' + name
    st.paints = [solid(hex)]
    STYLE_BY_HEX[hex.toLowerCase()] = st.id
  }
  const texts = [['Studio/Display', 46, 700, -1.8], ['Studio/H1', 32, 700, -1], ['Studio/H2', 20, 700, -0.6], ['Studio/Lead', 15, 400, 0], ['Studio/Body', 14, 400, 0], ['Studio/Label', 13, 600, 0], ['Studio/Small', 12, 400, 0], ['Studio/Eyebrow', 11, 700, 1.2]]
  const exT = (figma.getLocalTextStylesAsync ? await figma.getLocalTextStylesAsync() : []).reduce((m, s) => (m[s.name] = s, m), {})
  for (const [name, size, w, ls] of texts) {
    const st = exT[name] || figma.createTextStyle()
    st.name = name; st.fontName = fontFor({ weight: w, head: /Display|H1|H2/.test(name), mono: /Eyebrow/.test(name) }); st.fontSize = size
    st.letterSpacing = { value: ls, unit: 'PIXELS' }
  }
}

async function run(D) {
  await loadFonts()
  const page = figma.createPage()
  page.name = 'Integration Studio · Concept design'
  if (figma.setCurrentPageAsync) await figma.setCurrentPageAsync(page); else figma.currentPage = page
  await makeStyles(D.C)

  // Components sheet
  const sheet = figma.createFrame()
  sheet.name = 'Components'
  page.appendChild(sheet)
  sheet.layoutMode = 'HORIZONTAL'; sheet.layoutWrap = 'WRAP'; sheet.itemSpacing = 24; sheet.counterAxisSpacing = 24
  sheet.paddingTop = sheet.paddingBottom = sheet.paddingLeft = sheet.paddingRight = 32
  sheet.fills = [solid('#f1eee8')]; sheet.cornerRadius = 8
  sheet.resize(720, 100); sheet.primaryAxisSizingMode = 'FIXED'; sheet.counterAxisSizingMode = 'AUTO'
  for (const c of D.components) {
    const comp = await build({ ...c.node, component: true, name: c.name }, sheet)
    COMPONENTS[c.name] = comp
  }
  sheet.x = 1440 + 40 + 400 + 80; sheet.y = 0

  const placed = [sheet]
  const gapY = 220
  const cover = await build(D.cover, page); cover.x = 0; cover.y = 0; placed.push(cover)
  for (let i = 0; i < D.screens.length; i++) {
    const s = D.screens[i]
    const y = (i + 1) * (900 + gapY)
    const f = await build(s.node, page); f.x = 0; f.y = y; placed.push(f)
    const st = await build(D.sticky(s), page); st.x = 1440 + 40; st.y = y; placed.push(st)
  }
  figma.viewport.scrollAndZoomIntoView(placed)
  return placed.length
}

run(DESIGN).then(n => figma.closePlugin('Built ' + n + ' layers: cover, 8 screens, notes and components.')).catch(e => { console.error(e); figma.closePlugin('Error: ' + e.message) })
