// Generated: spec.js + builder.js. Run in Figma desktop via Plugins → Development → Import plugin from manifest.
// CloudEagle Integration Studio — design spec.
// One source of truth rendered two ways: the Figma plugin (native, editable layers)
// and preview.html (browser preview / html.to.design fallback).
// Node types: F frame (auto layout), T text, R rectangle, V svg icon, I component instance.

const C = {
  ink: '#232323', body: '#3a3833', muted: '#6b6760', faint: '#a9a49b',
  purple: '#232323', purpleDark: '#000000', purpleSoft: '#ffffff', purpleLine: '#232323', purpleTint: '#e8e4dc',
  edge: '#d8d3c9', line: '#e2ddd3', canvas: '#232323', white: '#fbfaf7', field: '#e8e4dc',
  paper: '#f1eee8', char2: '#2d2d2d', char3: '#3a3a3a', acc: '#f08a24',
  warnBg: '#e8e4dc', warnLine: '#d8d3c9', warnInk: '#6b6760',
  amberBg: '#f6e3cf', amberInk: '#b55d12',
  okBg: '#dfe9dc', okInk: '#2f6b45',
  errBg: '#f6e6dc', errLine: '#e5c3ae', errInk: '#a1421b',
  navy: '#232323', navySub: '#a9a49b', code: '#1a1a1a', codeInk: '#f1eee8', codeDim: '#8a857c',
  note: '#e8e4dc', noteInk: '#3a3833',
  sticky: '#e8e4dc', stickyLine: '#d8d3c9',
  calendly: '#f1eee8', github: '#f1eee8', slack: '#f1eee8'
}

const F = (p, kids = []) => ({ t: 'F', ...p, kids })
const T = (text, p = {}) => ({ t: 'T', text, size: 14, weight: 400, color: C.ink, ...p })
const M = (text, p = {}) => T(text, { size: 11, weight: 500, mono: true, upper: true, ls: 0.8, ...p }) // mono uppercase label
const R = (p) => ({ t: 'R', ...p })
const V = (d, p = {}) => ({ t: 'V', d, size: 20, color: C.purple, stroke: 1.8, ...p })
const I = (comp, p = {}) => ({ t: 'I', comp, ...p })
const spacer = () => F({ name: 'Spacer', w: 'fill', h: 1 })

// Icons: 24×24 stroke paths (same family as the prototype)
const ic = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  code: 'M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  shield: 'M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  cross: 'M6 6l12 12M18 6L6 18',
  chart: 'M4 4v16h17M9 15v-4m5 4V5m5 10V8',
  users: 'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7M17 14q5 1 5 7',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4m8-4v4',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  lock: 'M6 11h12v10H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  alert: 'M12 3l10 18H2zM12 10v5m0 3v.5',
  play: 'M7 4l13 8-13 8z',
  eye: 'M2 12q4-7 10-7t10 7q-4 7-10 7T2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  download: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
  pause: 'M8 5v14m8-14v14',
  logoGlyph: 'M4 10h26L17 28l-3-7h5l4-5H10zm4 8h8l-3 3z'
}

// ---------- Components ----------
const components = [
  { name: 'Button/Primary', node: F({ name: 'Button/Primary', dir: 'H', gap: 10, pad: [13, 22, 13, 22], fill: C.purple, radius: 6, justify: 'center', align: 'center' }, [M('Button label', { size: 12, color: C.white, ls: 1 }), V(ic.arrow, { size: 16, color: C.white })]) },
  { name: 'Button/Secondary', node: F({ name: 'Button/Secondary', dir: 'H', gap: 8, pad: [11, 16, 11, 16], fill: C.white, stroke: '#d8d3c9', radius: 6, justify: 'center', align: 'center' }, [M('Button label', { color: C.body })]) },
  { name: 'Button/Disabled', node: F({ name: 'Button/Disabled', dir: 'H', gap: 10, pad: [13, 22, 13, 22], fill: '#e8e4dc', radius: 6, justify: 'center', align: 'center' }, [M('Button label', { size: 12, color: '#a9a49b' }), V(ic.lock, { size: 16, color: '#a9a49b' })]) },
  { name: 'Pill/OK', node: F({ name: 'Pill/OK', dir: 'H', gap: 6, pad: [4, 10, 4, 10], fill: C.okBg, radius: 30, align: 'center' }, [R({ w: 6, h: 6, fill: C.okInk, radius: 3 }), T('None', { size: 11, weight: 600, color: C.okInk })]) },
  { name: 'Pill/Review', node: F({ name: 'Pill/Review', dir: 'H', gap: 6, pad: [4, 8, 4, 8], stroke: '#e9b98e', radius: 4, align: 'center' }, [R({ w: 6, h: 6, fill: C.acc, radius: 3 }), M('Review', { size: 10, color: C.amberInk })]) },
  { name: 'Pill/Error', node: F({ name: 'Pill/Error', dir: 'H', gap: 6, pad: [4, 10, 4, 10], fill: C.errBg, radius: 30, align: 'center' }, [R({ w: 6, h: 6, fill: C.errInk, radius: 3 }), T('Missing', { size: 11, weight: 600, color: C.errInk })]) },
  { name: 'Pill/Info', node: F({ name: 'Pill/Info', dir: 'H', gap: 6, pad: [4, 10, 4, 10], fill: C.purpleSoft, radius: 30, align: 'center' }, [R({ w: 6, h: 6, fill: C.purple, radius: 3 }), T('Found', { size: 11, weight: 600, color: C.purple })]) },
  { name: 'Tag/Implemented', node: F({ name: 'Tag/Implemented', dir: 'H', pad: [3, 8, 3, 8], fill: C.okBg, radius: 4 }, [M('IMPLEMENTED', { size: 10, color: C.okInk, ls: 0.8 })]) },
  { name: 'Tag/Simulated', node: F({ name: 'Tag/Simulated', dir: 'H', pad: [3, 8, 3, 8], fill: C.amberBg, radius: 4 }, [M('SIMULATED', { size: 10, color: C.amberInk, ls: 0.8 })]) },
  { name: 'Tag/Proposed', node: F({ name: 'Tag/Proposed', dir: 'H', pad: [3, 8, 3, 8], fill: C.purpleTint, radius: 4 }, [M('PROPOSED', { size: 10, color: C.purple, ls: 0.8 })]) }
]

