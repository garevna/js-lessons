/**
 * Рисует анимацию «как движок создаёт Object и Function» к разделу
 * «Object и Function» урока «Модель наследования JS» — в трёх языках:
 *
 *   public/images/lessons/intrinsics-ru.svg
 *   public/images/lessons/intrinsics-eng.svg
 *   public/images/lessons/intrinsics-ua.svg
 *
 * Урок вставляет её ключом {{intrinsicsScheme}}: у каждого языка своя
 * картинка.
 *
 * Шаги — те же, что в тексте урока над картинкой (object_and_function_7 …
 * _10): объекты и связи появляются в том порядке, в каком их создаёт движок,
 * подпись сверху говорит, какой идёт шаг. Потом схема стоит целиком, с
 * легендой: сплошная стрелка — свойство .prototype, пунктир — скрытый слот
 * [[Prototype]]. Без движения (prefers-reduced-motion) виден этот последний
 * кадр.
 *
 *     npm run animation:intrinsics
 */
const fs = require('fs')
const path = require('path')
const {
  MONO, timeline, arrowHead, HEAD, baseStyle, reducedMotion, defs, backdrop, engine, actorStyle
} = require('./animation-kit')

const DIR = path.join(__dirname, '..', 'public', 'images', 'lessons')
// В атрибуте font-family="…" — поэтому кавычки внутри одинарные.
const SANS = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"

const W = 1200
const H = 880

// ── тексты ───────────────────────────────────────────────────────────────
// `код` — моноширинным.

const TEXT = {
  ru: {
    steps: [
      ['1. Движок создаёт `Object.prototype` — «генофонд» всех объектов',
        'Лепит его из пустоты: `[[Prototype]]` → `null`. Кладёт внутрь `toString`, `valueOf` …'],
      ['2. Движок создаёт `Function.prototype` — «гараж» для всех функций',
        'Функция-пустышка; её `[[Prototype]]` → `Object.prototype`. Внутри — `call`, `apply`, `bind`.'],
      ['3. Движок создаёт функцию `Function`',
        'И `.prototype`, и `[[Prototype]]` ведут в один объект — замкнутое кольцо.'],
      ['4. Движок создаёт функцию `Object` — она ведь тоже функция!',
        '`.prototype` → объект из шага 1, `[[Prototype]]` → `Function.prototype` из шага 2.']
    ],
    done: ['Всё это готово ещё до первой строки вашего кода',
      '`Object` и `Function` — функции, поэтому обе наследуют от `Function.prototype`.'],
    empty: 'функция-пустышка',
    ring: 'кольцо',
    legend: ['свойство `.prototype`', 'скрытый слот `[[Prototype]]`']
  },
  eng: {
    steps: [
      ['1. The engine creates `Object.prototype` — the ‘gene pool’ of all objects',
        'It molds it from nothing: `[[Prototype]]` → `null`. Inside go `toString`, `valueOf` …'],
      ['2. The engine creates `Function.prototype` — the ‘garage’ for all functions',
        'An empty function; its `[[Prototype]]` → `Object.prototype`. Inside — `call`, `apply`, `bind`.'],
      ['3. The engine creates the function `Function`',
        'Both `.prototype` and `[[Prototype]]` lead to the same object — a closed loop.'],
      ['4. The engine creates the function `Object` — it is a function too!',
        '`.prototype` → the object from step 1, `[[Prototype]]` → `Function.prototype` from step 2.']
    ],
    done: ['All of this is ready before the first line of your code',
      '`Object` and `Function` are functions, so both inherit from `Function.prototype`.'],
    empty: 'an empty function',
    ring: 'a loop',
    legend: ['the `.prototype` property', 'the hidden `[[Prototype]]` slot']
  },
  ua: {
    steps: [
      ['1. Движок створює `Object.prototype` — «генофонд» усіх об’єктів',
        'Ліпить його з порожнечі: `[[Prototype]]` → `null`. Кладе всередину `toString`, `valueOf` …'],
      ['2. Движок створює `Function.prototype` — «гараж» для всіх функцій',
        'Функція-пустушка; її `[[Prototype]]` → `Object.prototype`. Всередині — `call`, `apply`, `bind`.'],
      ['3. Движок створює функцію `Function`',
        'І `.prototype`, і `[[Prototype]]` ведуть до одного об’єкта — замкнуте коло.'],
      ['4. Движок створює функцію `Object` — вона ж теж функція!',
        '`.prototype` → об’єкт із кроку 1, `[[Prototype]]` → `Function.prototype` із кроку 2.']
    ],
    done: ['Усе це готово ще до першого рядка вашого коду',
      '`Object` і `Function` — функції, тому обидві успадковують від `Function.prototype`.'],
    empty: 'функція-пустушка',
    ring: 'коло',
    legend: ['властивість `.prototype`', 'прихований слот `[[Prototype]]`']
  }
}

