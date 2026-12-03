/**
 * Рисует public/images/lessons/constructor.svg — анимацию к уроку «Модель
 * наследования JS»: что делает движок, вычисляя new User().
 *
 * Сценарий — по шагам из раздела «Что делает new», и на каждом видно, кто
 * работает:
 *
 *   1. new падает движку на голову — так начинается вычисление выражения;
 *   2. появляется функция User, и при ней с рождения её User.prototype;
 *   3. движок создаёт пустой объект { } — сам, никого не вызывая;
 *   4. движок прикручивает к объекту ссылку [[Prototype]] на User.prototype;
 *   5. движок запускает User, и this внутри неё — этот объект: функция
 *      наполняет его собственными свойствами;
 *   6. объект становится значением выражения — его получает user.
 *
 * Подписи — только код: он одинаков на всех трёх языках урока.
 *
 * Цикл, а не один проигрыш: картинка грузится вместе со страницей, задолго
 * до того, как читатель до неё долистает, и одноразовая анимация показала
 * бы ему уже готовый итог. С prefers-reduced-motion анимация стоит на
 * финальном кадре.
 *
 * Расписание — в секундах, проценты внутри @keyframes считаются отсюда:
 * править время по столбцу процентов руками — дело безнадёжное.
 *
 *     npm run animation:construct
 */
const fs = require('fs')
const path = require('path')
const kit = require('./animation-kit')

const CYCLE = 16
const HOLD = 14.6 // всё показано; дальше — растворение
const GONE = 15.4 // пусто до конца круга, и всё сначала
const STILL = 12 // кадр для prefers-reduced-motion: всё уже на месте

const OUT = path.join(__dirname, '..', 'public', 'images', 'lessons', 'constructor.svg')

const { keyframes, appear, draw, tr } = kit.timeline({ cycle: CYCLE, hold: HOLD, gone: GONE })

