// Two Alexes in two rooms, from the lesson "Function as an object".
//
// The reader picks what to evaluate — getAlex('A'), getAlex('B') or alex —
// and steps through it with the engine, line by line. The picture shows the big
// room (the global code) with the function rooms inside it. A room is always
// there: it is where the function is written. It stands empty until the
// function is called; on a call its boxes appear, and after return it is
// empty again. On every step the trail shows where the
// engine looks for a name: first in its own room, then out through the glass.

const section = document.body

const CODE = [
  'function roomA () {',
  "  var alex = 'boy'",
  '  return alex',
  '}',
  '',
  'function roomB () {',
  "  var alex = 'girl'",
  '  return alex',
  '}',
  '',
  'function getAlex (room) {',
  "  if (room === 'A') return roomA()",
  "  if (room === 'B') return roomB()",
  '}'
]

const texts = {
  eng: {
    pick: 'What shall the engine evaluate?',
    big: 'global — the big room',
    blueprint: 'empty',
    console: 'Console',
    search: 'search',
    nowhere: 'nowhere else to look',
    back: '◀ Back',
    next: 'Next ▶',
    again: '⟲ From the start',
    call: (L, r, kind) => [
      `The observer types getAlex('${L}'): dials room ${L}. The engine finds getAlex in the big room and calls it. In the getAlex room a box room appears, holding '${L}', the number dialled.`,
      ...(L === 'B'
        ? ["Line 12. The engine evaluates room === 'A'. It finds room in its own room: 'B'. 'B' === 'A' is false, so this line doesn’t call anyone.",
            "Line 13. room === 'B': 'B' === 'B' is true. The engine runs return roomB() — it phones room B."]
        : ["Line 12. The engine evaluates room === 'A'. It finds room in its own room: 'A'. 'A' === 'A' is true, so the engine runs return roomA() — it phones room A."]),
      `The phone rings in the room ${r}. The engine straight away puts an empty box alex into it: undefined. The getAlex room waits for the answer.`,
      `Line ${L === 'A' ? 2 : 7}. The engine puts '${kind}' into the box alex. Now Alex the ${kind} is in the room.`,
      `Line ${L === 'A' ? 3 : 8}: return alex. The engine looks for alex in its own room, ${r} — found it: '${kind}'. return hands the answer back down the phone, and the room ${r} is empty again.`,
      `The answer '${kind}' is back in getAlex, and its return passes it straight on to the observer. The getAlex room is empty again too. The console shows '${kind}'.`
    ],
    global: [
      'The observer types alex right in the big room. The engine looks for alex there: roomA is there, roomB is there, getAlex is there — no alex.',
      'The engine can’t look into the small rooms: from outside the glass is dark. Besides, the rooms are empty right now — boxes appear in them only for the time of a call. There is nowhere else to look, and the engine reports ReferenceError: alex is not defined.'
    ]
  },
  ru: {
    pick: 'Что вычислить движку?',
    big: 'global — большая комната',
    blueprint: 'пусто',
    console: 'Консоль',
    search: 'поиск',
    nowhere: 'дальше искать негде',
    back: '◀ Назад',
    next: 'Дальше ▶',
    again: '⟲ Сначала',
    call: (L, r, kind) => [
      `Наблюдатель набирает getAlex('${L}') — номер комнаты ${L}. Движок находит getAlex в большой комнате и вызывает её. В комнате getAlex появляется коробка room со значением '${L}' — набранный номер.`,
      ...(L === 'B'
        ? ["Строка 12. Движок вычисляет room === 'A'. Ищет room в своей комнате: 'B'. 'B' === 'A' — false, и эта строка никуда не звонит.",
            "Строка 13. room === 'B': 'B' === 'B' — true. Движок выполняет return roomB() — звонит в комнату B."]
        : ["Строка 12. Движок вычисляет room === 'A'. Ищет room в своей комнате: 'A'. 'A' === 'A' — true, и движок выполняет return roomA() — звонит в комнату A."]),
      `В комнате ${r} звонит телефон. Движок сразу ставит в неё пустую коробку alex: undefined. Комната getAlex ждёт ответа.`,
      `Строка ${L === 'A' ? 2 : 7}. Движок кладёт '${kind}' в коробку alex. В комнате появился ${kind === 'boy' ? 'Алекс-парень' : 'Алекс-девушка'}.`,
      `Строка ${L === 'A' ? 3 : 8}: return alex. Движок ищет alex в своей комнате, ${r}, — нашёл: '${kind}'. return отдаёт ответ в трубку, и комната ${r} снова пустеет.`,
      `Ответ '${kind}' вернулся в getAlex, и её return сразу передаёт его наблюдателю. Комната getAlex тоже пустеет. В консоли — '${kind}'.`
    ],
    global: [
      'Наблюдатель набирает alex прямо в большой комнате. Движок ищет alex там: roomA есть, roomB есть, getAlex есть, а alex — нет.',
      'Заглянуть в маленькие комнаты движок не может: снаружи стекло тёмное. Да и пусто там сейчас — коробки появляются в комнатах только на время звонка. Искать больше негде, и движок сообщает: ReferenceError: alex is not defined.'
    ]
  },
  ua: {
    pick: 'Що обчислити рушію?',
    big: 'global — велика кімната',
    blueprint: 'порожньо',
    console: 'Консоль',
    search: 'пошук',
    nowhere: 'далі шукати ніде',
    back: '◀ Назад',
    next: 'Далі ▶',
    again: '⟲ Спочатку',
    call: (L, r, kind) => [
      `Спостерігач набирає getAlex('${L}') — номер кімнати ${L}. Рушій знаходить getAlex у великій кімнаті й викликає її. У кімнаті getAlex з’являється коробка room зі значенням '${L}' — набраний номер.`,
      ...(L === 'B'
        ? ["Рядок 12. Рушій обчислює room === 'A'. Шукає room у своїй кімнаті: 'B'. 'B' === 'A' — false, і цей рядок нікуди не дзвонить.",
            "Рядок 13. room === 'B': 'B' === 'B' — true. Рушій виконує return roomB() — дзвонить у кімнату B."]
        : ["Рядок 12. Рушій обчислює room === 'A'. Шукає room у своїй кімнаті: 'A'. 'A' === 'A' — true, і рушій виконує return roomA() — дзвонить у кімнату A."]),
      `У кімнаті ${r} дзвонить телефон. Рушій одразу ставить у неї порожню коробку alex: undefined. Кімната getAlex чекає на відповідь.`,
      `Рядок ${L === 'A' ? 2 : 7}. Рушій кладе '${kind}' у коробку alex. У кімнаті з’явився ${kind === 'boy' ? 'Алекс-хлопець' : 'Алекс-дівчина'}.`,
      `Рядок ${L === 'A' ? 3 : 8}: return alex. Рушій шукає alex у своїй кімнаті, ${r}, — знайшов: '${kind}'. return віддає відповідь у слухавку, і кімната ${r} знову порожніє.`,
      `Відповідь '${kind}' повернулася в getAlex, і її return одразу передає її спостерігачу. Кімната getAlex теж порожніє. У консолі — '${kind}'.`
    ],
    global: [
      'Спостерігач набирає alex просто у великій кімнаті. Рушій шукає alex там: roomA є, roomB є, getAlex є, а alex — немає.',
      'Зазирнути в маленькі кімнати рушій не може: ззовні скло темне. Та й порожньо там зараз — коробки з’являються в кімнатах лише на час дзвінка. Шукати більше ніде, і рушій повідомляє: ReferenceError: alex is not defined.'
    ]
  }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

// A frame: the code line lit up, what is in each room (absent: not built),
// the search trail and the console output.
const callFrames = (L, r, kind) => {
  const value = `'${kind}'`
  const g = { getAlex: [['room', `'${L}'`]] }
  const ifLines = L === 'B'
    ? [{ line: 12, rooms: g, find: { name: 'room', path: [['getAlex', true]], value: "'B'" } },
        { line: 13, rooms: g, find: { name: 'room', path: [['getAlex', true]], value: "'B'" } }]
    : [{ line: 12, rooms: g, find: { name: 'room', path: [['getAlex', true]], value: "'A'" } }]
  const frames = [
    { line: 11, rooms: g, fresh: 'room' },
    ...ifLines,
    { line: L === 'A' ? 1 : 6, rooms: { ...g, [r]: [['alex', 'undefined']] }, fresh: 'alex' },
    { line: L === 'A' ? 2 : 7, rooms: { ...g, [r]: [['alex', value]] }, fresh: 'alex' },
    { line: L === 'A' ? 3 : 8, rooms: { ...g, [r]: [['alex', value]] }, find: { name: 'alex', path: [[r, true]], value } },
    { line: L === 'A' ? 12 : 13, rooms: {}, output: value }
  ]
  return text.call(L, r, kind).map((caption, i) => ({ caption, ...frames[i] }))
}

const SCENARIOS = {
  "getAlex('A')": callFrames('A', 'roomA', 'boy'),
  "getAlex('B')": callFrames('B', 'roomB', 'girl'),
  alex: [
    { caption: text.global[0], rooms: {}, find: { name: 'alex', path: [['global', false]] } },
    { caption: text.global[1], rooms: {}, find: { name: 'alex', path: [['global', false]], fail: true }, output: 'ReferenceError: alex is not defined', error: true }
  ]
}

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

const MONO = 'ui-monospace, "Cascadia Code", Consolas, monospace'
const YELLOW = '#fa0'
const RED = '#fb7185'
const CYAN = '#67e8f9'
// every person has a colour of their own
const PEOPLE = { observer: '#22c55e', roomA: '#3b82f6', roomB: '#ec4899' }

const box = addElem('div', section)
box.style.cssText = 'font-family: var(--main-font), system-ui, sans-serif; font-size: 15px; line-height: 24px; color: #dde;'

const pickBar = addElem('div', box)
pickBar.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 16px;'
addElem('span', pickBar, { textContent: text.pick }).style.cssText = 'margin-right: 4px; color: #9ab;'

const picks = Object.keys(SCENARIOS).map(name => {
  const b = addElem('button', pickBar, { textContent: name })
  b.style.cssText = `padding: 4px 16px; border: 1px solid #09b; border-radius: 8px; background: transparent; color: #dde; font-family: ${MONO}; font-size: 14px; cursor: pointer;`
  b.onclick = () => { scenario = name; step = 0; show() }
  return b
})

const panes = addElem('div', box)
panes.style.cssText = 'display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;'

const code = addElem('div', panes)
code.style.cssText = `flex: 1 1 300px; min-width: 0; overflow-x: auto; padding: 8px 0; border: 1px solid #345; border-radius: 8px; background: #0b152b; font-family: ${MONO}; font-size: 14px; line-height: 24px;`

const rows = CODE.map((source, i) => {
  const row = addElem('div', code)
  row.style.cssText = 'display: flex; white-space: pre; border-left: 4px solid transparent;'
  addElem('span', row, { textContent: String(i + 1) }).style.cssText = 'flex: 0 0 32px; padding-right: 12px; text-align: right; color: #567;'
  addElem('span', row, { textContent: source || ' ' })
  return row
})

const picture = addElem('div', panes)
picture.style.cssText = 'flex: 1 1 320px; min-width: 0;'

const out = addElem('div', box)
out.style.cssText = `margin-top: 12px; padding: 8px 12px; border: 1px solid #345; border-radius: 8px; font-family: ${MONO}; font-size: 14px; color: #dde;`

const trail = addElem('div', box)
trail.style.cssText = `min-height: 24px; margin-top: 8px; font-family: ${MONO}; font-size: 14px;`

const caption = addElem('p', box)
caption.style.cssText = 'min-height: 96px; margin: 12px 0;'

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

const chip = (parent, content, color) => {
  const c = addElem('div', parent, { textContent: content })
  c.style.cssText = `display: inline-block; margin-bottom: 4px; padding: 0 8px; border-radius: 12px; font-size: 20px; line-height: 32px; background: ${color}33; border: 2px solid ${color};`
  return c
}

const varRow = (parent, name, value, mark) => {
  const row = addElem('div', parent)
  row.style.cssText = `font-family: ${MONO}; font-size: 14px; padding: 0 8px; border-radius: 4px; ${mark ? `background: rgba(250, 170, 0, .18); outline: 1px solid ${YELLOW};` : ''}`
  addElem('span', row, { textContent: name + ': ' }).style.color = '#93c5fd'
  addElem('span', row, { textContent: value }).style.color = value === 'undefined' ? '#889' : value.startsWith('ƒ') ? '#cbd5e1' : '#5eead4'
}

// how a room looks on this step: searched here and found, searched and missed
const lookedAt = (find, where) => {
  if (!find) return null
  const hit = find.path.find(([room]) => room === where)
  return hit ? (hit[1] ? 'found' : 'missed') : null
}

const drawPicture = (s) => {
  picture.textContent = ''
  const look = lookedAt(s.find, 'global')
  const big = addElem('div', picture)
  big.style.cssText = `padding: 8px 12px 12px; border: 2px ${look === 'missed' ? 'dashed ' + RED : 'solid ' + (look === 'found' ? YELLOW : '#789')}; border-radius: 8px; background: #0f1d36;`
  addElem('div', big, { textContent: text.big }).style.cssText = 'margin-bottom: 4px; font-size: 13px; color: #9ab;'
  varRow(big, 'roomA', 'ƒ roomA')
  varRow(big, 'roomB', 'ƒ roomB')
  varRow(big, 'getAlex', 'ƒ getAlex')
  chip(big, '🧑 📱', PEOPLE.observer).style.margin = '8px 0'

  const inner = addElem('div', big)
  inner.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px;'
  for (const name of ['getAlex', 'roomA', 'roomB']) {
    const vars = s.rooms[name]
    const look = lookedAt(s.find, name)
    const room = addElem('div', inner)
    const border = look === 'missed' ? `2px dashed ${RED}` : look === 'found' ? `2px solid ${YELLOW}` : vars ? `2px solid ${CYAN}` : '2px dashed #456'
    room.style.cssText = `flex: 1 1 96px; min-height: 96px; padding: 8px; border: ${border}; border-radius: 8px; background: ${vars ? 'rgba(30, 58, 95, .7)' : 'transparent'};`
    addElem('div', room, { textContent: `${name} ()` }).style.cssText = `margin-bottom: 4px; font-family: ${MONO}; font-size: 14px; color: ${vars ? CYAN : '#678'};`
    if (!vars) {
      addElem('div', room, { textContent: text.blueprint }).style.cssText = 'font-size: 12px; line-height: 18px; color: #678;'
      continue
    }
    if (PEOPLE[name]) {
      const value = vars[0][1]
      chip(room, `${value === "'boy'" ? '👦' : value === "'girl'" ? '👧' : '📦'} 📱`, PEOPLE[name])
    }
    for (const [v, value] of vars) varRow(room, v, value, (look === 'found' && s.find.name === v) || s.fresh === v)
  }
}

const drawTrail = (s) => {
  trail.textContent = ''
  if (!s.find) return
  addElem('span', trail, { textContent: `${text.search} ${s.find.name}: ` }).style.color = '#9ab'
  s.find.path.forEach(([where, ok], i) => {
    if (i) addElem('span', trail, { textContent: ' → ' }).style.color = '#789'
    addElem('span', trail, { textContent: `${where} ${ok ? '✓' : '✗'}` }).style.color = ok ? YELLOW : RED
  })
  if (s.find.value) addElem('span', trail, { textContent: ' ' + s.find.value }).style.color = '#5eead4'
  if (s.find.fail) addElem('span', trail, { textContent: ` → ${text.nowhere}` }).style.color = RED
}

let scenario = Object.keys(SCENARIOS)[0]
let step = 0

const fit = () => { section.style.height = `${box.offsetHeight + 32}px` }

const show = () => {
  const steps = SCENARIOS[scenario]
  const s = steps[step]

  picks.forEach(b => {
    const on = b.textContent === scenario
    b.style.background = on ? 'rgba(0, 153, 187, .25)' : 'transparent'
    b.style.borderColor = on ? CYAN : '#09b'
  })

  rows.forEach((row, i) => {
    const on = s.line === i + 1
    row.style.background = on ? 'rgba(250, 170, 0, .16)' : 'transparent'
    row.style.borderLeftColor = on ? YELLOW : 'transparent'
  })

  drawPicture(s)
  drawTrail(s)

  out.textContent = ''
  addElem('span', out, { textContent: text.console + ': ' }).style.cssText = 'color: #789; font-family: var(--main-font), system-ui, sans-serif; font-size: 13px;'
  addElem('span', out, { textContent: '> ' + scenario }).style.color = '#cbd5e1'
  if (s.output) addElem('span', out, { textContent: '   ' + s.output }).style.color = s.error ? RED : '#5eead4'

  caption.textContent = s.caption
  counter.textContent = `${step + 1} / ${steps.length}`

  back.disabled = step === 0
  next.disabled = step === steps.length - 1
  back.style.opacity = back.disabled ? '.4' : '1'
  next.style.opacity = next.disabled ? '.4' : '1'

  fit()
}

back.onclick = () => { if (step > 0) { step--; show() } }
next.onclick = () => { if (step < SCENARIOS[scenario].length - 1) { step++; show() } }
again.onclick = () => { step = 0; show() }

show()
window.addEventListener('resize', fit)
