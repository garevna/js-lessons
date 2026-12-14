// The coffee machine from the lesson on switch.
//
// The reader picks a drink and watches the engine walk the switch: which label
// it compares, where it enters, where it leaves. Every branch has a break to
// begin with, so a cappuccino comes out as foam alone; taking the needless
// breaks out is what repairs the machine.

const section = document.body

const texts = {
  eng: {
    pick: 'Choose the value of drink:',
    hint: 'The machine is broken. Click a break to take it out or put it back, so that every drink comes out right.',
    remove: 'Take this break out',
    restore: 'Put this break back',
    evaluate: value => `The engine evaluates the expression in the parentheses: ${value}`,
    miss: (value, label) => `${value} === ${label} → false. The engine moves on to the next label`,
    match: (value, label) => `${value} === ${label} → true. The engine starts executing from here`,
    execute: 'The engine executes this line',
    leave: 'The engine meets break and leaves the switch',
    fall: 'No break here, so the engine goes on down without comparing the labels any more',
    fallback: 'No label matched, so the engine goes to default',
    end: 'The code has ended, and the engine leaves the switch',
    sorry: 'No such drink',
    quote: words => `“${words}”`,
    empty: 'nothing',
    good: 'Right',
    bad: 'Wrong',
    needed: 'needed',
    got: 'came out',
    fixed: 'The machine works! The only break it needs is the one before default.',
    layers: { coffee: 'coffee', milk: 'milk', foam: 'foam' }
  },
  ua: {
    pick: 'Обери значення drink:',
    hint: 'Автомат зламався. Клацни на break, щоб прибрати його або повернути, і зроби так, щоб кожен напій виходив правильним.',
    remove: 'Прибрати цей break',
    restore: 'Повернути цей break',
    evaluate: value => `Рушій обчислює вираз у круглих дужках: ${value}`,
    miss: (value, label) => `${value} === ${label} → false. Рушій переходить до наступної мітки`,
    match: (value, label) => `${value} === ${label} → true. Звідси рушій починає виконувати код`,
    execute: 'Рушій виконує цей рядок',
    leave: 'Рушій зустрічає break і виходить зі switch',
    fall: 'Тут немає break, тому рушій іде далі вниз і мітки вже не порівнює',
    fallback: 'Жодна мітка не збіглася, тому рушій переходить до default',
    end: 'Код закінчився, і рушій виходить зі switch',
    sorry: 'Такого напою немає',
    quote: words => `«${words}»`,
    empty: 'нічого',
    good: 'Правильно',
    bad: 'Неправильно',
    needed: 'потрібно',
    got: 'вийшло',
    fixed: 'Автомат працює! Йому потрібен лише один break — той, що перед default.',
    layers: { coffee: 'кава', milk: 'молоко', foam: 'пінка' }
  },
  ru: {
    pick: 'Выбери значение drink:',
    hint: 'Автомат сломался. Кликни по break, чтобы убрать его или вернуть, и добейся, чтобы каждый напиток получался правильным.',
    remove: 'Убрать этот break',
    restore: 'Вернуть этот break',
    evaluate: value => `Движок вычисляет выражение в круглых скобках: ${value}`,
    miss: (value, label) => `${value} === ${label} → false. Движок переходит к следующей метке`,
    match: (value, label) => `${value} === ${label} → true. Отсюда движок начинает выполнять код`,
    execute: 'Движок выполняет эту строку',
    leave: 'Движок встречает break и выходит из switch',
    fall: 'Здесь нет break, поэтому движок идёт дальше вниз и метки уже не сравнивает',
    fallback: 'Ни одна метка не совпала, поэтому движок переходит к default',
    end: 'Код закончился, и движок выходит из switch',
    sorry: 'Такого напитка нет',
    quote: words => `«${words}»`,
    empty: 'ничего',
    good: 'Правильно',
    bad: 'Неправильно',
    needed: 'нужно',
    got: 'получилось',
    fixed: 'Автомат работает! Ему нужен только один break — тот, что перед default.',
    layers: { coffee: 'кофе', milk: 'молоко', foam: 'пенка' }
  }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

const STEP = 900

const branches = [
  { label: 'cappuccino', layer: 'foam', stop: true },
  { label: 'latte', layer: 'milk', stop: true },
  { label: 'espresso', layer: 'coffee', stop: true }
]

const drinks = [
  { name: 'cappuccino', recipe: ['coffee', 'milk', 'foam'] },
  { name: 'latte', recipe: ['coffee', 'milk'] },
  { name: 'espresso', recipe: ['coffee'] },
  { name: 'tea', recipe: [], sorry: true }
]

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

addElem('style', section, {
  textContent: `
    .machine { font-family: var(--main-font), system-ui, sans-serif; font-size: 14px; line-height: 20px; }
    .machine button { font: inherit; cursor: pointer; }
    .machine button:focus-visible { outline: 2px solid #fa0; outline-offset: 2px; }
    .drinks { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
    .drinks button { padding: 4px 12px; border: 1px solid #09b; border-radius: 8px; background: transparent; color: #dde; }
    .drinks button[aria-pressed=true] { background: #09b; color: #fff; }
    .drinks button::after { content: '✓'; margin-left: 4px; opacity: 0; }
    .drinks button.good::after { opacity: 1; color: #7d7; }
    .drinks button.bad::after { content: '✗'; opacity: 1; color: #f88; }
    .drinks button[aria-pressed=true]::after { color: #fff; }
    .hint { margin: 0 0 12px; color: #aab; }
    .bench { display: flex; flex-wrap: wrap; gap: 16px 32px; align-items: flex-start; }
    .listing { flex: 1 1 264px; max-width: 400px; font-family: 'Roboto Mono', Consolas, Menlo, monospace; }
    .listing .line { padding: 0 8px; border-radius: 4px; white-space: pre; color: #dde; transition: background .2s; }
    .listing .line.now { background: #09b6; }
    .listing .keyword { color: #f75; }
    .listing .string { color: #9d6; }
    .listing .value { color: #0df; }
    .listing button { padding: 0 8px; margin-left: -8px; border: 1px dashed #f50; border-radius: 4px; background: transparent; color: #f75; font-family: inherit; line-height: 18px; }
    .listing button[aria-pressed=false] { border-color: #667; color: #778; text-decoration: line-through; }
    .result { flex: 0 0 160px; margin: 0 auto; }
    .display { height: 40px; box-sizing: border-box; padding: 0 8px; border-radius: 8px; background: #123; color: #fa0; line-height: 40px; text-align: center; }
    .cup { position: relative; width: 112px; height: 120px; margin: 16px 0 0 12px; border: 4px solid #dde; border-top: 0; border-radius: 4px 4px 32px 32px; }
    .cup::after { content: ''; position: absolute; right: -32px; top: 20px; width: 24px; height: 40px; border: 4px solid #dde; border-left: 0; border-radius: 0 20px 20px 0; }
    .drink { position: absolute; inset: 0; display: flex; flex-direction: column-reverse; overflow: hidden; border-radius: 0 0 28px 28px; }
    .drink div { height: 0; overflow: hidden; font-size: 12px; line-height: 36px; text-align: center; transition: height .6s; }
    .drink .full { height: 36px; }
    .drink .coffee { order: 1; background: #5b3418; color: #fff; }
    .drink .milk { order: 2; background: #d9b48f; color: #321; }
    .drink .foam { order: 3; background: #fff8ec; color: #321; }
    .note { min-height: 40px; margin: 12px 0 0; padding: 8px 12px; border-left: 4px solid #09b; background: #1238; }
    @media (max-width: 600px) { .machine .note { min-height: 80px; } .machine .cup { margin-top: 12px; } }
    .note.good { border-color: #7d7; }
    .note.bad { border-color: #f88; }
    @media (prefers-reduced-motion: reduce) { .machine * { transition: none !important; } }
  `
})

const machine = addElem('div', section, { className: 'machine' })
const panel = addElem('div', machine, { className: 'drinks' })
addElem('span', panel, { textContent: text.pick })

addElem('p', machine, { className: 'hint', textContent: text.hint })

const bench = addElem('div', machine, { className: 'bench' })
const listing = addElem('div', bench, { className: 'listing' })
const result = addElem('div', bench, { className: 'result' })
const display = addElem('div', result, { className: 'display' })
const contents = addElem('div', addElem('div', result, { className: 'cup' }), { className: 'drink' })

const layers = {}
for (const name of ['coffee', 'milk', 'foam']) {
  layers[name] = addElem('div', contents, { className: name, textContent: text.layers[name] })
}

const note = addElem('p', machine, { className: 'note' })
note.setAttribute('aria-live', 'polite')

const addLine = html => addElem('div', listing, { className: 'line', innerHTML: html })

const head = addLine('<span class="keyword">switch</span> (drink) {')

for (const branch of branches) {
  branch.caseLine = addLine(`  <span class="keyword">case</span> <span class="string">'${branch.label}'</span>:`)
  branch.bodyLine = addLine(`    ${branch.layer} = <span class="value">true</span>`)
  branch.stopLine = addLine('    ')
  branch.button = addElem('button', branch.stopLine, {
    type: 'button',
    textContent: 'break',
    onclick () {
      branch.stop = !branch.stop
      showBreak(branch)
      forget()
    }
  })
  showBreak(branch)
}

const defaultLine = addLine('  <span class="keyword">default</span>:')
const sorryLine = addLine('    sorry = <span class="value">true</span>')
const lastLine = addLine('}')

for (const drink of drinks) {
  drink.button = addElem('button', panel, {
    type: 'button',
    textContent: `'${drink.name}'`,
    onclick: () => brew(drink)
  })
  drink.button.setAttribute('aria-pressed', false)
}

// On a phone the cup goes under the code, so the block is as tall as it has
// to be: the engine's comments must be in sight together with the code.
// The block is still opening and its padding is not there yet, so the width
// the text will really have is given to it for the time of measuring.
machine.style.width = `${section.clientWidth - 32}px`
section.style.height = `${machine.offsetHeight + 32}px`
machine.style.width = ''

// Each run takes a number, and a run whose number is no longer the last one
// stops at its next step: another drink was chosen, or a break was changed.
let run = 0

function showBreak ({ button, stop }) {
  button.setAttribute('aria-pressed', stop)
  button.title = stop ? text.remove : text.restore
}

function say (message, verdict = '') {
  note.className = `note ${verdict}`
  note.textContent = message
}

function light (line) {
  for (const elem of listing.children) elem.classList.toggle('now', elem === line)
}

function clean () {
  light()
  say('')
  display.textContent = ''
  for (const name in layers) layers[name].classList.remove('full')
}

// The code has changed, so what was found out about the old one is void.
function forget () {
  run++
  clean()
  for (const { button } of drinks) {
    button.className = ''
    button.setAttribute('aria-pressed', false)
  }
}

async function brew (drink) {
  const current = ++run
  const value = `'${drink.name}'`
  const poured = []
  let sorry = false

  // Resolves to false when this run is no longer wanted.
  const step = async (line, message) => {
    light(line)
    say(message)
    await new Promise(resolve => setTimeout(resolve, STEP))
    return current === run && !section.stop
  }

  clean()
  for (const { button } of drinks) button.setAttribute('aria-pressed', button === drink.button)

  if (!await step(head, text.evaluate(value))) return

  let entered = false
  let left = false

  for (const branch of branches) {
    if (!entered) {
      entered = branch.label === drink.name
      const message = entered ? text.match : text.miss
      if (!await step(branch.caseLine, message(value, `'${branch.label}'`))) return
      if (!entered) continue
    }

    poured.push(branch.layer)
    layers[branch.layer].classList.add('full')
    if (!await step(branch.bodyLine, text.execute)) return

    if (!await step(branch.stopLine, branch.stop ? text.leave : text.fall)) return
    if (branch.stop) {
      left = true
      break
    }
  }

  if (!left) {
    if (!entered && !await step(defaultLine, text.fallback)) return
    sorry = true
    display.textContent = text.sorry
    if (!await step(sorryLine, text.execute)) return
    if (!await step(lastLine, text.end)) return
  }

  light()
  judge(drink, poured, sorry)
}

function judge (drink, poured, sorry) {
  const order = Object.keys(layers)
  const list = (names, refused) => {
    const parts = order.filter(name => names.includes(name)).map(name => text.layers[name])
    if (refused) parts.push(text.quote(text.sorry))
    return parts.join(' + ') || text.empty
  }

  const needed = list(drink.recipe, drink.sorry)
  const got = list(poured, sorry)
  const good = needed === got

  drink.button.className = good ? 'good' : 'bad'

  if (drinks.every(({ button }) => button.className === 'good')) return say(text.fixed, 'good')

  say(good
    ? `${text.good}: ${got}`
    : `${text.bad}. '${drink.name}': ${text.needed}: ${needed}; ${text.got}: ${got}`, good ? 'good' : 'bad')
}
