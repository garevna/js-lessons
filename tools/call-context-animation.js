/**
 * Рисует public/images/lessons/call-context.svg — анимацию к разделу this
 * урока «Модель наследования JS»: как функция получает ссылку на контекст
 * вызова и по ней меняет свойство объекта.
 *
 * Движок вычисляет выражение user.setName('Ann'), и на каждом шаге видно,
 * кто работает:
 *
 *   1. движок читает свойство setName объекта user — в нём ссылка на
 *      функцию: функция живёт отдельно, объект хранит только ссылку;
 *   2. движок создаёт для этого вызова Lexical Environment: в нём аргумент
 *      newName и this — ссылка на объект, стоящий слева от точки;
 *   3. движок запускает код функции;
 *   4. функция выполняет this.name = newName: значение идёт по ссылке this
 *      прямо в объект, и свойство name меняется.
 *
 * Подписи — только код и термин Lexical Environment: они одинаковы на всех
 * трёх языках урока.
 *
 *     npm run animation:this
 */
const fs = require('fs')
const path = require('path')
const kit = require('./animation-kit')

const CYCLE = 16
const HOLD = 14.6 // всё показано; дальше — растворение
const GONE = 15.4 // пусто до конца круга, и всё сначала
const STILL = 12.5 // кадр для prefers-reduced-motion: всё уже на месте

const OUT = path.join(__dirname, '..', 'public', 'images', 'lessons', 'call-context.svg')

const { keyframes, appear, draw, tr } = kit.timeline({ cycle: CYCLE, hold: HOLD, gone: GONE })

// ── геометрия ────────────────────────────────────────────────────────────

const ENGINE = [600, 390]
const FN = [980, 270]
const LE = [980, 515] // центр Lexical Environment
const NAME = [178, 288] // свойство name внутри объекта
const ARG = [LE[0] + 93, LE[1] + 45] // 'Ann' в строке newName
const DOT = [LE[0] + 120, LE[1] + 2] // ячейка this

// ссылка this: из ячейки — под всеми фигурами — к краю объекта
const THIS_TIP = [418, 524]
const THIS_C2 = [480, 650]
const thisHead = kit.arrowHead(THIS_C2, THIS_TIP)
const thisSegments = [
  [DOT, [1200, 560], [1170, 662], [960, 655]],
  [[960, 655], [760, 648], THIS_C2, thisHead.end.split(' ').map(Number)]
]
const thisPath = `M ${DOT.join(' ')} C 1200 560, 1170 662, 960 655 C 760 648, ${THIS_C2.join(' ')}, ${thisHead.end}`

// ссылка в методе setName: от прямоугольника метода к функции, поверх движка
const REF_TIP = [884, 244]
const REF_C2 = [760, 168]
const refHead = kit.arrowHead(REF_C2, REF_TIP)
const refPath = `M 325 408 C 430 200, ${REF_C2.join(' ')}, ${refHead.end}`