// ── цвета ────────────────────────────────────────────────────────────────

const C = {
  prop: '#fbbf24', // свойство .prototype — сплошная
  slot: '#f0abfc', // скрытый слот [[Prototype]] — пунктир
  fn: '#e879f9',
  fnText: '#f5d0fe',
  proto: '#34d399',
  protoText: '#a7f3d0',
  text: '#e2e8f0',
  dim: '#94a3b8',
  code: '#fde68a'
}

// ── расписание ───────────────────────────────────────────────────────────

const CYCLE = 26
const HOLD = 24.4
const GONE = 25.3
const STILL = 22
const STEP = [0.6, 5.0, 9.4, 13.8]
const DONE = 18.2

const { keyframes, appear, draw, tr } = timeline({ cycle: CYCLE, hold: HOLD, gone: GONE })

// Объект появляется с лёгким «толчком» — его только что сделал движок.
const pop = (name, from) => keyframes(name, [
  [0, 'opacity: 0; transform: scale(0.85)'],
  [from, 'opacity: 0; transform: scale(0.85)'],
  [from + 0.35, 'opacity: 1; transform: scale(1.04)'],
  [from + 0.6, 'opacity: 1; transform: scale(1)'],
  [HOLD, 'opacity: 1; transform: scale(1)'],
  [GONE, 'opacity: 0; transform: scale(1)'],
  [CYCLE, 'opacity: 0; transform: scale(0.85)']
])

// Подпись шага — только пока идёт её шаг.
const caption = (name, from, to) => keyframes(name, [
  [0, 'opacity: 0'],
  [from, 'opacity: 0'],
  [from + 0.3, 'opacity: 1'],
  [to - 0.3, 'opacity: 1'],
  [to, 'opacity: 0'],
  [CYCLE, 'opacity: 0']
])

// Движок подпрыгивает в начале каждого шага.
const engineFrames = () => {
  const frames = [[0, tr(0, 0)]]
  for (const s of STEP) frames.push([s - 0.05, tr(0, 0)], [s + 0.2, tr(0, -22)], [s + 0.45, tr(0, 0)])
  frames.push([CYCLE, tr(0, 0)])
  return keyframes('engine', frames)
}
// Смотрит туда, где появляется объект: шаги 1–2 — направо, 3–4 — вверх.
const pupilFrames = () => keyframes('pupils', [
  [0, tr(0, 0)],
  [STEP[0], tr(0, 0)], [STEP[0] + 0.3, tr(6, -5)],
  [STEP[2], tr(6, -5)], [STEP[2] + 0.3, tr(0, -7)],
  [DONE, tr(0, -7)], [DONE + 0.3, tr(0, 0)],
  [CYCLE, tr(0, 0)]
])

// ── помощники рисования ──────────────────────────────────────────────────

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// `код` -> tspan моноширинным; [[Prototype]] — цветом слота, .prototype — цветом свойства
const rich = (s, plain = C.text) => s.split('`').map((part, i) => {
  if (i % 2 === 0) return `<tspan fill="${plain}">${esc(part)}</tspan>`
  const colour = part === '[[Prototype]]' ? C.slot : part === '.prototype' ? C.prop : C.code
  return `<tspan class="mono" fill="${colour}" font-weight="700">${esc(part)}</tspan>`
}).join('')