// ---------- Shared building blocks ----------
function logo(size = 32) {
  return F({ name: 'Logo', w: size, h: size, fill: C.ink, radius: size * 0.2, dir: 'H', justify: 'center', align: 'center' }, [
    V('M3 7h18L12 19l-2-5h3l3-3H7z', { size: size * 0.62, color: C.paper, stroke: 1.6, filled: true })
  ])
}

function header() {
  return F({ name: 'Header', dir: 'V', w: 'fill' }, [
    F({ name: 'Header bar', dir: 'H', w: 'fill', h: 64, pad: [0, 40, 0, 40], gap: 12, align: 'center', fill: C.paper }, [
      logo(30),
      T('CloudEagle', { size: 17, weight: 600, head: true, ls: -0.3 }),
      M('/   Integration Studio', { color: C.muted }),
      spacer(),
      F({ name: 'Concept tag', dir: 'H', gap: 6, pad: [5, 10, 5, 10], fill: C.ink, radius: 4, align: 'center' }, [M('Concept', { color: C.paper }), R({ w: 6, h: 6, radius: 3, fill: C.acc })]),
      F({ name: 'Avatar', w: 32, h: 32, radius: 6, fill: '#e8e4dc', dir: 'H', justify: 'center', align: 'center' }, [M('SM', { color: '#232323' })])
    ]),
    R({ w: 'fill', h: 1, fill: C.edge })
  ])
}

function stepper(active) {
  const steps = ['Describe', 'Build', 'Test', 'Activate']
  const kids = []
  steps.forEach((s, i) => {
    const n = i + 1, done = n < active, cur = n === active
    kids.push(F({ name: 'Step ' + n + (done ? ' · done' : cur ? ' · active' : ''), dir: 'H', gap: 8, align: 'center' }, [
      F({ name: 'Dot', w: 26, h: 26, radius: 4, dir: 'H', justify: 'center', align: 'center', fill: cur ? C.ink : done ? '#e8e4dc' : C.paper, stroke: cur ? C.ink : '#d8d3c9' }, [
        done ? V(ic.check, { size: 13, color: '#232323', stroke: 2.4 }) : M(String(n), { size: 11, color: cur ? C.paper : C.muted })
      ]),
      M(s, { color: cur ? C.ink : done ? C.body : '#a9a49b', weight: cur ? 600 : 500 })
    ]))
    if (i < 3) kids.push(R({ w: 36, h: 1, fill: '#d8d3c9' }))
  })
  return F({ name: 'Stepper', dir: 'H', gap: 12, align: 'center' }, kids)
}

function subheader(title, active) {
  return F({ name: 'Page header', dir: 'V', w: 'fill' }, [
    F({ name: 'Page header bar', dir: 'H', w: 'fill', h: 76, pad: [0, 56, 0, 56], align: 'center', justify: 'between', fill: C.paper }, [
      F({ name: 'Title', w: 300, dir: 'H' }, [T(title, { size: 20, weight: 500, head: true, ls: -0.4 })]),
      stepper(active),
      F({ name: 'Actions', w: 300, dir: 'H', justify: 'end' }, [M('Start over', { color: C.ink, weight: 600 })])
    ]),
    R({ w: 'fill', h: 1, fill: C.edge })
  ])
}

function screen(name, active, title, left, right) {
  return F({ name, dir: 'V', w: 1440, h: 900, fill: C.paper, clip: true, screen: true }, [
    header(),
    subheader(title, active),
    F({ name: 'Body', dir: 'H', w: 'fill', h: 'fill' }, [
      F({ name: 'Left panel', dir: 'V', w: 620, h: 'fill', pad: [44, 56, 40, 56], gap: 14, fill: C.paper }, left),
      R({ w: 1, h: 'fill', fill: '#232323' }),
      F({ name: 'Right panel', dir: 'V', w: 'fill', h: 'fill', pad: [36, 72, 36, 72], gap: 16, fill: C.canvas, align: 'center' }, right)
    ])
  ])
}

