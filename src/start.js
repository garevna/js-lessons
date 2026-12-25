import './css/main.css'

import { pageCodeStyles } from './styles/codeStyles'
import { currentCodeTheme } from './components/code-theme-tabs'

import './components/glitch'
import './components/plunker-logo'

import './components/footer'
import './components/lang-switcher'
import './components/menu-component'
import './components/spoiler-class'
import './components/console-demo'
import './components/test-series'
import './components/picture-slider'
import './components/spoiler-component'
import './components/script-spoiler'
import './components/codeOutputComponent'
import './components/test-component'
import './components/quiz-card'
import './components/code-fix'

import './components/course-map'
import './components/page-component'

import './components/welcome-win'
import './components/feedback-widget'
import './components/funny-slogan'

const { createPath, createElem } = require('./helpers').default

// Code is coloured by highlight.js in GitHub's colours; the theme is one
// string for the document and for the shadow trees alike.
createElem('style', document.head).textContent = pageCodeStyles
// GitHub or VS Code, as the reader last chose with the tabs over a code box.
document.documentElement.dataset.codeTheme = currentCodeTheme()

const favicon = Object.assign(createElem('link', document.head), {
  rel: 'shortcut icon',
  type: 'image/x-icon',
  href: createPath('icons','personage-icon.ico')
})

// The course map lives on the body, not on a lesson: it is wanted on the
// start page as well, where there is no <page-element> to hang it on. The
// frame inside it stays empty until the map is first asked for.
document.body.appendChild(document.createElement('course-map'))

window.onscroll = window.onwheel = function (event) {
  const { scrollTop, scrollHeight } = document.documentElement
  const offset = scrollHeight - scrollTop - window.innerHeight
  document.querySelector('main-menu-component')
    .dispatchEvent(Object.assign(new Event('scroll'), { offset }))

  const welcome = document.querySelector('welcome-win')
  welcome && welcome.remove()
}

// A resize listener used to be here, forwarding the event to every @@@@ grid
// so each could rewrite its own inline style. The grids are laid out by
// .grid-component in pageStyles.js now, and a media query narrows them to one
// column on a phone, so there is nothing to forward.