const bezierLength = (p0, p1, p2, p3) => {
  let len = 0
  let prev = p0
  for (let i = 1; i <= 64; i++) {
    const t = i / 64
    const u = 1 - t
    const pt = [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k])
    len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1])
    prev = pt
  }
  return Math.ceil(len)
}

const styles = []
const masks = []
// Точки-выходы рисуются поверх объектов: иначе их закрывает рамка.
const dots = []

// Стрелка: прорисовывается от начала к острию; пунктир — через маску, иначе
// его собственный stroke-dasharray спорит с прорисовкой.
function arrow ({ id, start, c1, c2, tip, colour, dashed, from, to }) {
  const head = arrowHead(c2 || start, tip)
  const end = head.end.split(' ').map(Number)
  const d = c1
    ? `M ${start.join(' ')} C ${c1.join(' ')}, ${c2.join(' ')}, ${end.join(' ')}`
    : `M ${start.join(' ')} L ${end.join(' ')}`
  const length = c1 ? bezierLength(start, c1, c2, end) : Math.ceil(Math.hypot(end[0] - start[0], end[1] - start[1]))

  styles.push(draw(`draw-${id}`, from, to, length), appear(`head-${id}`, to - 0.12, to))
  styles.push(`    .draw-${id} { animation-name: draw-${id}; stroke-dasharray: ${length}; }\n    .head-${id} { animation-name: head-${id}; }`)

  dots.push(`  <circle class="a head-${id}" cx="${start[0]}" cy="${start[1]}" r="9" fill="${colour}" stroke="#070d1b" stroke-width="3" />`)
  if (!dashed) {
    return `  <g>
    <path class="a draw-${id}" d="${d}" fill="none" stroke="${colour}" stroke-width="5" stroke-linecap="round" filter="url(#glow)" />
    <polygon class="a head-${id}" points="${HEAD}" transform="${head.transform}" fill="${colour}" />
  </g>`
  }
  masks.push(`    <mask id="m-${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
      <path class="a draw-${id}" d="${d}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" />
    </mask>`)
  return `  <g>
    <path d="${d}" fill="none" stroke="${colour}" stroke-width="4.5" stroke-dasharray="14 10" stroke-linecap="round" mask="url(#m-${id})" filter="url(#glow)" />
    <polygon class="a head-${id}" points="${HEAD}" transform="${head.transform}" fill="${colour}" />
  </g>`
}

const badge = (x, y, n, colour) => `    <circle cx="${x}" cy="${y}" r="21" fill="#070d1b" stroke="${colour}" stroke-width="4" />
    <text x="${x}" y="${y + 9}" text-anchor="middle" fill="${colour}" font-family="${SANS}" font-size="25" font-weight="800">${n}</text>`

const fBadge = (x, y) => `    <circle cx="${x}" cy="${y}" r="22" fill="${C.fn}" />
    <text x="${x}" y="${y + 11}" text-anchor="middle" fill="#1e1035" class="mono" font-size="32" font-weight="800">ƒ</text>`

// Функция-конструктор: имя, ƒ, и два выхода — .prototype и [[Prototype]].
function fnBox ({ id, x, y, w, h, title, step }) {
  const row = (cy, label, colour) =>
    `    <text x="${x + 26}" y="${cy + 9}" class="mono" font-size="27" font-weight="700" fill="${colour}">${label}</text>`
  return `  <g class="a pop-${id}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="url(#fnGrad)" stroke="${C.fn}" stroke-width="4" filter="url(#glow)" />
    <text x="${x + 26}" y="${y + 52}" class="mono" font-size="36" font-weight="800" fill="${C.fnText}">${title}</text>
${fBadge(x + w - 44, y + 40)}
    <line x1="${x + 18}" y1="${y + 72}" x2="${x + w - 18}" y2="${y + 72}" stroke="${C.fn}" stroke-opacity="0.35" stroke-width="2" />
${row(y + 105, '.prototype', C.prop)}
${row(y + 145, '[[Prototype]]', C.slot)}
${badge(x, y, step, C.fn)}
  </g>`
}