const css = [
  // 1. new падает на голову и остаётся шапкой
  keyframes('orb', [
    [0, `opacity: 0; ${tr(600, -80)}`],
    [0.3, `opacity: 1; ${tr(600, -80)}`],
    [0.75, `opacity: 1; ${tr(600, 70)}`],
    [1.05, `opacity: 1; ${tr(600, 230, '1.14, 0.84')}`],
    [1.25, `opacity: 1; ${tr(600, 178, '0.94, 1.06')}`],
    [1.5, `opacity: 1; ${tr(600, 230, '1.05, 0.95')}`],
    [1.65, `opacity: 1; ${tr(600, 228)}`],
    [HOLD, `opacity: 1; ${tr(600, 228)}`],
    [GONE, `opacity: 0; ${tr(600, 228)}`],
    [CYCLE, `opacity: 0; ${tr(600, -80)}`]
  ]),

  // движок сплющивается от удара, а потом вздрагивает, выдавая объект
  keyframes('engine', [
    [0, 'transform: rotate(0deg) scale(1, 1)'],
    [1.05, 'transform: rotate(0deg) scale(1, 1)'],
    [1.15, 'transform: rotate(0deg) scale(1.08, 0.88)'],
    [1.35, 'transform: rotate(0deg) scale(0.96, 1.05)'],
    [1.55, 'transform: rotate(0deg) scale(1, 1)'],
    [4.1, 'transform: rotate(0deg) scale(1, 1)'],
    [4.2, 'transform: rotate(-5deg) scale(1, 1)'],
    [4.3, 'transform: rotate(5deg) scale(1, 1)'],
    [4.4, 'transform: rotate(-2deg) scale(1, 1)'],
    [4.5, 'transform: rotate(0deg) scale(1, 1)'],
    [CYCLE, 'transform: rotate(0deg) scale(1, 1)']
  ]),
  keyframes('eyes', [[0, 'opacity: 1'], [1.05, 'opacity: 1'], [1.1, 'opacity: 0'], [2.4, 'opacity: 0'], [2.45, 'opacity: 1'], [CYCLE, 'opacity: 1']]),
  keyframes('dizzy', [[0, 'opacity: 0'], [1.05, 'opacity: 0'], [1.1, 'opacity: 1'], [2.4, 'opacity: 1'], [2.45, 'opacity: 0'], [CYCLE, 'opacity: 0']]),

  // 2. функция въезжает, и её prototype — при ней
  keyframes('fn', [
    [0, `opacity: 0; ${tr(-160, 330)}`],
    [2.4, `opacity: 1; ${tr(-160, 330)}`],
    [2.9, `opacity: 1; ${tr(228, 330)}`],
    [3.05, `opacity: 1; ${tr(202, 330)}`],
    [3.2, `opacity: 1; ${tr(210, 330)}`],
    [HOLD, `opacity: 1; ${tr(210, 330)}`],
    [GONE, `opacity: 0; ${tr(210, 330)}`],
    [CYCLE, `opacity: 0; ${tr(-160, 330)}`]
  ]),
  // шестерёнка крутится всегда, а пока функция работает — во весь дух;
  // за круг набегает число оборотов, кратное шагу зубцов, и шва не видно
  keyframes('gear', [
    [0, 'transform: rotate(0deg)'],
    [7.9, 'transform: rotate(45deg)'],
    [8.1, 'transform: rotate(60deg)'],
    [10.9, 'transform: rotate(945deg)'],
    [CYCLE, 'transform: rotate(990deg)']
  ]),
  keyframes('proto', [
    [0, 'opacity: 0; transform: scale(0.3)'],
    [3.3, 'opacity: 0; transform: scale(0.3)'],
    [3.6, 'opacity: 1; transform: scale(1.08)'],
    [3.75, 'opacity: 1; transform: scale(1)'],
    [HOLD, 'opacity: 1; transform: scale(1)'],
    [GONE, 'opacity: 0; transform: scale(1)'],
    [CYCLE, 'opacity: 0; transform: scale(0.3)']
  ]),
  draw('protoLine', 3.35, 3.7, 120),
  appear('protoHead', 3.65, 3.7),
  appear('protoLabel', 3.6, 3.85),

  // 3. движок выдаёт пустой объект
  keyframes('object', [
    [0, `opacity: 0; ${tr(600, 360, '0.2')}`],
    [4.35, `opacity: 0; ${tr(600, 360, '0.2')}`],
    [4.4, `opacity: 1; ${tr(600, 360, '0.2')}`],
    [5.0, `opacity: 1; ${tr(976, 330, '1.08')}`],
    [5.2, `opacity: 1; ${tr(958, 330, '0.97')}`],
    [5.35, `opacity: 1; ${tr(960, 330)}`],
    [10.8, `opacity: 1; ${tr(960, 330)}`],
    [11.0, `opacity: 1; ${tr(960, 330, '1.06')}`],
    [11.2, `opacity: 1; ${tr(960, 330)}`],
    [HOLD, `opacity: 1; ${tr(960, 330)}`],
    [GONE, `opacity: 0; ${tr(960, 330)}`],
    [CYCLE, `opacity: 0; ${tr(600, 360, '0.2')}`]
  ]),

  // 4. движок прикручивает ссылку [[Prototype]]
  keyframes('slot', [
    [0, 'opacity: 0; transform: scale(0)'],
    [5.55, 'opacity: 0; transform: scale(0)'],
    [5.7, 'opacity: 1; transform: scale(1.4)'],
    [5.85, 'opacity: 1; transform: scale(1)'],
    [HOLD, 'opacity: 1; transform: scale(1)'],
    [GONE, 'opacity: 0; transform: scale(1)'],
    [CYCLE, 'opacity: 0; transform: scale(0)']
  ]),
  keyframes('wrench', [
    [0, 'opacity: 0; transform: rotate(0deg)'],
    [5.5, 'opacity: 0; transform: rotate(0deg)'],
    [5.6, 'opacity: 1; transform: rotate(0deg)'],
    [5.8, 'opacity: 1; transform: rotate(-40deg)'],
    [6.0, 'opacity: 1; transform: rotate(20deg)'],
    [6.2, 'opacity: 1; transform: rotate(-40deg)'],
    [6.4, 'opacity: 1; transform: rotate(20deg)'],
    [6.6, 'opacity: 1; transform: rotate(-40deg)'],
    [6.8, 'opacity: 1; transform: rotate(0deg)'],
    [7.0, 'opacity: 0; transform: rotate(0deg)'],
    [CYCLE, 'opacity: 0; transform: rotate(0deg)']
  ]),
  draw('link', 5.9, 6.9, 720),
  appear('linkHead', 6.85, 6.9),
  appear('linkLabel', 6.8, 7.05),

  // 5. движок запускает User, this — этот объект; свойства летят по дуге
  draw('thisArc', 7.6, 8.3, 900),
  appear('thisHead', 8.25, 8.3),
  appear('thisLabel', 8.15, 8.4),
  keyframes('propName', [
    [0, `opacity: 0; ${tr(282, 266, '0.4')}`],
    [8.5, `opacity: 0; ${tr(282, 266, '0.4')}`],
    [8.55, `opacity: 1; ${tr(282, 266, '0.4')}`],
    [8.95, `opacity: 1; ${tr(596, 116, '0.8')}`],
    [9.35, `opacity: 1; ${tr(923, 345, '1.18')}`],
    [9.5, `opacity: 1; ${tr(923, 345)}`],
    [HOLD, `opacity: 1; ${tr(923, 345)}`],
    [GONE, `opacity: 0; ${tr(923, 345)}`],
    [CYCLE, `opacity: 0; ${tr(282, 266, '0.4')}`]
  ]),
  keyframes('propAge', [
    [0, `opacity: 0; ${tr(282, 266, '0.4')}`],
    [9.4, `opacity: 0; ${tr(282, 266, '0.4')}`],
    [9.45, `opacity: 1; ${tr(282, 266, '0.4')}`],
    [9.85, `opacity: 1; ${tr(596, 116, '0.8')}`],
    [10.25, `opacity: 1; ${tr(1003, 345, '1.18')}`],
    [10.4, `opacity: 1; ${tr(1003, 345)}`],
    [HOLD, `opacity: 1; ${tr(1003, 345)}`],
    [GONE, `opacity: 0; ${tr(1003, 345)}`],
    [CYCLE, `opacity: 0; ${tr(282, 266, '0.4')}`]
  ]),

  // 6. значение выражения получает user
  appear('tag', 10.8, 11.2)
].join('\n\n')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 680" width="100%" height="100%">
  <!-- Сгенерировано tools/constructor-animation.js — правьте там. -->
  <style>