const h1 = (s) => T(s, { size: 32, weight: 500, head: true, ls: -1, w: 'fill', lh: 38 })
const lead = (s) => T(s, { size: 15, color: C.muted, w: 'fill', lh: 24 })
const label = (s) => M(s, { color: C.ink })
const small = (s, p = {}) => T(s, { size: 12, color: C.muted, w: 'fill', lh: 18, ...p })
const eyebrow = (s, color = C.faint) => M(s, { color })
const field = (s, p = {}) => F({ name: 'Input', dir: 'H', w: 'fill', pad: [12, 14, 12, 14], fill: C.white, stroke: '#d8d3c9', radius: 6, align: 'center', ...p }, [T(s, { size: 14, color: p.placeholder ? C.faint : '#232323', w: 'fill', lh: 22 })])
const card = (name, kids, p = {}) => F({ name, dir: 'V', w: 'fill', pad: 20, gap: 12, fill: C.white, stroke: '#d8d3c9', radius: 8, ...p }, kids)
const note = (s, p = {}) => F({ name: 'Note', dir: 'H', w: 'fill', pad: [12, 14, 12, 14], gap: 10, fill: C.note, radius: 10, align: 'start', ...p }, [T(s, { size: 13, color: p.ink || C.noteInk, w: 'fill', lh: 20 })])
const primary = (s, p = {}) => I('Button/Primary', { text: s, w: 'fill', ...p })
const secondary = (s, p = {}) => I('Button/Secondary', { text: s, ...p })
const iconTile = (d, bg = C.purpleTint, fg = C.purple, s = 36) => F({ name: 'Icon', w: s, h: s, radius: 6, fill: bg, dir: 'H', justify: 'center', align: 'center' }, [V(d, { size: s * 0.52, color: fg })])
const checkRow = (ok, title, sub) => F({ name: 'Check · ' + title, dir: 'H', w: 'fill', gap: 12, align: 'start', pad: [10, 0, 10, 0] }, [
  F({ name: 'Mark', w: 22, h: 22, radius: 11, fill: ok === true ? C.okBg : ok === false ? C.errBg : C.amberBg, dir: 'H', justify: 'center', align: 'center' }, [
    V(ok === true ? ic.check : ok === false ? ic.cross : ic.alert, { size: 12, stroke: 2.4, color: ok === true ? C.okInk : ok === false ? C.errInk : C.amberInk })
  ]),
  F({ name: 'Text', dir: 'V', w: 'fill', gap: 2 }, [T(title, { size: 13, weight: 600, w: 'fill', lh: 19 }), sub ? small(sub) : null].filter(Boolean))
])
const radio = (on, title, sub) => F({ name: 'Option · ' + title, dir: 'H', w: 'fill', gap: 12, pad: [13, 14, 13, 14], fill: on ? C.purpleSoft : C.white, stroke: on ? '#232323' : C.edge, radius: 6, align: 'start' }, [
  F({ name: 'Radio', w: 18, h: 18, radius: 9, fill: C.white, stroke: on ? C.purple : '#a9a49b', strokeW: on ? 5 : 1.5 }),
  F({ name: 'Text', dir: 'V', w: 'fill', gap: 3 }, [T(title, { size: 14, weight: 600, w: 'fill', lh: 20 }), small(sub)])
])
const node = (d, title, sub, p = {}) => F({ name: 'Node · ' + title, dir: 'H', w: 380, pad: [12, 16, 12, 16], gap: 13, fill: C.char2, stroke: p.sel ? C.acc : C.char3, radius: 8, align: 'center' }, [
  iconTile(d, C.char3, C.paper, 34),
  F({ name: 'Text', dir: 'V', w: 'fill', gap: 2 }, [T(title, { size: 14, weight: 500, color: C.paper, w: 'fill' }), T(sub, { size: 11.5, color: C.faint, mono: true, w: 'fill' })]),
  p.pill || null
].filter(Boolean))
const wire = (lbl) => F({ name: 'Connector', dir: 'H', gap: 10, align: 'center', h: 22 }, [R({ w: 2, h: 22, fill: '#4a4a4a' }), lbl ? M(lbl, { size: 10, color: C.faint }) : null].filter(Boolean))
const logLine = (s, color = C.codeInk) => T(s, { size: 12, color, mono: true, w: 'fill', lh: 19 })
const codeCard = (title, lines) => F({ name: title, dir: 'V', w: 'fill', pad: 18, gap: 4, fill: C.code, stroke: C.char3, radius: 8 }, [
  F({ name: 'Code header', dir: 'H', w: 'fill', align: 'center', pad: [0, 0, 8, 0] }, [M(title, { color: C.codeDim }), spacer(), T('read-only', { size: 11, color: C.codeDim, mono: true })]),
  ...lines.map(l => Array.isArray(l) ? logLine(l[0], l[1]) : logLine(l))
])

const seg = (on) => F({ name: 'Scenario', dir: 'V', w: 'fill', gap: 8 }, [label('Scenario'), F({ name: 'Switch', dir: 'H', w: 'fill', pad: 4, gap: 4, fill: C.field, radius: 8 }, ['Normal access', 'Missing permissions'].map((t, i) => F({ name: t, dir: 'H', w: 'fill', pad: [8, 0, 8, 0], justify: 'center', fill: i === on ? C.ink : null, radius: 6 }, [M(t, { color: i === on ? C.paper : '#6b6760' })])))])
const people = [['Maya Rao', 5, 'ok'], ['Leo Chen', 3, 'ok'], ['Sara Malik', 0, 'review'], ['Eli Kim', 0, 'review'], ['Ada Patel', 4, 'ok']]
const avatarColors = ['#e8e4dc', '#e8e4dc', '#e8e4dc', '#e8e4dc', '#e8e4dc']
function reportCard(days = 30, rows = people, totals = [5, 12, 2]) {
  const max = Math.max(...rows.map(r => r[1]), 1)
  return card('Report · ' + days + ' days', [ // receipt on paper
    F({ name: 'Report header', dir: 'H', w: 'fill', align: 'center' }, [T('Who needs a follow-up?', { size: 19, weight: 500, head: true, ls: -0.4 }), spacer(), M('Last ' + days + ' days', { color: C.muted, size: 10 })]),
    F({ name: 'Stats', dir: 'H', w: 'fill', pad: [14, 0, 14, 0], stroke: C.line, radius: 0 }, [
      ['Employees', totals[0], C.ink], ['Meetings hosted', totals[1], C.ink], ['To check in with', totals[2], C.amberInk]
    ].map(([l, v, col], i) => F({ name: 'Stat · ' + l, dir: 'V', w: 'fill', pad: [0, 18, 0, 18], gap: 2 }, [T(String(v), { size: 28, weight: 500, head: true, color: col, ls: -1 }), M(l, { size: 10, color: C.muted })]))),
    F({ name: 'Table', dir: 'V', w: 'fill' }, [
      F({ name: 'Table head', dir: 'H', w: 'fill', pad: [6, 2, 8, 2] }, [M('Employee', { size: 10, color: '#6b6760', w: 'fill' }), M('Meetings', { size: 10, color: '#6b6760', w: 180 }), F({ name: 'h', w: 90, dir: 'H' })]),
      R({ w: 'fill', h: 1, fill: C.line }),
      ...rows.flatMap(([n, c, s], i) => [
        F({ name: 'Row · ' + n, dir: 'H', w: 'fill', pad: [9, 2, 9, 2], align: 'center' }, [
          F({ name: 'Person', dir: 'H', w: 'fill', gap: 9, align: 'center' }, [
            F({ name: 'Avatar', w: 28, h: 28, radius: 14, fill: avatarColors[i], dir: 'H', justify: 'center', align: 'center' }, [T(n.split(' ').map(x => x[0]).join(''), { size: 10, weight: 700, color: C.body })]),
            T(n, { size: 12.5, mono: true })
          ]),
          F({ name: 'Meetings', dir: 'H', w: 180, gap: 10, align: 'center' }, [
            T(String(c), { size: 12.5, mono: true, w: 18 }),
            F({ name: 'Bar track', w: 120, h: 6, radius: 3, fill: '#e2ddd3', dir: 'H' }, c ? [R({ w: Math.round(120 * c / max), h: 6, radius: 3, fill: '#232323' })] : [])
          ]),
          F({ name: 'Next', w: 90, dir: 'H', justify: 'end' }, s === 'ok' ? [] : [I('Pill/Review', { text: 'Check in' })])
        ]),
        i < rows.length - 1 ? R({ w: 'fill', h: 1, fill: C.line }) : null
      ].filter(Boolean))
    ])
  ], { w: 600, pad: [22, 24, 18, 24], gap: 14, fill: C.paper, stroke: null, radius: 4 })
}