// точки на кривой Безье — чтобы значение ехало вдоль ссылки this
const bezier = ([p0, p1, p2, p3], t) => [0, 1].map(i =>
  (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t ** 2 * p2[i] + t ** 3 * p3[i])

const fine = thisSegments.flatMap((segment, k) =>
  Array.from({ length: 101 }, (_, j) => bezier(segment, j / 100)).slice(k ? 1 : 0))
const lengths = fine.map((p, j) => j ? Math.hypot(p[0] - fine[j - 1][0], p[1] - fine[j - 1][1]) : 0)
const total = lengths.reduce((s, l) => s + l, 0)
const THIS_LENGTH = Math.ceil(total / 10) * 10 + 20

// равные отрезки пути: N точек от ячейки this до края объекта
const along = (n) => {
  const out = []
  let run = 0
  let j = 0
  for (let k = 1; k <= n; k++) {
    const want = total * k / n
    while (j < fine.length - 1 && run + lengths[j + 1] < want) run += lengths[++j]
    out.push(fine[Math.min(j + 1, fine.length - 1)].map(v => Math.round(v)))
  }
  return out
}

// ── расписание ───────────────────────────────────────────────────────────

const RIDE_FROM = 9.55
const RIDE_TO = 10.55
const ride = along(12).map((p, k, all) => [RIDE_FROM + (RIDE_TO - RIDE_FROM) * (k + 1) / all.length, p])

const css = [
  // актёры на сцене с самого начала
  appear('actor', 0, 0.5),

  // 0. выражение, которое вычисляет движок
  appear('code', 0.8, 1.3),
  keyframes('pupils', [
    [0, 'transform: translate(0px, 0px)'],
    [1.5, 'transform: translate(0px, 0px)'],
    [1.8, 'transform: translate(-3px, -8px)'],
    [3.4, 'transform: translate(-3px, -8px)'],
    [3.7, 'transform: translate(6px, 2px)'],
    [8.6, 'transform: translate(6px, 2px)'],
    [9.0, 'transform: translate(-7px, 0px)'],
    [11.4, 'transform: translate(-7px, 0px)'],
    [11.8, 'transform: translate(0px, 0px)'],
    [CYCLE, 'transform: translate(0px, 0px)']
  ]),

  // 1. свойство setName: в нём ссылка на функцию
  keyframes('codeMethod', [[0, 'fill: #e2e8f0'], [2.2, 'fill: #e2e8f0'], [2.4, 'fill: #f0abfc'], [GONE, 'fill: #f0abfc'], [CYCLE, 'fill: #e2e8f0']]),
  appear('methodHot', 2.3, 2.6),
  appear('ref', 2.6, 3.0),
  keyframes('fnBounce', [
    [0, 'transform: scale(1)'],
    [3.0, 'transform: scale(1)'],
    [3.15, 'transform: scale(1.1)'],
    [3.3, 'transform: scale(0.96)'],
    [3.45, 'transform: scale(1)'],
    [CYCLE, 'transform: scale(1)']
  ]),

  // 2. движок создаёт Lexical Environment
  keyframes('engine', [
    [0, 'transform: rotate(0deg)'],
    [3.9, 'transform: rotate(0deg)'],
    [4.0, 'transform: rotate(-5deg)'],
    [4.1, 'transform: rotate(5deg)'],
    [4.2, 'transform: rotate(-2deg)'],
    [4.3, 'transform: rotate(0deg)'],
    [7.7, 'transform: rotate(0deg)'],
    [7.8, 'transform: rotate(6deg)'],
    [7.95, 'transform: rotate(-3deg)'],
    [8.1, 'transform: rotate(0deg)'],
    [CYCLE, 'transform: rotate(0deg)']
  ]),
  keyframes('le', [
    [0, `opacity: 0; ${tr(...ENGINE, '0.2')}`],
    [4.05, `opacity: 0; ${tr(...ENGINE, '0.2')}`],
    [4.1, `opacity: 1; ${tr(...ENGINE, '0.2')}`],
    [4.75, `opacity: 1; ${tr(LE[0], LE[1] - 14, '1.05')}`],
    [4.95, `opacity: 1; ${tr(...LE, '0.98')}`],
    [5.05, `opacity: 1; ${tr(...LE)}`],
    [HOLD, `opacity: 1; ${tr(...LE)}`],
    [GONE, `opacity: 0; ${tr(...LE)}`],
    [CYCLE, `opacity: 0; ${tr(...ENGINE, '0.2')}`]
  ]),
  appear('leLink', 4.9, 5.1),
  keyframes('argIn', [
    [0, 'opacity: 0; transform: scale(0.3)'],
    [5.15, 'opacity: 0; transform: scale(0.3)'],
    [5.35, 'opacity: 1; transform: scale(1.15)'],
    [5.5, 'opacity: 1; transform: scale(1)'],
    [HOLD, 'opacity: 1; transform: scale(1)'],
    [GONE, 'opacity: 0; transform: scale(1)'],
    [CYCLE, 'opacity: 0; transform: scale(0.3)']
  ]),

  // this — ссылка на объект слева от точки
  keyframes('codeUser', [[0, 'fill: #e2e8f0'], [5.8, 'fill: #e2e8f0'], [6.0, 'fill: #fbbf24'], [GONE, 'fill: #fbbf24'], [CYCLE, 'fill: #e2e8f0']]),
  keyframes('thisDot', [
    [0, 'opacity: 0; transform: scale(0)'],
    [6.0, 'opacity: 0; transform: scale(0)'],
    [6.15, 'opacity: 1; transform: scale(1.5)'],
    [6.3, 'opacity: 1; transform: scale(1)'],
    [HOLD, 'opacity: 1; transform: scale(1)'],
    [GONE, 'opacity: 0; transform: scale(1)'],
    [CYCLE, 'opacity: 0; transform: scale(0)']
  ]),
  draw('thisLine', 6.25, 7.15, THIS_LENGTH),
  appear('thisHead', 7.1, 7.15),
  keyframes('objFlash', [[0, 'opacity: 0'], [7.15, 'opacity: 0'], [7.25, 'opacity: 1'], [7.8, 'opacity: 0'], [CYCLE, 'opacity: 0']]),

  // 3. движок запускает код функции
  keyframes('play', [
    [0, `opacity: 0; ${tr(ENGINE[0], 320, '0.4')}`],
    [7.75, `opacity: 0; ${tr(ENGINE[0], 320, '0.4')}`],
    [7.8, `opacity: 1; ${tr(ENGINE[0], 320, '0.5')}`],
    [8.3, `opacity: 1; ${tr(925, 255, '1.1')}`],
    [8.45, `opacity: 0; ${tr(945, 262, '1.6')}`],
    [CYCLE, `opacity: 0; ${tr(ENGINE[0], 320, '0.4')}`]
  ]),
  // шестерёнка еле крутится, а пока функция работает — во весь дух;
  // за круг набегает число оборотов, кратное шагу зубцов, и шва не видно
  keyframes('gear', [
    [0, 'transform: rotate(0deg)'],
    [8.4, 'transform: rotate(40deg)'],
    [8.6, 'transform: rotate(55deg)'],
    [11.2, 'transform: rotate(925deg)'],
    [CYCLE, 'transform: rotate(945deg)']
  ]),
  appear('bubble', 8.5, 8.8),

  // 4. this.name = newName: значение едет по ссылке this в объект
  keyframes('bubbleThis', [[0, 'fill: #f5d0fe'], [9.1, 'fill: #f5d0fe'], [9.3, 'fill: #fbbf24'], [GONE, 'fill: #fbbf24'], [CYCLE, 'fill: #f5d0fe']]),
  keyframes('thisHot', [[0, 'opacity: 0'], [9.2, 'opacity: 0'], [9.45, 'opacity: 0.85'], [10.6, 'opacity: 0.85'], [11.1, 'opacity: 0'], [CYCLE, 'opacity: 0']]),
  keyframes('chip', [
    [0, `opacity: 0; ${tr(...ARG)}`],
    [9.35, `opacity: 0; ${tr(...ARG)}`],
    [9.4, `opacity: 1; ${tr(...ARG)}`],
    [RIDE_FROM, `opacity: 1; ${tr(...DOT, '0.9')}`],
    ...ride.map(([t, p]) => [t, `opacity: 1; ${tr(...p, '0.9')}`]),
    [10.85, `opacity: 1; ${tr(...NAME, '1.12')}`],
    [10.95, `opacity: 1; ${tr(...NAME)}`],
    [11.05, `opacity: 0; ${tr(...NAME)}`],
    [CYCLE, `opacity: 0; ${tr(...ARG)}`]
  ]),
  keyframes('oldValue', [[0, 'opacity: 0'], [0.5, 'opacity: 1'], [10.7, 'opacity: 1'], [10.85, 'opacity: 0'], [CYCLE, 'opacity: 0']]),
  appear('newValue', 10.9, 11.05),
  keyframes('nameFlash', [[0, 'opacity: 0'], [10.8, 'opacity: 0'], [10.95, 'opacity: 1'], [11.7, 'opacity: 0'], [CYCLE, 'opacity: 0']])
].join('\n\n')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="100%" height="100%">
  <!-- Сгенерировано tools/call-context-animation.js — правьте там. -->
  <style>
${kit.baseStyle(CYCLE)}
${kit.actorStyle}
    .actor { animation-name: actor; }
    .code { animation-name: code; }
    .codeMethod { animation-name: codeMethod; }
    .codeUser { animation-name: codeUser; }
    .methodHot { animation-name: methodHot; }
    .ref { animation-name: ref; }
    .fnBounce { animation-name: fnBounce; transform-box: fill-box; transform-origin: center; }
    .le { animation-name: le; transform-box: fill-box; transform-origin: center; }
    .leLink { animation-name: leLink; }
    .argIn { animation-name: argIn; transform-box: fill-box; transform-origin: center; }
    .thisDot { animation-name: thisDot; transform-box: fill-box; transform-origin: center; }
    .thisLine { animation-name: thisLine; stroke-dasharray: ${THIS_LENGTH}; }
    .thisHead { animation-name: thisHead; }
    .thisHot { animation-name: thisHot; }
    .objFlash { animation-name: objFlash; }
    .play { animation-name: play; transform-box: fill-box; transform-origin: center; }
    .bubble { animation-name: bubble; }
    .bubbleThis { animation-name: bubbleThis; }
    .chip { animation-name: chip; animation-timing-function: linear; transform-box: fill-box; transform-origin: center; }
    .oldValue { animation-name: oldValue; }
    .newValue { animation-name: newValue; }
    .nameFlash { animation-name: nameFlash; }

${kit.reducedMotion(STILL)}

${css}
  </style>

  <defs>
${kit.defs}
  </defs>

${kit.backdrop(1200, 680)}

  <!-- выражение, которое вычисляет движок -->
  <g class="a code">
    <rect x="330" y="26" width="420" height="64" rx="14" fill="#0d1a30" stroke="#38bdf8" stroke-width="2" />
    <text x="540" y="69" text-anchor="middle" fill="#e2e8f0" class="mono" font-size="30" font-weight="800"><tspan class="a codeUser">user</tspan>.<tspan class="a codeMethod">setName</tspan>(<tspan fill="#86efac">'Ann'</tspan>)</text>
  </g>

  <!-- объект user: свойства — кружки, методы — прямоугольники -->
  <g class="a actor">
    <text x="230" y="172" text-anchor="middle" fill="#fde68a" class="mono" font-size="28" font-weight="800">user</text>
    <rect x="50" y="190" width="360" height="370" rx="40" fill="url(#objGrad)" stroke="#22d3ee" stroke-width="4.5" filter="url(#glow)" />
    <text x="86" y="412" text-anchor="middle" fill="#67e8f9" class="mono" font-size="110" font-weight="700">{</text>
    <text x="374" y="412" text-anchor="middle" fill="#67e8f9" class="mono" font-size="110" font-weight="700">}</text>

    <circle cx="${NAME[0]}" cy="${NAME[1]}" r="46" fill="#0f293a" stroke="#38bdf8" stroke-width="3" />
    <text x="${NAME[0]}" y="${NAME[1] + 64}" text-anchor="middle" fill="#bae6fd" class="mono" font-size="22" font-weight="700">name</text>
    <circle cx="282" cy="288" r="46" fill="#0f293a" stroke="#38bdf8" stroke-width="3" />
    <text x="282" y="296" text-anchor="middle" fill="#c4b5fd" class="mono" font-size="24" font-weight="800">25</text>
    <text x="282" y="352" text-anchor="middle" fill="#bae6fd" class="mono" font-size="22" font-weight="700">age</text>

    <rect x="135" y="386" width="190" height="46" rx="10" fill="#2b1738" stroke="#e879f9" stroke-width="3" />
    <text x="230" y="416" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="22" font-weight="700">setName</text>
    <rect x="135" y="448" width="190" height="46" rx="10" fill="#2b1738" stroke="#e879f9" stroke-width="3" />
    <text x="230" y="478" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="22" font-weight="700">getName</text>
  </g>
  <text class="a oldValue mono" x="${NAME[0]}" y="${NAME[1] + 8}" text-anchor="middle" fill="#86efac" font-size="22" font-weight="800">'Bob'</text>
  <text class="a newValue mono" x="${NAME[0]}" y="${NAME[1] + 8}" text-anchor="middle" fill="#86efac" font-size="22" font-weight="800">'Ann'</text>
  <circle class="a nameFlash" cx="${NAME[0]}" cy="${NAME[1]}" r="50" fill="none" stroke="#fbbf24" stroke-width="5" filter="url(#glow)" />
  <rect class="a objFlash" x="50" y="190" width="360" height="370" rx="40" fill="none" stroke="#fbbf24" stroke-width="6" filter="url(#glow)" />
  <rect class="a methodHot" x="135" y="386" width="190" height="46" rx="10" fill="none" stroke="#f0abfc" stroke-width="5" filter="url(#glow)" />

  <!-- в методе — только ссылка на функцию -->
  <path class="a ref" d="${refPath}" fill="none" stroke="#e879f9" stroke-width="3.5" stroke-dasharray="11 9" stroke-linecap="round" />
  <polygon class="a ref" points="${kit.HEAD}" fill="#e879f9" transform="${refHead.transform}" />

  <!-- функция setName -->
  <g class="a actor">
    <g transform="translate(${FN.join(', ')})">
      <g class="a fnBounce">
${kit.fnFace('setName')}
      </g>
    </g>
  </g>

  <!-- движок -->
  <g class="a actor">
${kit.engine({ x: ENGINE[0], y: ENGINE[1] })}
  </g>

  <!-- Lexical Environment вызова: при функции, пока она работает -->
  <line class="a leLink" x1="${FN[0]}" y1="${FN[1] + 102}" x2="${LE[0]}" y2="${LE[1] - 76}" stroke="#a78bfa" stroke-width="3" stroke-dasharray="6 6" />
  <g class="a le">
    <rect x="-150" y="-75" width="300" height="150" rx="16" fill="#120f26" stroke="#a78bfa" stroke-width="3.5" filter="url(#glow)" />
    <text y="-42" text-anchor="middle" fill="#c4b5fd" class="mono" font-size="22" font-weight="800">Lexical Environment</text>
    <line x1="-130" y1="-30" x2="130" y2="-30" stroke="#3b2f6b" stroke-width="2" />
    <text x="-128" y="11" fill="#fde68a" class="mono" font-size="24" font-weight="800">this</text>
    <circle cx="120" cy="2" r="11" fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-dasharray="4 4" />
    <circle class="a thisDot" cx="120" cy="2" r="11" fill="#fbbf24" />
    <text x="-128" y="53" fill="#e2e8f0" class="mono" font-size="24" font-weight="700">newName</text>
    <g class="a argIn">
      <rect x="52" y="28" width="82" height="34" rx="8" fill="#0f2a1d" stroke="#4ade80" stroke-width="2" />
      <text x="93" y="52" text-anchor="middle" fill="#86efac" class="mono" font-size="21" font-weight="800">'Ann'</text>
    </g>
  </g>

  <!-- this: ссылка из Lexical Environment на объект -->
  <path class="a thisLine" d="${thisPath}" fill="none" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round" filter="url(#glow)" />
  <path class="a thisHot" d="${thisPath}" fill="none" stroke="#fef3c7" stroke-width="9" stroke-linecap="round" filter="url(#glow)" />
  <polygon class="a thisHead" points="${kit.HEAD}" fill="#fbbf24" transform="${thisHead.transform}" />

  <!-- функция говорит, что делает -->
  <g class="a bubble">
    <path d="M 804 30 H 1156 Q 1170 30 1170 44 V 80 Q 1170 94 1156 94 H 912 L 888 120 L 890 94 H 804 Q 790 94 790 80 V 44 Q 790 30 804 30 Z" fill="#1a1030" stroke="#e879f9" stroke-width="2" />
    <text x="980" y="72" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="25" font-weight="800"><tspan class="a bubbleThis">this</tspan>.name = newName</text>
  </g>

  <!-- движок запускает функцию -->
  <g class="a play">
    <circle r="26" fill="#16a34a" stroke="#bbf7d0" stroke-width="3" filter="url(#glow)" />
    <polygon points="-8,-12 -8,12 13,0" fill="#f0fdf4" />
  </g>

  <!-- значение едет по ссылке this -->
  <g class="a chip">
    <rect x="-41" y="-17" width="82" height="34" rx="8" fill="#0f2a1d" stroke="#4ade80" stroke-width="2" />
    <text y="7" text-anchor="middle" fill="#86efac" class="mono" font-size="21" font-weight="800">'Ann'</text>
  </g>
</svg>
`

fs.writeFileSync(OUT, svg, 'utf8')
console.log(`${path.relative(process.cwd(), OUT)}: ${Math.round(svg.length / 1024)} KB, цикл ${CYCLE} с, this — ${Math.round(total)} px`)
