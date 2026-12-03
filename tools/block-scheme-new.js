/**
 * Рисует блок-схему «как движок вычисляет new User('Ann')» к разделу
 * «Что делает new» урока «Модель наследования JS» — в трёх языках:
 *
 *   public/images/lessons/block-scheme-new-ru.svg
 *   public/images/lessons/block-scheme-new-eng.svg
 *   public/images/lessons/block-scheme-new-ua.svg
 *
 * Урок вставляет её ключом {{constructScheme}}: у каждого языка своя
 * картинка.
 *
 * Нотация блок-схемы: овал — начало и концы, прямоугольник — действие,
 * ромб — проверка, у каждого выхода из ромба подпись «да» / «нет». Номера —
 * те же, что у шагов в тексте урока под схемой (step_1 … step_6); у каждого
 * блока ярлык, кто работает: движок или наш код (constructWhoWorks).
 *
 * Текст переносится по словам сам: ширина строки оценивается по кеглю, а
 * высота блоков считается от числа строк. Кегль подобран под ширину, с
 * которой картинка стоит в уроке, — около 700 px: основной текст выходит
 * примерно 16 px на экране.
 *
 *     npm run scheme:new
 */
const fs = require('fs')
const path = require('path')

const DIR = path.join(__dirname, '..', 'public', 'images', 'lessons')

const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'

// ── тексты ───────────────────────────────────────────────────────────────
// `код` — моноширинным; цвет кода — по таблице CODE ниже.

const TEXT = {
  ru: {
    engine: 'движок',
    ours: 'наш код',
    yes: 'да',
    no: 'нет',
    evalName: { head: 'Движок вычисляет `User`', body: ['Ищет по имени значение — объект-функцию.'] },
    nameFound: 'Имя `User` найдено?',
    referenceError: 'Такого имени нет',
    args: { head: 'Движок вычисляет аргументы', body: ['Слева направо: `\'Ann\'`.'] },
    hasConstruct: 'Есть ли у `User` метод `[[Construct]]`?',
    typeError: '`[[Construct]]` нет',
    construct: {
      head: 'Движок выполняет `[[Construct]]`',
      body: [
        '• Создаёт пустой объект `{ }`, у которого `[[Prototype]]` с рождения ссылается на `User.prototype`.',
        '• Никакой конструктор не вызывается: объект создаёт сам движок.'
      ],
      strip: 'Object.create(User.prototype)'
    },
    call: {
      head: 'Движок вызывает `User`, `this` — новый объект',
      body: ['• Работает наш код: функция заполняет готовый объект свойствами.'],
      strip: 'this.name = \'Ann\''
    },
    returned: 'Функция вернула объект?',
    valueReturned: 'Значение выражения — этот объект',
    valueThis: 'Значение выражения — объект из шага 4 (`this`)'
  },

  eng: {
    engine: 'engine',
    ours: 'our code',
    yes: 'yes',
    no: 'no',
    evalName: { head: 'The engine evaluates `User`', body: ['Looks the name up to find its value — a function object.'] },
    nameFound: 'Is the name `User` found?',
    referenceError: 'No such name',
    args: { head: 'The engine evaluates the arguments', body: ['Left to right: `\'Ann\'`.'] },
    hasConstruct: 'Does `User` have the method `[[Construct]]`?',
    typeError: 'No `[[Construct]]`',
    construct: {
      head: 'The engine carries out `[[Construct]]`',
      body: [
        '• Makes an empty object `{ }` whose `[[Prototype]]` refers to `User.prototype` from birth.',
        '• No constructor is called: the engine makes the object itself.'
      ],
      strip: 'Object.create(User.prototype)'
    },
    call: {
      head: 'The engine calls `User`, `this` is the new object',
      body: ['• Our code works: the function fills the ready-made object with properties.'],
      strip: 'this.name = \'Ann\''
    },
    returned: 'Did the function return an object?',
    valueReturned: 'The value of the expression is that object',
    valueThis: 'The value of the expression is the object from step 4 (`this`)'
  },

  ua: {
    engine: 'движок',
    ours: 'наш код',
    yes: 'так',
    no: 'ні',
    evalName: { head: 'Движок обчислює `User`', body: ['Шукає за ім’ям значення — об’єкт-функцію.'] },
    nameFound: 'Ім’я `User` знайдено?',
    referenceError: 'Такого імені немає',
    args: { head: 'Движок обчислює аргументи', body: ['Зліва направо: `\'Ann\'`.'] },
    hasConstruct: 'Чи є в `User` метод `[[Construct]]`?',
    typeError: 'Немає `[[Construct]]`',
    construct: {
      head: 'Движок виконує `[[Construct]]`',
      body: [
        '• Створює порожній об’єкт `{ }`, у якого `[[Prototype]]` від народження посилається на `User.prototype`.',
        '• Жоден конструктор не викликається: об’єкт створює сам движок.'
      ],
      strip: 'Object.create(User.prototype)'
    },
    call: {
      head: 'Движок викликає `User`, `this` — новий об’єкт',
      body: ['• Працює наш код: функція заповнює готовий об’єкт властивостями.'],
      strip: 'this.name = \'Ann\''
    },
    returned: 'Функція повернула об’єкт?',
    valueReturned: 'Значення виразу — цей об’єкт',
    valueThis: 'Значення виразу — об’єкт із кроку 4 (`this`)'
  }
}