// ---------- Screens ----------
const S = []

// 01 Describe
S.push({
  key: '01', title: 'Describe — what to connect',
  notes: [
    ['Implemented', 'URL / Paste / Upload input (JSON, YAML, text ≤ 4 MB); optional app name; built-in Calendly, GitHub and Slack excerpts.'],
    ['Simulated', 'Examples use bundled documentation excerpts, not a live crawl.'],
    ['Proposed', 'Server-side fetch with domain allow-list and private-network blocking.'],
    ['Decision', 'Start from the outcome ("who stopped using Calendly?") instead of a blank node canvas. IT admins know the question, not the endpoints.']
  ],
  node: screen('01 · Describe', 1, 'New integration', [
    h1('What do you want to know?'),
    lead('Describe the data you need, then point to the API documentation.'),
    F({ name: 'Form', dir: 'V', w: 'fill', gap: 8, pad: [8, 0, 0, 0] }, [
      label('Data you need'),
      field('Find employees who haven’t used Calendly in the last 30 days', { pad: [14, 16, 30, 16] }),
      R({ w: 'fill', h: 8 }),
      label('API documentation'),
      F({ name: 'Source tabs', dir: 'H', w: 'fill', pad: 4, gap: 4, fill: C.field, radius: 10 }, ['URL', 'Paste', 'Upload'].map((s, i) => F({ name: 'Tab · ' + s, dir: 'H', w: 'fill', pad: [7, 0, 7, 0], justify: 'center', fill: i === 0 ? C.ink : null, radius: 6 }, [M(s, { color: i === 0 ? C.paper : '#6b6760' })]))),
      field('https://developer.calendly.com/api-docs'),
      small('Uses a built-in excerpt of these docs')
    ]),
    primary('Analyze documentation')
  ], [
    F({ name: 'Right column', dir: 'V', w: 480, gap: 10, pad: [56, 0, 0, 0] }, [
      T('Start with an example', { size: 18, weight: 500, head: true, color: C.paper }),
      small('Calendly shows what happens when the data you ask for doesn’t exist.', { size: 13, color: C.faint }),
      ...[['C', 'Calendly', 'Find employees who haven’t used Calendly in 30 days', C.calendly], ['G', 'GitHub', 'List organization members', C.github], ['S', 'Slack', 'List workspace members', C.slack]].map(([l, n, d, col]) =>
        F({ name: 'Example · ' + n, dir: 'H', w: 'fill', pad: [14, 16, 14, 16], gap: 14, fill: C.char2, stroke: C.char3, radius: 8, align: 'center' }, [
          F({ name: 'Mark', w: 36, h: 36, radius: 4, fill: col, dir: 'H', justify: 'center', align: 'center' }, [T(l, { size: 15, weight: 600, mono: true, color: C.ink })]),
          F({ name: 'Text', dir: 'V', w: 'fill', gap: 2 }, [T(n, { size: 15, weight: 600, color: C.paper }), small(d, { color: C.faint })]),
          V(ic.arrow, { size: 18, color: C.faint })
        ])),
    ])
  ])
})

// 02 Documentation discovery
S.push({
  key: '02', title: 'Build — what the documentation supports',
  notes: [
    ['Implemented', 'Parser extracts GET operations, response fields, bearer auth and page_token pagination; planner checks the request against available fields.'],
    ['Simulated', 'Planner shown here is the in-browser classifier + keyword scoring (on-device model when the browser offers one).'],
    ['Proposed', 'Dedicated evidence screen (prototype shows this inline). Production planner = LLM with structured output; checks stay deterministic.'],
    ['Decision', '"LLM proposes, code decides." The model may only return IDs of operations that exist in the parsed spec — anything else is rejected.']
  ],
  node: screen('02 · Documentation discovery', 2, 'Calendly integration', [
        h1('What the documentation supports'),
    lead('Your request, matched against what the Calendly API returns.'),
    card('Evidence', [
      checkRow(true, 'Bearer token authentication', 'Your token is never sent to the builder.'),
      R({ w: 'fill', h: 1, fill: C.line }),
      checkRow(true, 'Paged results, up to 100 per page', null),
      R({ w: 'fill', h: 1, fill: C.line }),
      checkRow(null, 'Rate limits not stated', 'Retries with backoff, up to 30 seconds.'),
      R({ w: 'fill', h: 1, fill: C.line }),
      checkRow(false, 'No login or last-seen field', null)
    ], { pad: [10, 18, 10, 18], gap: 0 }),
    primary('Continue')
  ], [
    F({ name: 'Right column', dir: 'V', w: 600, gap: 16, pad: [8, 0, 0, 0] }, [
      eyebrow('How this plan was made'),
      card('Planner proposal', [
        F({ name: 'Head', dir: 'H', w: 'fill', align: 'center', gap: 10 }, [iconTile(ic.spark, C.purpleTint, C.purple, 30), T('Proposed by the planner', { size: 14, weight: 700 })]),
        codeCard('structured output', [
          '{',
          '  "ids": [1, 2, 0],',
          '  "kind": "access",',
          '  "explanation": "Meetings are listed; logins are not."',
          '}',
          ['// ids index the parsed operations. Unknown ids → rejected.', C.codeDim]
        ])
      ], { gap: 12, pad: 18 }),
      card('Deterministic checks', [
        F({ name: 'Head', dir: 'H', w: 'fill', align: 'center', gap: 10 }, [iconTile(ic.shield, C.okBg, C.okInk, 30), T('Checked against the documentation', { size: 14, weight: 700 })]),
        checkRow(true, 'All 3 ids map to operations in the parsed spec', null),
        checkRow(true, 'All are GET · no write operations selectable', null),
        checkRow(true, 'Auth scheme matches the spec', null),
        checkRow(false, 'No last-login field in any response → stop and ask the admin', null)
      ], { gap: 4, pad: 18 })
    ])
  ])
})