// Объект-прототип: имя, что в нём лежит, и его собственный [[Prototype]].
function protoBox ({ id, x, y, w, title, sub, methods, slot, callable, step }) {
  let cy = y + 52
  const parts = ['рамка — ниже, когда известна высота',
    `    <text x="${x + 26}" y="${cy}" class="mono" font-size="33" font-weight="800" fill="${C.protoText}">${title}</text>`]
  if (callable) parts.push(fBadge(x + w - 44, y + 40))
  if (sub) {
    cy += 34
    parts.push(`    <text x="${x + 26}" y="${cy}" font-family="${SANS}" font-size="23" font-style="italic" fill="${C.dim}">${esc(sub)}</text>`)
  }
  cy += 10
  for (const m of methods) {
    cy += 35
    parts.push(`    <text x="${x + 26}" y="${cy}" class="mono" font-size="26" fill="${C.text}">${esc(m)}</text>`)
  }
  cy += 22
  parts.push(`    <line x1="${x + 18}" y1="${cy}" x2="${x + w - 18}" y2="${cy}" stroke="${C.proto}" stroke-opacity="0.35" stroke-width="2" />`)
  cy += 36
  parts.push(`    <text x="${x + 26}" y="${cy}" class="mono" font-size="26" font-weight="700" fill="${C.slot}">[[Prototype]]${slot ? `<tspan fill="${C.dim}"> → </tspan><tspan fill="${C.text}">${slot}</tspan>` : ''}</text>`)
  parts.push(badge(x, y, step, C.proto))
  // Высота — от содержимого: последняя строка не ложится на рамку.
  const h = cy - y + 30
  parts[0] = `    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="url(#protoGrad)" stroke="${C.proto}" stroke-width="4" filter="url(#glow)" />`
  return { svg: `  <g class="a pop-${id}">\n${parts.join('\n')}\n  </g>`, slotY: cy - 9, bottom: y + h }
}

// ── сборка одной картинки ────────────────────────────────────────────────