const CODE = {
  User: '#86efac',
  this: '#67e8f9',
  '{ }': '#67e8f9',
  __proto__: '#f0abfc'
}
const codeColour = (code) => CODE[code] || '#fde047'

const SIZE = { head: 26, body: 23, strip: 20, question: 23, label: 22, badge: 17, end: 23, endCode: 20, start: 26 }

const COLOUR = {
  cyan: { fill: 'stepCyan', stroke: '#22d3ee', badge: '#081929', number: '#67e8f9', head: '#e0f2fe', text: '#bae6fd' },
  blue: { fill: 'stepBlue', stroke: '#60a5fa', badge: '#0d1b38', number: '#93c5fd', head: '#eff6ff', text: '#bfdbfe' },
  magenta: { fill: 'stepMagenta', stroke: '#e879f9', badge: '#210d30', number: '#f5d0fe', head: '#fdf4ff', text: '#f5d0fe' },
  green: { fill: 'stepGreen', stroke: '#4ade80', badge: '#09241b', number: '#86efac', head: '#ecfdf5', text: '#bbf7d0', strip: ['#071a14', '#34d399', '#a7f3d0'] },
  yellow: { fill: 'stepYellow', stroke: '#facc15', badge: '#261d08', number: '#fef08a', head: '#fefce8', text: '#fde68a', strip: ['#1c1506', '#facc15', '#fef08a'] }
}
const YES = '#4ade80'
const NO = '#fb7185'
const FLOW = '#22d3ee'

// ── текст: разбор, оценка ширины, перенос ────────────────────────────────

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// «слова» строки: обычные и кодовые; код не переносится
const tokens = (text) => {
  const out = []
  text.split(/(`[^`]+`)/).filter(Boolean).forEach(part => {
    if (part.startsWith('`')) out.push({ code: part.slice(1, -1) })
    else part.split(/(\s+)/).filter(Boolean).forEach(w => out.push(/^\s+$/.test(w) ? { space: true } : { word: w }))
  })
  return out
}

// ширина на глаз: средняя буква без засечек ~0,56 кегля (жирная ~0,6),
// моноширинная — 0,6
const width = (t, size, bold) => t.code !== undefined
  ? t.code.length * size * 0.6
  : t.word !== undefined ? t.word.length * size * (bold ? 0.6 : 0.56) : size * 0.3

// переносится только по пробелам: «(`this`)» — одно слово, хоть внутри и код
const wrap = (text, size, max, bold = false) => {
  const words = [[]]
  for (const t of tokens(text)) {
    if (t.space) { if (words[words.length - 1].length) words.push([]) } else words[words.length - 1].push(t)
  }
  const space = { space: true }
  const lines = [[]]
  let used = 0
  for (const word of words.filter(w => w.length)) {
    const w = word.reduce((s, t) => s + width(t, size, bold), 0)
    const line = lines[lines.length - 1]
    const gap = line.length ? width(space, size, bold) : 0
    if (used + gap + w > max && line.length) {
      lines.push([...word]); used = w
    } else {
      if (line.length) line.push(space)
      line.push(...word); used += gap + w
    }
  }
  return lines
}

const tspans = (line) => line.map(t => t.space ? ' '
  : t.code !== undefined ? `<tspan class="mono" fill="${codeColour(t.code)}">${esc(t.code)}</tspan>`
    : esc(t.word)).join('')