// 03 Clarification
S.push({
  key: '03', title: 'Build — clarify the activity signal',
  notes: [
    ['Implemented', 'Generation is blocked until the admin picks a signal or raw export. Look-back window 1–365 days.'],
    ['Simulated', '—'],
    ['Proposed', 'Decision record stored with the connector for audit; "use different documentation" suggests an audit-log API.'],
    ['Decision', 'The most important moment in the product. A meeting count is a proxy, not a login. We say so in plain words and make the human choose.']
  ],
  node: screen('03 · Clarification', 2, 'Calendly integration', [
    h1('Choose how to measure activity'),
    lead('“Find employees who haven’t used Calendly in the last 30 days”'),
    F({ name: 'Decision', dir: 'V', w: 'fill', pad: 18, gap: 10, fill: C.warnBg, stroke: C.warnLine, radius: 15 }, [
      F({ name: 'Head', dir: 'H', gap: 10, align: 'center' }, [V(ic.alert, { size: 18, color: C.amberInk }), T('There’s no login data in this API', { size: 15, weight: 700 })]),
      T('It lists scheduled meetings, not sign-ins. Choose what to use:', { size: 13, color: C.warnInk, w: 'fill', lh: 20 }),
      radio(true, 'Count meetings per person', 'Zero means “check in with them”, not “inactive”.'),
      radio(false, 'Export member records only', 'No judgement about activity.'),
      F({ name: 'Lookback', dir: 'H', gap: 10, align: 'center', pad: [4, 0, 0, 0] }, [T('Look back', { size: 13 }), field('30', { w: 70, pad: [8, 12, 8, 12] }), T('days', { size: 13 })]),
      T('Use other documentation', { size: 13, weight: 600, color: C.purple })
    ]),
    T('▸  How this plan was made', { size: 13, weight: 500, color: '#6b6760' }),
    primary('Generate workflow')
  ], [
    F({ name: 'Right column', dir: 'V', w: 560, gap: 16, pad: [24, 0, 0, 0] }, [
      eyebrow('Why we ask'),
      card('Risk of guessing', [
        T('A wrong guess here costs money or trust', { size: 16, weight: 700, w: 'fill' }),
        checkRow(null, 'New hires and people on leave', 'May host zero meetings while still needing a seat.'),
        checkRow(null, 'Invitees, not hosts', 'Someone who only attends meetings would show zero.'),
        checkRow(null, 'Scheduled ≠ attended', 'A booked event says nothing about whether it happened.')
      ], { gap: 6 }),
      card('Decision record', [
        F({ name: 'Head', dir: 'H', w: 'fill', align: 'center' }, [T('Saved with this connector', { size: 14, weight: 700 })]),
        ...[['Signal', 'Scheduled meetings (proxy)'], ['Cannot measure', 'Logins, attendance'], ['Chosen by', 'S. M. · IT admin'], ['Window', '30 days, cancellations excluded']].map(([k, v]) =>
          F({ name: k, dir: 'H', w: 'fill', pad: [6, 0, 6, 0] }, [T(k, { size: 13, color: C.muted, w: 150 }), T(v, { size: 13, weight: 600, w: 'fill' })]))
      ], { gap: 4 })
    ])
  ])
})