function render (lang) {
  const t = TEXT[lang]
  styles.length = 0
  masks.length = 0
  dots.length = 0

  // правый столбец — прототипы, левый — функции
  const RX = 700
  const RW = 440
  const LX = 60
  const LW = 360

  const op = protoBox({ id: 'op', x: RX, y: 150, w: RW, title: 'Object.prototype', methods: ['toString()', 'valueOf()', '…'], slot: 'null', step: 1 })
  const fp = protoBox({ id: 'fp', x: RX, y: 440, w: RW, title: 'Function.prototype', sub: t.empty, methods: ['call()', 'apply()', 'bind()'], callable: true, step: 2 })
  const fnF = fnBox({ id: 'f', x: LX, y: 460, w: LW, h: 170, title: 'Function', step: 3 })
  const fnO = fnBox({ id: 'o', x: LX, y: 170, w: LW, h: 170, title: 'Object', step: 4 })

  const DOT = LX + LW - 26 // точки-выходы у функций
  const arrows = [
    // шаг 2: Function.prototype.[[Prototype]] → Object.prototype
    arrow({ id: 'fp-op', start: [RX + RW - 26, fp.slotY], c1: [RX + RW + 70, fp.slotY], c2: [RX + RW + 70, 300], tip: [RX + RW, 300], colour: C.slot, dashed: true, from: STEP[1] + 1.0, to: STEP[1] + 2.4 }),
    // шаг 3: Function.prototype и Function.[[Prototype]] — в один объект
    arrow({ id: 'f-prop', start: [DOT, 565], tip: [RX, 565], colour: C.prop, from: STEP[2] + 0.9, to: STEP[2] + 1.9 }),
    arrow({ id: 'f-slot', start: [DOT, 605], c1: [560, 605], c2: [560, 650], tip: [RX, 650], colour: C.slot, dashed: true, from: STEP[2] + 2.0, to: STEP[2] + 3.0 }),
    // шаг 4: Object.prototype → объект шага 1, Object.[[Prototype]] → Function.prototype
    arrow({ id: 'o-prop', start: [DOT, 275], tip: [RX, 275], colour: C.prop, from: STEP[3] + 0.9, to: STEP[3] + 1.9 }),
    arrow({ id: 'o-slot', start: [DOT, 315], c1: [570, 315], c2: [560, 500], tip: [RX, 500], colour: C.slot, dashed: true, from: STEP[3] + 2.0, to: STEP[3] + 3.0 })
  ]

  styles.push(pop('pop-op', STEP[0]), pop('pop-fp', STEP[1]), pop('pop-f', STEP[2]), pop('pop-o', STEP[3]))
  styles.push(appear('ring', STEP[2] + 3.0, STEP[2] + 3.5))
  t.steps.forEach((_, i) => styles.push(caption(`cap-${i}`, STEP[i], i < 3 ? STEP[i + 1] : DONE)))
  styles.push(appear('cap-done', DONE, DONE + 0.4))
  styles.push(engineFrames(), pupilFrames())

  const captionGroup = (cls, [head, sub]) => `  <g class="a ${cls}" font-family="${SANS}">
    <text x="60" y="64" font-size="29" font-weight="800">${rich(head)}</text>
    <text x="60" y="106" font-size="24">${rich(sub, C.dim)}</text>
  </g>`

  const ringW = t.ring.length * 13 + 36
  // легенда и движок — под самым нижним объектом, с запасом
  const legendY = fp.bottom + 78

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
  <!-- Сгенерировано tools/intrinsics-animation.js — правьте там. -->
  <style>
${baseStyle(CYCLE)}
${actorStyle}
    .pop-op, .pop-fp, .pop-f, .pop-o { transform-box: fill-box; transform-origin: center; }
    .pop-op { animation-name: pop-op; } .pop-fp { animation-name: pop-fp; }
    .pop-f { animation-name: pop-f; } .pop-o { animation-name: pop-o; }
    .ring { animation-name: ring; }
${t.steps.map((_, i) => `    .cap-${i} { animation-name: cap-${i}; }`).join('\n')}
    .cap-done { animation-name: cap-done; }

${styles.join('\n')}

${reducedMotion(STILL)}
  </style>

  <defs>
${defs}
${masks.join('\n')}
  </defs>

${backdrop(W, H)}

  <!-- подпись шага -->
  <rect x="30" y="20" width="${W - 60}" height="110" rx="18" fill="#0b1730" stroke="#1e3a5f" stroke-width="2" />
${t.steps.map((s, i) => captionGroup(`cap-${i}`, s)).join('\n')}
${captionGroup('cap-done', t.done)}

  <!-- связи — под объектами -->
${arrows.join('\n')}

  <g class="a ring">
    <rect x="${560 - ringW / 2}" y="668" width="${ringW}" height="34" rx="17" fill="#070d1b" stroke="${C.slot}" stroke-width="2" />
    <text x="560" y="692" text-anchor="middle" font-family="${SANS}" font-size="21" font-style="italic" fill="${C.slot}">${esc(t.ring)}</text>
  </g>

  <!-- объекты -->
${op.svg}
${fp.svg}
${fnF}
${fnO}
${dots.join('\n')}

  <!-- движок -->
  <g transform="translate(130 ${legendY - 18}) scale(0.5)">
${engine({ x: 0, y: 0 })}
  </g>

  <!-- легенда -->
  <g font-family="${SANS}" font-size="24">
    <line x1="290" y1="${legendY}" x2="350" y2="${legendY}" stroke="${C.prop}" stroke-width="5" stroke-linecap="round" />
    <text x="366" y="${legendY + 8}">${rich(t.legend[0], C.dim)}</text>
    <line x1="690" y1="${legendY}" x2="750" y2="${legendY}" stroke="${C.slot}" stroke-width="4.5" stroke-dasharray="14 10" stroke-linecap="round" />
    <text x="766" y="${legendY + 8}">${rich(t.legend[1], C.dim)}</text>
  </g>
</svg>
`
}

for (const lang of Object.keys(TEXT)) {
  const file = path.join(DIR, `intrinsics-${lang}.svg`)
  fs.writeFileSync(file, render(lang), 'utf8')
  console.log(`${path.relative(path.join(__dirname, '..'), file)}`)
}