const textLine = (line, { x, y, size, fill, bold, center }) =>
  `<text x="${x}" y="${Math.round(y)}"${center ? ' text-anchor="middle"' : ''} fill="${fill}" class="sans" font-size="${size}"${bold ? ' font-weight="700"' : ''}>${tspans(line)}</text>`

// ── фигуры ───────────────────────────────────────────────────────────────

const W = 1000
const CX = 340 // ось основного потока
const BOX_W = 540
const BOX_X = CX - BOX_W / 2
const SIDE_X = 640 // правый столбец: концы-ответвления
const SIDE_W = W - 24 - SIDE_X
const GAP = 64

// ярлык «кто работает»
const badge = (who, ours, x, y) => {
  const w = Math.round(who.length * SIZE.badge * 0.62 + 28)
  const look = ours ? { fill: '#facc15', text: '#1e1b08', stroke: '' } : { fill: '#0e2a44', text: '#7dd3fc', stroke: ' stroke="#38bdf8" stroke-width="1.5"' }
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${look.fill}"${look.stroke} />
    <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" fill="${look.text}" class="sans" font-size="${SIZE.badge}" font-weight="800">${esc(who)}</text>`
  }
}

// действие: прямоугольник с номером шага
function action (block, n, colour, who, ours, y) {
  const c = COLOUR[colour]
  const padX = 78
  const inner = BOX_W - padX - 26
  const parts = []
  let cy = 30 + SIZE.head * 0.75
  const numberY = cy
  wrap(block.head, SIZE.head, inner, true).forEach((line, j) => {
    if (j) cy += 34
    parts.push(textLine(line, { x: padX, y: cy, size: SIZE.head, fill: c.head, bold: true }))
  })
  cy += 10
  block.body.forEach(p => {
    const bullet = p.startsWith('• ')
    wrap(bullet ? p.slice(2) : p, SIZE.body, inner - (bullet ? 22 : 0)).forEach((line, j) => {
      cy += 31
      if (bullet && !j) parts.push(`<text x="${padX}" y="${Math.round(cy)}" fill="${c.text}" class="sans" font-size="${SIZE.body}">•</text>`)
      parts.push(textLine(line, { x: padX + (bullet ? 22 : 0), y: cy, size: SIZE.body, fill: c.text }))
    })
    cy += 3
  })
  if (block.strip) {
    const [bg, line, fill] = c.strip
    cy += 12
    parts.push(`<rect x="${padX}" y="${Math.round(cy)}" width="${inner}" height="42" rx="8" fill="${bg}" stroke="${line}" stroke-width="1.2" />`)
    parts.push(`<text x="${padX + inner / 2}" y="${Math.round(cy + 28)}" text-anchor="middle" fill="${fill}" class="mono" font-size="${SIZE.strip}" font-weight="600">${esc(block.strip)}</text>`)
    cy += 42
  }
  const h = Math.round(cy + 26)
  const tag = badge(who, ours, 0, 0)
  return {
    h,
    svg: `  <g transform="translate(${BOX_X}, ${y})">
    <rect width="${BOX_W}" height="${h}" rx="10" fill="url(#${c.fill})" stroke="${c.stroke}" stroke-width="2.6" filter="url(#glowSoft)" />
    <circle cx="40" cy="${Math.round(numberY - 9)}" r="21" fill="${c.badge}" stroke="${c.stroke}" stroke-width="2.2" />
    <text x="40" y="${Math.round(numberY - 1)}" text-anchor="middle" fill="${c.number}" class="mono" font-size="22" font-weight="800">${n}</text>
    ${parts.join('\n    ')}
    <g transform="translate(${BOX_W - tag.w - 18}, -14)">
    ${tag.svg}
    </g>
  </g>`
  }
}