// 04 Visual workflow
S.push({
  key: '04', title: 'Build — review the visual workflow',
  notes: [
    ['Implemented', 'Workflow preview, per-step API details, base-URL confirmation, choose up to five operations, inspect and download generated Node.js.'],
    ['Simulated', 'Code is assembled from approved templates; the Calendly report join is a dedicated template.'],
    ['Proposed', 'Inline field mapping editor; drag-and-drop is deliberately out of scope.'],
    ['Decision', 'Visual first, code on demand. Admins read the steps; engineers open "Inspect code".']
  ],
  node: screen('04 · Visual workflow', 2, 'Calendly integration', [
    h1('Review the workflow'),
    lead('Read-only steps. Open one to see the exact request.'),
    card('Step detail', [
      F({ name: 'Head', dir: 'H', w: 'fill', align: 'center', gap: 10 }, [iconTile(ic.calendar, C.purpleTint, C.purple, 30), T('List scheduled meetings', { size: 14, weight: 700 }), spacer(), T('GET', { size: 11, weight: 700, color: C.okInk })]),
      T('/scheduled_events', { size: 13, mono: true, color: '#232323' }),
      ...[['Parameters', 'organization, min_start_time, max_start_time, status=active, count=100'], ['Pagination', 'Follow page_token until empty · stop on repeats'], ['Fields used', 'uri, start_time, status, event_memberships'], ['Retries', '429 / 5xx · Retry-After or 1 s, 2 s · max 30 s']].map(([k, v]) =>
        F({ name: k, dir: 'H', w: 'fill', gap: 10, pad: [4, 0, 4, 0] }, [T(k, { size: 12, color: C.muted, w: 96 }), T(v, { size: 12, weight: 500, w: 'fill', lh: 18 })]))
    ], { gap: 8 }),
    F({ name: 'Connection', dir: 'H', w: 'fill', pad: [12, 14, 12, 14], gap: 10, fill: C.field, radius: 10, align: 'center' }, [V(ic.lock, { size: 16, color: C.muted }), T('Base URL  https://api.calendly.com  ·  Token from env CALENDLY_TOKEN', { size: 12, color: C.body, w: 'fill' })]),
    primary('Generate code & test'),
    T('View code', { size: 13, weight: 600, color: C.purple })
  ], [
    eyebrow('Workflow'),
    node('M19 6a9 9 0 1 0 0 12M20 9a5 5 0 1 0 0 6', 'Calendly', 'https://api.calendly.com', { bg: '#3a3a3a', fg: C.calendly }),
    wire(),
    node(ic.code, 'Identify the organization', 'GET /users/me', { mono: true }),
    wire(),
    node(ic.users, 'Get all members', 'GET /organization_memberships', { mono: true }),
    wire(),
    node(ic.calendar, 'List scheduled meetings', 'GET /scheduled_events', { mono: true, sel: true }),
    wire('Members with no meetings are kept'),
    node(ic.chart, 'Count meetings per person', 'Last 30 days, cancellations excluded', { bg: '#3a3a3a', fg: '#f1eee8' }),
    wire(),
    node(ic.eye, 'Review in CloudEagle', 'Nothing is written back', { bg: '#3a3a3a' })
  ])
})

// 05 Sandbox
S.push({
  key: '05', title: 'Test — sandbox run passes',
  notes: [
    ['Implemented', 'Generated request logic runs in the browser against synthetic responses; test log; 7 / 30 / 60-day windows.'],
    ['Simulated', 'All five employees and their meetings are fictional. Auth is bypassed. This does not prove real scopes or pagination.'],
    ['Proposed', 'Named check list (pagination followed, duplicates removed) surfaced as individual assertions.'],
    ['Decision', 'Test before trust. Approval is impossible until a sandbox run passes.']
  ],
  node: screen('05 · Sandbox', 3, 'Calendly integration', [
    h1('Test on sample data'),
    lead('Runs the connector against fictional responses. Nothing is sent to Calendly.'),
    seg(0),
    card('Checks', [
      F({ name: 'Head', dir: 'H', w: 'fill', align: 'center' }, [T('Passed with 5 fictional records', { size: 14, weight: 700, color: C.okInk })]),
      checkRow(true, 'Organization resolved from /users/me', null),
      checkRow(true, 'Pagination followed · 2 pages of events', null),
      checkRow(true, 'Cancelled events excluded · duplicates removed', null),
      checkRow(true, 'Members with zero meetings retained', null),
      checkRow(true, 'Every host matched to a member', null),
      checkRow(true, 'Output matches the approved fields only', null)
    ], { gap: 0, pad: [14, 18, 10, 18] }),
    primary('Continue to approval')
  ], [
    eyebrow('Sample report · last 30 days'),
    reportCard(30),
    small('Sara Malik and Eli Kim hosted no meetings. Check with them before changing access.', { w: 600, size: 13, color: C.faint })
  ])
})

// 06 Failure recovery
S.push({
  key: '06', title: 'Test — failure and recovery (403)',
  notes: [
    ['Implemented', '"Missing permissions" scenario returns HTTP 403; approval is blocked; retry with sample admin access.'],
    ['Simulated', 'Retry uses sample permissions. It does not elevate a real account.'],
    ['Proposed', 'Plain-language explanation, required role, and "copy request for your admin".'],
    ['Decision', 'Fail loudly. A non-admin token would silently return only the caller’s own events and undercount everyone else.']
  ],
  node: screen('06 · Failure recovery', 3, 'Calendly integration', [
    h1('Test on sample data'),
    lead('Runs the connector against fictional responses. Nothing is sent to Calendly.'),
    seg(1),
    F({ name: 'Error', dir: 'V', w: 'fill', pad: 18, gap: 10, fill: C.errBg, stroke: C.errLine, radius: 15 }, [
      F({ name: 'Head', dir: 'H', gap: 10, align: 'center', w: 'fill' }, [V(ic.lock, { size: 18, color: C.errInk }), T('Access denied (403)', { size: 15, weight: 700, color: C.errInk })]),
      ...[['What happened', 'The token can read its own profile, but not the organization’s members and meetings.'], ['Why it matters', 'Without organization-wide access the report would quietly undercount everyone else.'], ['How to fix', 'Reconnect with a Calendly organization admin or owner.']].map(([k, v]) =>
        F({ name: k, dir: 'V', w: 'fill', gap: 2 }, [T(k, { size: 12, weight: 700, color: C.ink }), T(v, { size: 13, color: '#6b3a2c', w: 'fill', lh: 20 })]))
    ]),
    primary('Retry as an admin (sample)'),
    small('Approval stays locked until a run passes.')
  ], [
    F({ name: 'Right column', dir: 'V', w: 600, gap: 16, pad: [16, 0, 0, 0] }, [
      eyebrow('Release stages'),
      F({ name: 'Gates', dir: 'H', w: 'fill', gap: 10, align: 'center' }, [
        ...[['Sandbox', 'Failed · 403', C.errBg, C.errInk, ic.cross], ['Limited live preview', 'Locked', C.white, C.faint, ic.lock], ['Production sync', 'Locked', C.white, C.faint, ic.lock]].flatMap(([t, s, bg, fg, d], i) => [
          F({ name: 'Gate · ' + t, dir: 'V', w: 'fill', pad: 14, gap: 6, fill: bg, stroke: i ? C.edge : C.errLine, radius: 12 }, [V(d, { size: 18, color: fg, stroke: 2 }), T(t, { size: 13, weight: 700, w: 'fill' }), T(s, { size: 12, color: fg })]),
          i < 2 ? V(ic.arrow, { size: 16, color: '#4a4a4a' }) : null
        ].filter(Boolean))
      ]),
      codeCard('Test log', [
        ['GET users/me · HTTP 200', C.codeInk],
        ['GET organization_memberships · HTTP 200 · 5 members', C.codeInk],
        ['role check · caller is "user", needs admin or owner', '#ffcf9e'],
        ['✕ HTTP 403 · stopping before /scheduled_events', '#ff9f8f'],
        ['approval: blocked', C.codeDim]
      ])
    ])
  ])
})

