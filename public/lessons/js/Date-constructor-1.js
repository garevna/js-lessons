// The birthday countdown from the lesson on Date.
//
// The reader picks a birthday, and the demo counts the days to the next one.
// The value of a date input is a string like '1995-05-20'. Read on its own,
// such a string is midnight UTC, not local midnight, so the demo adds 'T00:00'
// to get local midnight. The year of birth does not matter: the demo moves
// the date into this year, and into the next one if this year's has passed.

const section = document.body

const texts = {
  eng: { locale: 'en-GB', pick: 'Pick a birthday:', today: 'Happy birthday! It is today 🎉', left: days => `Days to the birthday: ${days}`, next: 'Next one:' },
  ua: { locale: 'uk-UA', pick: 'Обери день народження:', today: 'З днем народження! Він сьогодні 🎉', left: days => `До дня народження днів: ${days}`, next: 'Найближчий:' },
  ru: { locale: 'ru-RU', pick: 'Выбери день рождения:', today: 'С днём рождения! Он сегодня 🎉', left: days => `До дня рождения дней: ${days}`, next: 'Ближайший:' }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

const DAY = 1000 * 60 * 60 * 24

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

const box = addElem('div', section)
box.style.cssText = 'font-family: var(--main-font), system-ui, sans-serif; font-size: 16px; line-height: 24px; color: #dde;'

const label = addElem('label', box)
label.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; gap: 8px;'
addElem('span', label, { textContent: text.pick })

const input = addElem('input', label, { type: 'date' })
input.style.cssText = 'padding: 4px 8px; border: 1px solid #09b; border-radius: 8px; background: transparent; color: inherit; font: inherit; color-scheme: dark;'

const result = addElem('p', box)
result.style.marginTop = '16px'

input.onchange = () => {
  result.textContent = ''
  if (!input.value) return

  const birthday = new Date(input.value + 'T00:00')
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const next = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())
  if (next < today) next.setFullYear(next.getFullYear() + 1)

  const days = Math.round((next - today) / DAY)

  addElem('span', result, { textContent: days === 0 ? text.today : text.left(days) }).style.color = '#fa0'

  if (days > 0) {
    addElem('br', result)
    addElem('small', result, { textContent: text.next + ' ' + next.toLocaleDateString(text.locale, { weekday: 'long', day: 'numeric', month: 'long' }) })
  }
}