// проверка: ромб, номер шага (если есть) — слева от него
function decision (question, n, colour, who, y) {
  const c = COLOUR[colour]
  const lines = wrap(question, SIZE.question, 250, true)
  const dw = 440
  const dh = Math.max(180, lines.length * 31 + 120)
  const cy = y + dh / 2
  const parts = []
  let ty = cy - (lines.length - 1) * 31 / 2 + SIZE.question * 0.35
  lines.forEach(line => { parts.push(textLine(line, { x: CX, y: ty, size: SIZE.question, fill: c.head, bold: true, center: true })); ty += 31 })
  const tag = badge(who, false, 0, 0)
  const left = CX - dw / 2
  const number = n
    ? `<circle cx="${left + 60}" cy="${cy}" r="21" fill="${c.badge}" stroke="${c.stroke}" stroke-width="2.2" />
  <text x="${left + 60}" y="${cy + 8}" text-anchor="middle" fill="${c.number}" class="mono" font-size="22" font-weight="800">${n}</text>`
    : ''
  return {
    h: dh,
    cy,
    right: CX + dw / 2,
    svg: `  <polygon points="${CX},${y} ${CX + dw / 2},${cy} ${CX},${y + dh} ${left},${cy}" fill="url(#${c.fill})" stroke="${c.stroke}" stroke-width="2.6" stroke-linejoin="round" filter="url(#glowSoft)" />
  ${number}
  ${parts.join('\n  ')}
  <g transform="translate(${left - tag.w + 40}, ${y + 6})">
    ${tag.svg}
  </g>`
  }
}

// конец: овал-«терминатор»
function terminal ({ text, code = [], x, w, cy, look }) {
  const inner = w - 48
  const lines = wrap(text, SIZE.end, inner, true)
  const h = Math.max(76, 28 + lines.length * 30 + code.length * 25 + (code.length ? 8 : 0) + 18)
  const y = cy - h / 2
  const parts = []
  let ty = y + 22 + SIZE.end * 0.75
  lines.forEach(line => { parts.push(textLine(line, { x: x + w / 2, y: ty, size: SIZE.end, fill: look.text, bold: true, center: true })); ty += 30 })
  ty += code.length ? 6 : 0
  code.forEach(line => {
    parts.push(`<text x="${x + w / 2}" y="${Math.round(ty - 4)}" text-anchor="middle" fill="${look.code}" class="mono" font-size="${SIZE.endCode}" font-weight="700">${esc(line)}</text>`)
    ty += 25
  })
  return {
    h,
    svg: `  <rect x="${x}" y="${Math.round(y)}" width="${w}" height="${h}" rx="${Math.min(38, h / 2)}" fill="${look.fill}" stroke="${look.stroke}" stroke-width="2.6" />
  ${parts.join('\n  ')}`
  }
}

const ERROR = { fill: 'url(#errorGrad)', stroke: NO, text: '#fecdd3', code: '#fda4af' }
const VALUE_RETURNED = { fill: 'url(#stepGreen)', stroke: YES, text: '#bbf7d0', code: '#86efac' }
const VALUE_THIS = { fill: 'url(#stepBlue)', stroke: '#38bdf8', text: '#e0f2fe', code: '#67e8f9' }

// стрелки и подписи выходов
const down = (y1, y2, colour = FLOW, label = '', labelColour = YES) =>
  `  <line x1="${CX}" y1="${y1}" x2="${CX}" y2="${y2 - 4}" stroke="${colour}" stroke-width="3" marker-end="url(#arrow${colour.slice(1)})" />` +
  (label ? `\n  <text x="${CX + 14}" y="${y1 + 30}" fill="${labelColour}" class="sans" font-size="${SIZE.label}" font-weight="800">${esc(label)}</text>` : '')

const right = (x1, cy, label, colour) =>
  `  <line x1="${x1}" y1="${cy}" x2="${SIDE_X - 4}" y2="${cy}" stroke="${colour}" stroke-width="3" marker-end="url(#arrow${colour.slice(1)})" />
  <text x="${(x1 + SIDE_X) / 2}" y="${cy - 12}" text-anchor="middle" fill="${colour}" class="sans" font-size="${SIZE.label}" font-weight="800">${esc(label)}</text>`

