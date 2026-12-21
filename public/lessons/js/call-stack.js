// The call stack from the lesson "Function as an object".
//
// The reader steps through a small program the way the engine runs it. On the
// left is the code with the running line lit up and the lines where callers
// are waiting shown dimmer. On the right is the call stack: one card per
// execution context — what the engine loads for the call — newest on top,
// each with its boxes of variables, the room it sees through its glass and its this. Every step says who did what.

const section = document.body

const CODE = [
  "var greeting = 'Hi'",
  '',
  'function welcome (name) {',
  '  var line = makeLine(name)',
  '  console.log(line)',
  '}',
  '',
  'function makeLine (who) {',
  "  var mark = '!'",
  "  return greeting + ', ' + who + mark",
  '}',
  '',
  "welcome('Ann')"
]

const texts = {
  eng: {
    stack: 'Call stack',
    console: 'Console',
    back: '◀ Back',
    next: 'Next ▶',
    again: '⟲ From the start',
    outer: 'through the glass',
    global: 'the global context',
    steps: [
      "The engine hasn’t run a single line yet, but the global context is already put together. The engine has loaded into it everything declared in the big room: the functions ready-made, and for greeting an empty box: undefined. That is hoisting.",
      "Line 1. The engine runs the assignment: it puts 'Hi' into the box greeting.",
      "Line 13. The engine finds welcome in the big room and calls it with 'Ann'. For the call it puts together a new execution context and sets it on top of the stack. In it: name = 'Ann' and an empty box line. Through the glass it sees the big room: welcome is written there.",
      "Line 4. To call makeLine(name), the engine looks for name in welcome’s context: 'Ann'. Then it puts together a context for makeLine and sets it on top. welcome freezes on line 4 and waits.",
      "Line 9. The engine puts '!' into the box mark in makeLine’s context.",
      "Line 10. The engine looks for greeting. It isn’t in makeLine’s context. Through the glass makeLine sees the big room — not welcome! — because makeLine is written in the big room. greeting = 'Hi' there, and the expression gives 'Hi, Ann!'.",
      "return: the engine hands 'Hi, Ann!' back and takes makeLine’s context off the stack. welcome carries on from where it froze: line gets the answer.",
      "Line 5. The engine finds line in welcome’s context and calls console.log, a method the browser gives us. The string appears in the console.",
      "welcome is done. The engine takes its context off the stack, and the global context is alone again."
    ]
  },
  ru: {
    stack: 'Стек вызовов',
    console: 'Консоль',
    back: '◀ Назад',
    next: 'Дальше ▶',
    again: '⟲ Сначала',
    outer: 'сквозь стекло',
    global: 'глобальный контекст',
    steps: [
      "Движок ещё не выполнил ни одной строки, а глобальный контекст уже собран. Движок погрузил в него всё, что объявлено в большой комнате: функции — сразу готовыми, а для greeting — пустую коробку: undefined. Это и есть hoisting.",
      "Строка 1. Движок выполняет присваивание: кладёт 'Hi' в коробку greeting.",
      "Строка 13. Движок находит welcome в большой комнате и вызывает её с 'Ann'. Для вызова он собирает новый контекст исполнения и ставит его на стек сверху. В нём: name = 'Ann' и пустая коробка line. Сквозь стекло видна большая комната: welcome написана там.",
      "Строка 4. Чтобы вызвать makeLine(name), движок ищет name в контексте welcome: 'Ann'. Потом собирает контекст для makeLine и ставит сверху. welcome замирает на строке 4 и ждёт.",
      "Строка 9. Движок кладёт '!' в коробку mark в контексте makeLine.",
      "Строка 10. Движок ищет greeting. В контексте makeLine его нет. Сквозь стекло makeLine видит большую комнату — а не welcome! — потому что makeLine написана в большой комнате. Там greeting = 'Hi', и выражение даёт 'Hi, Ann!'.",
      "return: движок отдаёт 'Hi, Ann!' и снимает контекст makeLine со стека. welcome продолжает с того места, где замерла: line получает ответ.",
      "Строка 5. Движок находит line в контексте welcome и вызывает console.log — метод, который даёт нам браузер. Строка появляется в консоли.",
      "welcome закончила. Движок снимает её контекст со стека, и глобальный контекст снова один."
    ]
  },
  ua: {
    stack: 'Стек викликів',
    console: 'Консоль',
    back: '◀ Назад',
    next: 'Далі ▶',
    again: '⟲ Спочатку',
    outer: 'крізь скло',
    global: 'глобальний контекст',
    steps: [
      "Рушій ще не виконав жодного рядка, а глобальний контекст уже зібрано. Рушій завантажив у нього все, що оголошено у великій кімнаті: функції — одразу готовими, а для greeting — порожню коробку: undefined. Це і є hoisting.",
      "Рядок 1. Рушій виконує присвоєння: кладе 'Hi' в коробку greeting.",
      "Рядок 13. Рушій знаходить welcome у великій кімнаті й викликає її з 'Ann'. Для виклику він збирає новий контекст виконання і ставить його на стек згори. У ньому: name = 'Ann' і порожня коробка line. Крізь скло видно велику кімнату: welcome написано там.",
      "Рядок 4. Щоб викликати makeLine(name), рушій шукає name у контексті welcome: 'Ann'. Потім збирає контекст для makeLine і ставить згори. welcome завмирає на рядку 4 і чекає.",
      "Рядок 9. Рушій кладе '!' в коробку mark у контексті makeLine.",
      "Рядок 10. Рушій шукає greeting. У контексті makeLine її немає. Крізь скло makeLine бачить велику кімнату — а не welcome! — бо makeLine написано у великій кімнаті. Там greeting = 'Hi', і вираз дає 'Hi, Ann!'.",
      "return: рушій віддає 'Hi, Ann!' і знімає контекст makeLine зі стека. welcome продовжує з того місця, де завмерла: line отримує відповідь.",
      "Рядок 5. Рушій знаходить line у контексті welcome і викликає console.log — метод, який дає нам браузер. Рядок з’являється в консолі.",
      "welcome закінчила. Рушій знімає її контекст зі стека, і глобальний контекст знову сам."
    ]
  }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

// One frame per execution context: where it stands in the code, its record,
// and which names changed on this step.
const G = (at, greeting, changed) => ({
  name: 'global', at,
  vars: [['greeting', greeting], ['welcome', 'ƒ welcome'], ['makeLine', 'ƒ makeLine']],
  changed
})
const W = (at, line, changed) => ({
  name: "welcome('Ann')", at, outer: true,
  vars: [['name', "'Ann'"], ['line', line]],
  changed
})
const M = (at, mark, changed) => ({
  name: 'makeLine(name)', at, outer: true,
  vars: [['who', "'Ann'"], ['mark', mark]],
  changed
})

const STEPS = [
  { frames: [G(0, 'undefined', ['greeting', 'welcome', 'makeLine'])] },
  { frames: [G(1, "'Hi'", ['greeting'])] },
  { frames: [G(13, "'Hi'"), W(3, 'undefined', ['name', 'line'])] },
  { frames: [G(13, "'Hi'"), W(4, 'undefined'), M(8, 'undefined', ['who', 'mark'])] },
  { frames: [G(13, "'Hi'"), W(4, 'undefined'), M(9, "'!'", ['mark'])] },
  { frames: [G(13, "'Hi'", ['greeting']), W(4, 'undefined'), M(10, "'!'")] },
  { frames: [G(13, "'Hi'"), W(4, "'Hi, Ann!'", ['line'])] },
  { frames: [G(13, "'Hi'"), W(5, "'Hi, Ann!'", ['line'])], output: true },
  { frames: [G(13, "'Hi'")], output: true }
]

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

const MONO = 'ui-monospace, "Cascadia Code", Consolas, monospace'

const box = addElem('div', section)
box.style.cssText = 'font-family: var(--main-font), system-ui, sans-serif; font-size: 15px; line-height: 24px; color: #dde;'

const panes = addElem('div', box)
panes.style.cssText = 'display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;'

const code = addElem('div', panes)
code.style.cssText = `flex: 1 1 320px; min-width: 0; overflow-x: auto; padding: 8px 0; border: 1px solid #345; border-radius: 8px; background: #0b152b; font-family: ${MONO}; font-size: 14px; line-height: 24px;`

const rows = CODE.map((source, i) => {
  const row = addElem('div', code)
  row.style.cssText = 'display: flex; white-space: pre; border-left: 4px solid transparent;'
  addElem('span', row, { textContent: String(i + 1) }).style.cssText = 'flex: 0 0 32px; padding-right: 12px; text-align: right; color: #567;'
  addElem('span', row, { textContent: source || ' ' })
  return row
})

const right = addElem('div', panes)
right.style.cssText = 'flex: 1 1 280px; min-width: 0;'

addElem('div', right, { textContent: text.stack }).style.cssText = 'margin-bottom: 8px; font-size: 13px; letter-spacing: .04em; text-transform: uppercase; color: #89a;'

const stack = addElem('div', right)
stack.style.cssText = 'display: flex; flex-direction: column; gap: 8px;'

const out = addElem('div', right)
out.style.cssText = `margin-top: 12px; padding: 8px 12px; border: 1px solid #345; border-radius: 8px; font-family: ${MONO}; font-size: 14px; color: #dde;`

const caption = addElem('p', box)
caption.style.cssText = 'min-height: 72px; margin: 16px 0 12px;'

const bar = addElem('div', box)
bar.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; gap: 8px;'

const button = (label) => {
  const b = addElem('button', bar, { textContent: label })
  b.style.cssText = 'padding: 4px 16px; border: 1px solid #09b; border-radius: 8px; background: transparent; color: #dde; font: inherit; cursor: pointer;'
  return b
}

const back = button(text.back)
const next = button(text.next)
const again = button(text.again)
const counter = addElem('span', bar)
counter.style.cssText = 'margin-left: auto; font-size: 13px; color: #89a;'

const frameCard = (frame, top) => {
  const card = addElem('div', stack)
  card.style.cssText = `padding: 8px 12px; border: ${top ? '2px solid #fa0' : '1px solid #345'}; border-radius: 8px; background: ${top ? '#1c1a10' : '#0b152b'};`

  const head = addElem('div', card, { textContent: frame.name === 'global' ? text.global : frame.name })
  head.style.cssText = `font-family: ${MONO}; font-size: 14px; color: ${top ? '#fa0' : '#9ab'};`

  for (const [name, value] of frame.vars) {
    const row = addElem('div', card)
    row.style.cssText = `font-family: ${MONO}; font-size: 14px; padding-left: 12px;`
    const fresh = (frame.changed || []).includes(name)
    addElem('span', row, { textContent: name + ': ' }).style.color = '#93c5fd'
    addElem('span', row, { textContent: value }).style.cssText = `color: ${fresh ? '#fa0' : value === 'undefined' ? '#889' : '#5eead4'}; font-weight: ${fresh ? 600 : 400};`
  }

  const tail = addElem('div', card, {
    textContent: (frame.outer ? `${text.outer} → ${text.global} · ` : '') + 'this → window'
  })
  tail.style.cssText = 'margin-top: 4px; padding-left: 12px; font-size: 13px; color: #789;'
}

let step = 0

const fit = () => { section.style.height = `${box.offsetHeight + 32}px` }

const show = () => {
  const { frames, output } = STEPS[step]
  const top = frames[frames.length - 1]

  rows.forEach((row, i) => {
    const line = i + 1
    const waiting = frames.slice(0, -1).some(frame => frame.at === line)
    row.style.background = line === top.at ? 'rgba(250, 170, 0, .16)' : waiting ? 'rgba(0, 153, 187, .12)' : 'transparent'
    row.style.borderLeftColor = line === top.at ? '#fa0' : waiting ? '#09b' : 'transparent'
  })

  stack.textContent = ''
  frames.slice().reverse().forEach((frame, i) => frameCard(frame, i === 0))

  out.textContent = ''
  addElem('span', out, { textContent: text.console + ': ' }).style.cssText = 'color: #789; font-family: var(--main-font), system-ui, sans-serif; font-size: 13px;'
  if (output) addElem('span', out, { textContent: 'Hi, Ann!' })

  caption.textContent = text.steps[step]
  counter.textContent = `${step + 1} / ${STEPS.length}`

  back.disabled = step === 0
  next.disabled = step === STEPS.length - 1
  back.style.opacity = back.disabled ? '.4' : '1'
  next.style.opacity = next.disabled ? '.4' : '1'

  fit()
}

back.onclick = () => { if (step > 0) { step--; show() } }
next.onclick = () => { if (step < STEPS.length - 1) { step++; show() } }
again.onclick = () => { step = 0; show() }

show()
window.addEventListener('resize', fit)