${kit.baseStyle(CYCLE)}
${kit.actorStyle}
    .orb { animation-name: orb; transform-box: fill-box; transform-origin: 50% 100%; }
    .fn { animation-name: fn; }
    .proto { animation-name: proto; transform-box: fill-box; transform-origin: center; }
    .protoLine { animation-name: protoLine; stroke-dasharray: 120; }
    .protoHead { animation-name: protoHead; }
    .protoLabel { animation-name: protoLabel; }
    .linkHead { animation-name: linkHead; }
    .thisHead { animation-name: thisHead; }
    .object { animation-name: object; transform-box: fill-box; transform-origin: center; }
    .slot { animation-name: slot; transform-box: fill-box; transform-origin: center; }
    .wrench { animation-name: wrench; transform-box: view-box; transform-origin: 893px 423px; }
    .link { animation-name: link; stroke-dasharray: 720; }
    .linkLabel { animation-name: linkLabel; }
    .thisArc { animation-name: thisArc; stroke-dasharray: 900; }
    .thisLabel { animation-name: thisLabel; }
    .propName { animation-name: propName; transform-box: fill-box; transform-origin: center; }
    .propAge { animation-name: propAge; transform-box: fill-box; transform-origin: center; }
    .tag { animation-name: tag; }

${kit.reducedMotion(STILL)}

${css}
  </style>

  <defs>
${kit.defs}
  </defs>