// 07 Approval
S.push({
  key: '07', title: 'Activate — review and approve',
  notes: [
    ['Implemented', 'Approval checkbox gates a session-only "Demo approved" state; Download .mjs connector.'],
    ['Simulated', 'No production write, scheduled sync, credential store or CloudEagle backend exists.'],
    ['Proposed', 'Staged rollout: sandbox → consented limited live preview → production; field allow-list; audit history; kill switch.'],
    ['Decision', 'A human approves exactly what will run: destination, operations, fields kept, schedule.']
  ],
  node: screen('07 · Approval', 4, 'Calendly integration', [
    h1('Approve the connector'),
    lead('Check exactly what will run. You can pause or revoke it any time.'),
    card('What will run', [
      ...[['Reads from', 'api.calendly.com only'], ['Operations', '3 GET · 0 writes'], ['Keeps', 'Employee name, meeting count'], ['Never keeps', 'Meeting titles, invitee details, token'], ['Schedule', 'Daily · 02:00 UTC']].map(([k, v], i) =>
        F({ name: k, dir: 'H', w: 'fill', pad: [8, 0, 8, 0] }, [T(k, { size: 13, color: C.muted, w: 130 }), T(v, { size: 13, weight: 600, w: 'fill' })]))
    ], { gap: 0, pad: [10, 18, 10, 18] }),
    F({ name: 'Rollout', dir: 'V', w: 'fill', gap: 8 }, [
      label('Rollout stage'),
      F({ name: 'Stage · Sandbox', dir: 'H', w: 'fill', gap: 12, pad: [11, 14, 11, 14], radius: 11, fill: C.okBg, align: 'center' }, [V(ic.check, { size: 16, color: C.okInk, stroke: 2.4 }), T('Sandbox passed · synthetic data, 6 checks', { size: 13, weight: 600, color: C.okInk })]),
      radio(true, 'Limited live preview', 'Reads one page from your real account. Nothing is stored.'),
      F({ name: 'Stage · Production', dir: 'H', w: 'fill', gap: 12, pad: [11, 14, 11, 14], radius: 11, stroke: C.edge, align: 'center' }, [V(ic.lock, { size: 16, color: C.faint }), T('Production sync · unlocks after the preview is approved', { size: 13, color: C.muted })])
    ]),
    F({ name: 'Consent', dir: 'H', gap: 10, align: 'center' }, [F({ name: 'Checkbox', w: 18, h: 18, radius: 5, fill: C.purple, dir: 'H', justify: 'center', align: 'center' }, [V(ic.check, { size: 12, color: C.white, stroke: 3 })]), T('I reviewed the sample output and access needed', { size: 13 })]),
    primary('Approve live preview')
  ], [
    F({ name: 'Right column', dir: 'V', w: 600, gap: 16, pad: [8, 0, 0, 0] }, [
      eyebrow('After approval'),
      ...[[ic.eye, 'Audit history', 'Every run records who approved it, what was read and how many rows changed.'], [ic.pause, 'Kill switch', 'Pause the connector in one click. Tokens can be revoked from the vault.'], [ic.alert, 'Freshness alerts', 'If a sync fails or returns far fewer rows than usual, data is marked “unknown”, not “zero”.'], [ic.shield, 'No automatic license changes', 'This connector reads data. Removing seats always needs a separate, human decision.']].map(([d, t, s]) =>
        F({ name: t, dir: 'H', w: 'fill', pad: 16, gap: 14, fill: C.white, stroke: '#d8d3c9', radius: 14, align: 'start' }, [iconTile(d, C.purpleTint, C.purple, 34), F({ name: 'Text', dir: 'V', w: 'fill', gap: 3 }, [T(t, { size: 14, weight: 700 }), small(s, { size: 13, lh: 20 })])]))
    ])
  ])
})

// 08 Results
S.push({
  key: '08', title: 'Results — who needs a follow-up',
  notes: [
    ['Implemented', 'Report with 7 / 30 / 60-day windows (5 fictional people); CSV export in the Calendly walkthrough.'],
    ['Simulated', 'Synthetic records only.'],
    ['Proposed', '"Send to app owner for review" workflow inside CloudEagle.'],
    ['Decision', 'The outcome is a review list, not a savings claim. No savings can be stated without billing and entitlement data.']
  ],
  node: screen('08 · Results', 4, 'Calendly integration', [
        h1('2 people may need a follow-up'),
    lead('Sara Malik and Eli Kim hosted no Calendly meetings in the last 30 days.'),
    F({ name: 'Window', dir: 'H', gap: 6 }, ['7 days', '30 days', '60 days'].map((s, i) => F({ name: s, dir: 'H', pad: [7, 12, 7, 12], radius: 8, fill: i === 1 ? C.purpleSoft : C.white, stroke: i === 1 ? C.purpleLine : C.edge }, [T(s, { size: 12, weight: i === 1 ? 600 : 500, color: i === 1 ? '#232323' : C.body })]))),
    small('This counts meetings, not logins. Check with each person before changing access.', { size: 13 }),
    primary('Send to the app owner for review'),
    T('Export CSV', { size: 13, weight: 600, color: C.purple }),
    F({ name: 'Meta', dir: 'H', gap: 8, align: 'center' }, [V(ic.shield, { size: 16, color: C.okInk }), small('No licenses were changed.', { w: undefined, color: C.okInk })]),
    card('What happens next', [
      T('Next steps', { size: 14, weight: 700 }),
      ...[['1', 'The Calendly app owner checks in with Sara and Eli.'], ['2', 'Their answer is recorded against each person in CloudEagle.'], ['3', 'Any seat removal is a separate workflow with its own approval.']].map(([n, s]) =>
        F({ name: 'Next ' + n, dir: 'H', w: 'fill', gap: 10, align: 'center' }, [F({ name: 'Num', w: 22, h: 22, radius: 11, fill: C.purpleTint, dir: 'H', justify: 'center', align: 'center' }, [T(n, { size: 11, weight: 700, color: C.purple })]), T(s, { size: 13, color: C.body, w: 'fill', lh: 19 })]))
    ], { gap: 10, pad: 18, shadow: null })
  ], [
    eyebrow('Report · last 30 days'),
    reportCard(30)
  ])
})