function build (lang) {
  const t = TEXT[lang]
  const out = []
  let y = 30

  // начало
  const startW = 300
  out.push(`  <rect x="${CX - startW / 2}" y="${y}" width="${startW}" height="60" rx="30" fill="#0e2a44" stroke="#38bdf8" stroke-width="2.6" />
  <text x="${CX}" y="${y + 38}" text-anchor="middle" fill="#fde047" class="mono" font-size="${SIZE.start}" font-weight="800">new User('Ann')</text>`)
  y += 60

  const step = (make) => {
    out.push(down(y, y + GAP))
    y += GAP
    const block = make(y)
    out.push(block.svg)
    return block
  }
  const check = (question, n, colour, outcome) => {
    out.push(down(y, y + GAP))
    y += GAP
    const d = decision(question, n, colour, t.engine, y)
    out.push(d.svg)
    out.push(right(d.right, d.cy, outcome.label, outcome.colour))
    out.push(terminal({ ...outcome.end, x: SIDE_X, w: SIDE_W, cy: d.cy }).svg)
    y += d.h
    return d
  }

  // 1. имя
  let b = step(at => action(t.evalName, 1, 'cyan', t.engine, false, at)); y += b.h
  check(t.nameFound, null, 'cyan', { label: t.no, colour: NO, end: { text: t.referenceError, code: ['ReferenceError'], look: ERROR } })
  // да — вниз, к аргументам
  out.push(down(y, y + GAP, YES, t.yes, YES)); y += GAP
  b = action(t.args, 2, 'blue', t.engine, false, y); out.push(b.svg); y += b.h

  // 3. [[Construct]]
  check(t.hasConstruct, 3, 'magenta', { label: t.no, colour: NO, end: { text: t.typeError, code: ['TypeError:', 'User is not a constructor'], look: ERROR } })
  out.push(down(y, y + GAP, YES, t.yes, YES)); y += GAP
  b = action(t.construct, 4, 'green', t.engine, false, y); out.push(b.svg); y += b.h

  // 5. наш код
  b = step(at => action(t.call, 5, 'yellow', t.ours, true, at)); y += b.h

  // 6. что вернула функция
  check(t.returned, 6, 'cyan', { label: t.yes, colour: YES, end: { text: t.valueReturned, look: VALUE_RETURNED } })
  out.push(down(y, y + GAP, '#38bdf8', t.no, '#7dd3fc')); y += GAP
  const last = terminal({ text: t.valueThis, x: BOX_X, w: BOX_W, cy: 0, look: VALUE_THIS })
  out.push(terminal({ text: t.valueThis, x: BOX_X, w: BOX_W, cy: y + last.h / 2, look: VALUE_THIS }).svg)
  y += last.h

  const H = Math.round(y + 30)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%">
  <!-- Сгенерировано tools/block-scheme-new.js — правьте там. -->
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#060b17" />
      <stop offset="50%" stop-color="#0b152b" />
      <stop offset="100%" stop-color="#060b17" />
    </linearGradient>
    <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#182b4d" stroke-width="1" opacity="0.5" />
      <circle cx="0" cy="0" r="1.2" fill="#2b4e80" opacity="0.55" />
    </pattern>
    <linearGradient id="stepCyan" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0c263d" /><stop offset="100%" stop-color="#113859" /></linearGradient>
    <linearGradient id="stepBlue" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#112347" /><stop offset="100%" stop-color="#193366" /></linearGradient>
    <linearGradient id="stepMagenta" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#2b123d" /><stop offset="100%" stop-color="#3d1857" /></linearGradient>
    <linearGradient id="stepGreen" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0d2e24" /><stop offset="100%" stop-color="#144536" /></linearGradient>
    <linearGradient id="stepYellow" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#2e240c" /><stop offset="100%" stop-color="#453512" /></linearGradient>
    <linearGradient id="errorGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#3b0d19" /><stop offset="100%" stop-color="#571224" /></linearGradient>
    <filter id="glowSoft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3.5" result="blur" />
      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
${[FLOW, YES, NO, '#38bdf8'].map(fill => `    <marker id="arrow${fill.slice(1)}" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 1 2 L 10 6 L 1 10 z" fill="${fill}" />
    </marker>`).join('\n')}
  </defs>

  <style>
    .mono { font-family: ${MONO}; }
    .sans { font-family: ${SANS}; }
  </style>

  <rect width="${W}" height="${H}" fill="url(#bgGrad)" />
  <rect width="${W}" height="${H}" fill="url(#gridPattern)" />

${out.join('\n')}
</svg>
`
}

for (const lang of Object.keys(TEXT)) {
  const svg = build(lang)
  const file = path.join(DIR, `block-scheme-new-${lang}.svg`)
  fs.writeFileSync(file, svg, 'utf8')
  console.log(`${path.relative(process.cwd(), file)}: ${svg.match(/viewBox="0 0 (\d+ \d+)"/)[1].replace(' ', '×')}`)
}