${kit.backdrop(1200, 680)}

  <!-- линии — под фигурами: они выходят из-под краёв. Наконечники —
       отдельные треугольники: маркер на конце пунктира виден и тогда,
       когда сама линия ещё не прорисована. -->
  <path class="a protoLine" d="M 210 432 L 210 532" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round" filter="url(#glow)" />
  <polygon class="a protoHead" points="0,0 -18,-10 -18,10" fill="#22d3ee" transform="translate(210 546) rotate(90)" />
  <path class="a link" d="M 893 423 C 800 560, 520 612, 346 592" fill="none" stroke="#e879f9" stroke-width="5" stroke-linecap="round" filter="url(#glow)" />
  <polygon class="a linkHead" points="0,0 -18,-10 -18,10" fill="#e879f9" transform="translate(332 590) rotate(186.7)" />
  <path class="a thisArc" d="M 282 266 C 360 70, 820 50, 896 192" fill="none" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round" filter="url(#glow)" />
  <polygon class="a thisHead" points="0,0 -18,-10 -18,10" fill="#fbbf24" transform="translate(904 208) rotate(61.8)" />

  <!-- User.prototype: при функции с рождения -->
  <g transform="translate(210, 580)">
    <g class="a proto">
      <rect x="-120" y="-34" width="240" height="68" rx="14" fill="url(#protoGrad)" stroke="#4ade80" stroke-width="4" filter="url(#glow)" />
      <text y="9" text-anchor="middle" fill="#86efac" class="mono" font-size="23" font-weight="700">User.prototype</text>
    </g>
  </g>
  <text class="a protoLabel mono" x="226" y="498" fill="#67e8f9" font-size="21" font-weight="700">prototype</text>

  <!-- функция User: шестерёнка с глазами и ƒ на груди -->
  <g class="a fn">
${kit.fnFace('User')}
  </g>

  <!-- движок -->
${kit.engine({ x: 600, y: 360, dizzy: true })}

  <!-- объект: сначала пустой -->
  <g class="a object">
    <circle r="122" fill="url(#objGrad)" stroke="#22d3ee" stroke-width="4.5" filter="url(#glow)" />
    <text x="-97" y="30" text-anchor="middle" fill="#67e8f9" class="mono" font-size="92" font-weight="700">{</text>
    <text x="97" y="30" text-anchor="middle" fill="#67e8f9" class="mono" font-size="92" font-weight="700">}</text>
  </g>

  <!-- собственные свойства, которые записывает функция -->
  <g class="a propName">
    <rect x="-35" y="-23" width="70" height="46" rx="9" fill="#2b1738" stroke="#e879f9" stroke-width="3" />
    <text y="7" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="19" font-weight="700">name</text>
  </g>
  <g class="a propAge">
    <circle r="29" fill="#0f293a" stroke="#38bdf8" stroke-width="3" />
    <text y="7" text-anchor="middle" fill="#bae6fd" class="mono" font-size="20" font-weight="700">age</text>
  </g>

  <!-- болт и ключ: ссылку прикручивает движок -->
  <circle class="a slot" cx="893" cy="423" r="10" fill="#e879f9" stroke="#fdf4ff" stroke-width="2.5" />
  <g class="a wrench">
    <line x1="893" y1="423" x2="962" y2="360" stroke="#cbd5e1" stroke-width="13" stroke-linecap="round" />
    <circle cx="893" cy="423" r="20" fill="none" stroke="#cbd5e1" stroke-width="9" />
    <rect x="880" y="392" width="26" height="22" fill="#070d1b" transform="rotate(-42 893 423)" />
  </g>

  <!-- 1. new — шапкой на голове движка -->
  <g class="a orb">
    <circle r="36" fill="url(#newGrad)" stroke="#fef9c3" stroke-width="3" filter="url(#glow)" />
    <text y="8" text-anchor="middle" fill="#1e1b08" class="mono" font-size="23" font-weight="900">new</text>
  </g>

  <!-- подписи связей -->
  <g class="a linkLabel">
    <rect x="574" y="514" width="172" height="36" rx="8" fill="#170e29" stroke="#e879f9" stroke-width="1.6" />
    <text x="660" y="539" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="21" font-weight="700">[[Prototype]]</text>
  </g>
  <g class="a thisLabel">
    <rect x="556" y="78" width="84" height="36" rx="8" fill="#1e190b" stroke="#fbbf24" stroke-width="1.6" />
    <text x="598" y="103" text-anchor="middle" fill="#fde68a" class="mono" font-size="23" font-weight="800">this</text>
  </g>

  <!-- 6. значение выражения -->
  <g class="a tag">
    <text x="960" y="190" text-anchor="middle" fill="#fde68a" class="mono" font-size="28" font-weight="800">user</text>
  </g>
</svg>
`

fs.writeFileSync(OUT, svg, 'utf8')
console.log(`${path.relative(process.cwd(), OUT)}: ${Math.round(svg.length / 1024)} KB, цикл ${CYCLE} с`)
