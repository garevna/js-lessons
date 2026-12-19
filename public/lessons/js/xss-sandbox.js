// The guestbook from the practice on XSS.
//
// A small page with comments lives in an iframe with sandbox="allow-scripts":
// its code runs, but in a world of its own, with no way to reach the lesson.
// The reader posts a comment either as it is or through escapeHtml, built
// from replaceAll, and sees what the browser makes of it. As it is, the img
// with a broken src fires onerror, and its code replaces the whole page
// with XSS; escaped, the same string is just letters.

const section = document.body

const texts = {
  eng: {
    comment: 'Comment:',
    raw: 'Post as it is',
    safe: 'Post through escapeHtml',
    reset: 'Reload the page',
    page: 'The site’s page',
    hacked: 'The browser built an img, the picture failed to load, onerror ran the hacker’s code, and it replaced the whole page.',
    shown: 'The string went in as text: &lt; is drawn as “<”, but no tag starts with it, so nothing runs.',
    script: 'innerHTML does not run a script tag that it inserts, so this attack fails. That is why hackers use onerror.'
  },
  ua: {
    comment: 'Коментар:',
    raw: 'Опублікувати як є',
    safe: 'Опублікувати через escapeHtml',
    reset: 'Перезавантажити сторінку',
    page: 'Сторінка сайту',
    hacked: 'Браузер створив img, картинка не завантажилася, onerror запустив код хакера, і той замінив усю сторінку.',
    shown: 'Рядок потрапив як текст: &lt; малюється як «<», але тег із нього не починається, тож нічого не запускається.',
    script: 'innerHTML не запускає тег script, який вставляє, тож ця атака не вдалася. Тому хакери й беруть onerror.'
  },
  ru: {
    comment: 'Комментарий:',
    raw: 'Опубликовать как есть',
    safe: 'Опубликовать через escapeHtml',
    reset: 'Перезагрузить страницу',
    page: 'Страница сайта',
    hacked: 'Браузер создал img, картинка не загрузилась, onerror запустил код хакера, и тот заменил всю страницу.',
    shown: 'Строка попала как текст: &lt; рисуется как «<», но тег с него не начинается, так что ничего не запускается.',
    script: 'innerHTML не запускает тег script, который вставляет, так что эта атака не удалась. Поэтому хакеры и берут onerror.'
  }
}

let language
try { language = localStorage.getItem('lang') } catch {}

const text = texts[language] || texts.eng

// The lesson runs a demo with every "document" + ".body" in its text replaced
// by the block below the button, strings included. These two are code for
// the sandboxed page, where the real one is meant, so they are put together.
const BODY = ['document', 'body'].join('.')

const ATTACKS = [
  `<img src="x" onerror="${BODY}.innerHTML = String.fromCharCode(88, 83, 83)">`,
  `<script>${BODY}.innerHTML = 'XSS'</script>`,
  'Nice lesson, thanks!'
]

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;')

const PAGE = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; padding: 8px 12px; font: 14px/20px system-ui, sans-serif; color: #223; background: #f4f6fa; }
  h3 { margin: 0 0 4px; font-size: 15px; }
  p { margin: 4px 0; padding: 4px 8px; border-radius: 8px; background: #fff; word-break: break-all; }
</style></head><body>
<h3>Guestbook</h3>
<div id="posts"><p><b>Ann:</b> Cool site!</p></div>
<script>
  addEventListener('message', function (event) {
    var post = document.createElement('p')
    post.innerHTML = '<b>Guest:</b> ' + event.data
    document.getElementById('posts').appendChild(post)
  })
</script>
</body></html>`

const addElem = (tagName, parent, props = {}) =>
  Object.assign(parent.appendChild(document.createElement(tagName)), props)

addElem('style', section, {
  textContent: `
    .xss { font-family: var(--main-font), system-ui, sans-serif; font-size: 14px; line-height: 20px; color: #dde; }
    .xss label { display: block; margin-bottom: 4px; }
    .xss textarea { box-sizing: border-box; width: 100%; padding: 4px 8px; border: 1px solid #09b; border-radius: 8px;
      background: transparent; color: #fa5; font: 13px/20px 'Roboto Mono', Consolas, Menlo, monospace; resize: vertical; }
    .xss .row { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
    .xss button { padding: 4px 12px; border-radius: 8px; border: 1px solid #09b; background: transparent; color: #dde; font: inherit; cursor: pointer; }
    .xss button.raw { border-color: #f66; }
    .xss button.safe { border-color: #4c8; }
    .xss .examples button { padding: 0 8px; font: 12px/20px 'Roboto Mono', Consolas, Menlo, monospace; color: #aab; border-color: #445; }
    .xss iframe { width: 100%; height: 120px; border: 0; border-radius: 8px; background: #f4f6fa; }
    .xss .caption { margin: 8px 0 4px; color: #aab; }
    .xss .note { min-height: 20px; margin: 8px 0 0; }
  `
})

const box = addElem('div', section, { className: 'xss' })

addElem('label', box, { textContent: text.comment })
const input = addElem('textarea', box, { rows: 2, value: ATTACKS[0], spellcheck: false })

const examples = addElem('div', box, { className: 'row examples' })
ATTACKS.forEach((attack) => {
  addElem('button', examples, {
    textContent: attack.length > 24 ? attack.slice(0, 22) + '…' : attack,
    title: attack,
    onclick: () => { input.value = attack }
  })
})

const row = addElem('div', box, { className: 'row' })
const note = addElem('p', box, { className: 'note' })

addElem('p', box, { className: 'caption', textContent: text.page })
const frame = addElem('iframe', box, { title: text.page })
frame.setAttribute('sandbox', 'allow-scripts')

// The block is 320 pixels when it opens; this demo is taller, and the note
// under the buttons can add lines, so the height follows the content.
const fit = () => { section.style.height = `${box.offsetHeight + 32}px` }

const reload = () => {
  frame.srcdoc = PAGE
  note.textContent = ''
  fit()
}

const post = (escaped) => {
  const value = escaped ? escapeHtml(input.value) : input.value
  frame.contentWindow.postMessage(value, '*')

  note.textContent = ''
  if (escaped) say('✓ ', '#4c8', text.shown)
  else if (/<img/i.test(input.value)) say('✗ ', '#f66', text.hacked)
  else if (/<script/i.test(input.value)) say('', '', text.script)
  fit()
}

const say = (mark, color, words) => {
  addElem('span', note, { textContent: mark }).style.color = color
  note.append(words)
}

addElem('button', row, { className: 'raw', textContent: text.raw, onclick: () => post(false) })
addElem('button', row, { className: 'safe', textContent: text.safe, onclick: () => post(true) })
addElem('button', row, { textContent: text.reset, onclick: reload })

reload()
