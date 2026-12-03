/**
 * Общее для анимаций-схем урока «Модель наследования JS»: расписание,
 * фон, градиенты и персонажи — движок V8 и функция-шестерёнка с ƒ на груди.
 *
 * Персонажи живут здесь, чтобы на всех картинках они были одни и те же:
 * читатель узнаёт движок и функцию с первого взгляда.
 *
 * Время везде — в секундах; проценты внутри @keyframes считаются отсюда.
 */

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'

function timeline ({ cycle, hold, gone }) {
  const at = (t) => `${(Math.min(t, cycle) / cycle * 100).toFixed(2)}%`

  const keyframes = (name, frames) =>
    `    @keyframes ${name} {\n${frames.map(([t, css]) => `      ${at(t)} { ${css} }`).join('\n')}\n    }`

  // появиться к сроку, держаться до hold, раствориться к gone
  const appear = (name, from, to, extra = '') => keyframes(name, [
    [0, `opacity: 0; ${extra}`],
    [from, `opacity: 0; ${extra}`],
    [to, `opacity: 1; ${extra}`],
    [hold, `opacity: 1; ${extra}`],
    [gone, `opacity: 0; ${extra}`],
    [cycle, `opacity: 0; ${extra}`]
  ])

  // линия, которая прорисовывается от начала к концу; до начала её нет
  // совсем — иначе прозрачность успевает подрасти заранее
  const draw = (name, from, to, length) => keyframes(name, [
    [0, `opacity: 0; stroke-dashoffset: ${length}`],
    [from - 0.02, `opacity: 0; stroke-dashoffset: ${length}`],
    [from, `opacity: 1; stroke-dashoffset: ${length}`],
    [to, `opacity: 1; stroke-dashoffset: 0`],
    [hold, `opacity: 1; stroke-dashoffset: 0`],
    [gone, `opacity: 0; stroke-dashoffset: 0`],
    [cycle, `opacity: 0; stroke-dashoffset: ${length}`]
  ])

  const tr = (x, y, s = '1') => `transform: translate(${x}px, ${y}px) scale(${s})`

  return { at, keyframes, appear, draw, tr }
}

// Наконечник стрелки — отдельный треугольник: маркер на конце пунктира
// виден и тогда, когда сама линия ещё не прорисована. Линия кончается
// чуть раньше острия, по направлению от последней опорной точки.
function arrowHead (control, tip, back = 14) {
  const [cx, cy] = control
  const [tx, ty] = tip
  const angle = Math.atan2(ty - cy, tx - cx)
  const end = [tx - back * Math.cos(angle), ty - back * Math.sin(angle)].map(v => Math.round(v * 10) / 10)
  return {
    end: end.join(' '),
    transform: `translate(${tx} ${ty}) rotate(${(angle * 180 / Math.PI).toFixed(1)})`
  }
}
const HEAD = '0,0 -18,-10 -18,10'

const baseStyle = (cycle) => `    .mono { font-family: ${MONO}; }

    .a { animation-duration: ${cycle}s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; }`

const reducedMotion = (still) => `    /* Без движения — финальный кадр: всё уже на месте. */
    @media (prefers-reduced-motion: reduce) {
      .a { animation-play-state: paused; animation-delay: -${still}s; }
    }`

const defs = `    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#182b4d" stroke-width="1" opacity="0.55" />
      <circle cx="0" cy="0" r="1.2" fill="#284b7a" opacity="0.6" />
    </pattern>

    <!-- Область свечения — с запасом во все стороны: по умолчанию она
         считается от рамки элемента, и у прямых линий съедает их целиком. -->
    <filter id="glow" filterUnits="userSpaceOnUse" x="-2000" y="-2000" width="4000" height="4000">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>

    <radialGradient id="engineGrad" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#1d3557" />
      <stop offset="100%" stop-color="#0b1324" />
    </radialGradient>
    <radialGradient id="newGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="65%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </radialGradient>
    <radialGradient id="fnGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#3b2160" />
      <stop offset="100%" stop-color="#14112b" />
    </radialGradient>
    <radialGradient id="objGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#132f52" />
      <stop offset="100%" stop-color="#0a1324" />
    </radialGradient>
    <linearGradient id="protoGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#14332a" />
      <stop offset="100%" stop-color="#0b1b2c" />
    </linearGradient>`