// ---------- Cover ----------
function cover() {
  const tile = (k, t) => F({ name: 'Flow · ' + k, dir: 'V', w: 'fill', h: 84, pad: 14, gap: 4, fill: C.white, stroke: '#d8d3c9', radius: 6 }, [M(k, { color: C.acc, weight: 600 }), T(t, { size: 13, weight: 600, w: 'fill', lh: 18 })])
  return F({ name: '00 · Cover', dir: 'V', w: 1440, h: 900, fill: C.paper, pad: [80, 96, 64, 96], gap: 28, screen: true }, [
    F({ name: 'Brand', dir: 'H', gap: 12, align: 'center' }, [logo(40), T('Integration Studio', { size: 20, weight: 500, head: true, ls: -0.4 }), I('Tag/Proposed', { text: 'CONCEPT' })]),
    T('Let IT admins build SaaS connectors they can trust — without reading code.', { size: 50, weight: 500, head: true, ls: -1.8, w: 1150, lh: 56 }),
    T('Editable design file for the CloudEagle Product Manager assignment · Shreeya · December 2026', { size: 16, color: C.muted }),
    F({ name: 'Flow', dir: 'H', w: 'fill', gap: 10, pad: [12, 0, 0, 0] }, [
      tile('01', 'Describe the outcome'), tile('02', 'See the evidence'), tile('03', 'Clarify missing data'), tile('04', 'Review the workflow'),
      tile('05', 'Sandbox test'), tile('06', 'Fail & recover'), tile('07', 'Approve'), tile('08', 'Results')
    ]),
    F({ name: 'Principles', dir: 'H', w: 'fill', gap: 16 }, [
      ['Show evidence before code', 'Admins see what the API can and can’t provide before anything is generated.'],
      ['Ask, don’t guess', 'When the data asked for doesn’t exist, the product stops and asks. It never invents a metric.'],
      ['Nothing runs unseen', 'A passing sandbox test and a named human approval gate every connector.']
    ].map(([t, s], i) => F({ name: 'Principle · ' + t, dir: 'V', w: 'fill', pad: 22, gap: 8, fill: i === 1 ? C.navy : C.white, stroke: i === 1 ? null : '#d8d3c9', radius: 8 }, [T(t, { size: 18, weight: 500, head: true, color: i === 1 ? C.paper : C.ink }), T(s, { size: 13, color: i === 1 ? C.navySub : C.muted, w: 'fill', lh: 20 })]))),
    F({ name: 'Spacer', w: 1, h: 'fill' }),
    F({ name: 'Who it serves', dir: 'H', w: 'fill', gap: 12 }, [
      ['Primary', 'IT admin', 'States the outcome, answers clarifications, approves.'],
      ['Reviewer', 'Integration engineer', 'Opens generated code and request details on demand.'],
      ['Approver', 'Security lead', 'Signs off on scopes, destinations and data kept.'],
      ['Consumer', 'Procurement & finance', 'Uses the usage report in renewals.']
    ].map(([r, t, d]) => F({ name: 'Persona · ' + t, dir: 'V', w: 'fill', pad: 16, gap: 4, fill: C.white, stroke: '#d8d3c9', radius: 6 }, [M(r, { size: 10, color: C.acc, weight: 600 }), T(t, { size: 14, weight: 700 }), T(d, { size: 12, color: C.muted, w: 'fill', lh: 18 })]))),
    F({ name: 'Legend', dir: 'H', w: 'fill', gap: 12, align: 'center' }, [
      I('Tag/Implemented'), small('works in the prototype', { w: undefined }),
      I('Tag/Simulated'), small('works on fictional data', { w: undefined }),
      I('Tag/Proposed'), small('production design, not built', { w: undefined }),
      spacer(),
      small('Concept work · not an official CloudEagle product · all people and data are fictional', { w: undefined })
    ])
  ])
}

function sticky(s) {
  const tagFor = { Implemented: 'Tag/Implemented', Simulated: 'Tag/Simulated', Proposed: 'Tag/Proposed' }
  return F({ name: s.key + ' · Notes', dir: 'V', w: 400, pad: 24, gap: 16, fill: C.sticky, stroke: C.stickyLine, radius: 14, screen: true }, [
    T(s.key + ' · ' + s.title, { size: 17, weight: 500, head: true, w: 'fill', lh: 22 }),
    ...s.notes.filter(([k, v]) => v !== '—').map(([k, v]) => F({ name: k, dir: 'V', w: 'fill', gap: 6 }, [
      tagFor[k] ? I(tagFor[k]) : M('PM decision', { size: 10, color: C.ink, weight: 600 }),
      T(v, { size: 13, color: '#3a3833', w: 'fill', lh: 20 })
    ]))
  ])
}

const DESIGN = { C, components, screens: S, cover: cover(), sticky }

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
