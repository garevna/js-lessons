// The date shift from the lesson on Date.
//
// The reader types a number of days, and the demo shows which date that is
// from today. It copies today with new Date(today) before calling setDate,
// because setDate changes the object it is called on.

const section = document.body

const texts = {
  eng: { locale: 'en-GB', today: 'Today:', shift: 'Shift by how many days?', hint: 'A negative number goes back in time', result: 'That will be:', past: 'That was:' },
  ua: { locale: 'uk-UA', today: 'Сьогодні:', shift: 'На скільки днів зсунути?', hint: 'Від’ємне число — назад у минуле', result: 'Це буде:', past: 'Це було:' },
  ru: { locale: 'ru-RU', today: 'Сегодня:', shift: 'На сколько дней сдвинуть?', hint: 'Отрицательное число — назад в прошлое', result: 'Это будет:', past: 'Это было:' }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

const LONG = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

const box = addElem('div', section)
box.style.cssText = 'font-family: var(--main-font), system-ui, sans-serif; font-size: 16px; line-height: 24px; color: #dde;'

const today = new Date()

const todayLine = addElem('p', box)
addElem('small', todayLine, { textContent: text.today + ' ' })
addElem('span', todayLine, { textContent: today.toLocaleDateString(text.locale, LONG) }).style.color = '#09b'

const label = addElem('label', box)
label.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; gap: 8px;'
addElem('span', label, { textContent: text.shift })

const input = addElem('input', label, { type: 'number', value: '50' })
input.style.cssText = 'width: 96px; padding: 4px 8px; border: 1px solid #09b; border-radius: 8px; background: transparent; color: inherit; font: inherit;'

addElem('p', box, { textContent: text.hint }).style.cssText = 'margin: 4px 0 16px; font-size: 14px; color: #aab;'

const result = addElem('p', box)

const show = () => {
  const days = Number(input.value) || 0
  const date = new Date(today)
  date.setDate(date.getDate() + days)

  result.textContent = ''
  addElem('small', result, { textContent: (days < 0 ? text.past : text.result) + ' ' })
  addElem('span', result, { textContent: date.toLocaleDateString(text.locale, LONG) }).style.color = '#fa0'
}

input.oninput = show
show()