const backdrop = (w, h) => `  <rect width="${w}" height="${h}" fill="#070d1b" />
  <rect width="${w}" height="${h}" fill="url(#grid)" />`

// Движок: робот с V8 на пузе. Зрачки — отдельной группой .pupils, чтобы
// движок мог «смотреть»; dizzy — глаза-крестики после удара.
function engine ({ x, y, dizzy = false }) {
  const crosses = dizzy
    ? `
      <g class="a dizzy" fill="#fef08a" font-family="${MONO}" font-size="56" font-weight="800" text-anchor="middle">
        <text x="-38" y="-24">×</text>
        <text x="38" y="-24">×</text>
      </g>`
    : ''
  return `  <g transform="translate(${x}, ${y})">
    <g class="a engine">
      <rect x="-124" y="-4" width="30" height="66" rx="13" fill="#0f1d36" stroke="#38bdf8" stroke-width="4" />
      <rect x="94" y="-4" width="30" height="66" rx="13" fill="#0f1d36" stroke="#38bdf8" stroke-width="4" />
      <rect x="-64" y="96" width="46" height="20" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="4" />
      <rect x="18" y="96" width="46" height="20" rx="8" fill="#0f1d36" stroke="#38bdf8" stroke-width="4" />
      <rect x="-96" y="-100" width="192" height="200" rx="36" fill="url(#engineGrad)" stroke="#38bdf8" stroke-width="5" filter="url(#glow)" />

      <g class="a eyes">
        <circle cx="-38" cy="-42" r="19" fill="#070d1b" stroke="#67e8f9" stroke-width="3" />
        <circle cx="38" cy="-42" r="19" fill="#070d1b" stroke="#67e8f9" stroke-width="3" />
        <g class="a pupils">
          <circle cx="-33" cy="-40" r="8" fill="#fef08a" />
          <circle cx="43" cy="-40" r="8" fill="#fef08a" />
        </g>
      </g>${crosses}

      <path d="M -26 6 Q 0 26 26 6" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round" />
      <rect x="-46" y="38" width="92" height="46" rx="10" fill="#fde047" />
      <text y="72" text-anchor="middle" fill="#1e1b08" class="mono" font-size="31" font-weight="900">V8</text>
    </g>
  </g>`
}

// Функция: шестерёнка с глазами и ƒ на груди, имя — над ней. Положение
// задаёт тот, кто её вставляет; .gear крутится вокруг своего центра.
function fnFace (label) {
  const teeth = Array.from({ length: 8 }, (_, k) =>
    `      <rect x="-13" y="-100" width="26" height="28" rx="5" fill="#e879f9" transform="rotate(${k * 45})" />`).join('\n')
  return `    <text y="-122" text-anchor="middle" fill="#f5d0fe" class="mono" font-size="28" font-weight="800">${label}</text>
    <g class="a gear">
${teeth}
      <circle r="80" fill="url(#fnGrad)" stroke="#e879f9" stroke-width="5" />
    </g>
    <circle cx="-24" cy="-36" r="10" fill="#fdf4ff" />
    <circle cx="24" cy="-36" r="10" fill="#fdf4ff" />
    <circle cx="-21" cy="-34" r="4.5" fill="#1e1035" />
    <circle cx="27" cy="-34" r="4.5" fill="#1e1035" />
    <text y="40" text-anchor="middle" fill="#fdf4ff" class="mono" font-size="66" font-weight="800">ƒ</text>`
}

// Стиль шестерёнки и движка — одинаковый на всех картинках.
const actorStyle = `    .engine { animation-name: engine; transform-box: fill-box; transform-origin: 50% 100%; }
    .eyes { animation-name: eyes; }
    .pupils { animation-name: pupils; }
    .dizzy { animation-name: dizzy; }
    .gear { animation-name: gear; animation-timing-function: linear; transform-box: fill-box; transform-origin: center; }`

module.exports = { MONO, timeline, arrowHead, HEAD, baseStyle, reducedMotion, defs, backdrop, engine, fnFace, actorStyle }
