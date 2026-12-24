import { errorAndWarning } from './errorAndWarning'
import { blackClass } from './blackClass'

const { minifier, getIconsWorker } = require('../helpers').default

const worker = getIconsWorker()

let rawSource = `
.tab-1 {
  margin-left: 16px;
}
.tab-2 {
  margin-left: 36px;
}
.tab-3 {
  margin-left: 48px;
}
.tab-4 {
  margin-left: 64px;
}

.tooltip-text {
  position: fixed;
  padding: 8px 12px;
  border-radius: 4px;
  border: solid 1px #ddd;
  background: #fafafa;
  z-index: 510;
  box-shadow: 4px 4px 8px #0008;
}

.logic-or-operator:before {
  content: '||'
}

*:active, *:hover, *:focus  {
  outline:  none;
}

hr {
  margin:  32px 0;
  height:  1px;
  border-top:  solid 1px #f50;
  border-bottom:  solid 1.2px #09b;
  background:  transparent;
}

.icon {
  min-width: 32px;
  min-height: 32px;
  border-radius: 50%;
  border: solid 2px #fff;
  box-shadow: 2px 2px 2px #00000090;
  background-color: #057;
  background-image: url(--icon);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 55%;
  background-blend-mode: luminosity;
}

::selection  {
  background-color:  #09b;
  color:  white;
}

.bordered  {
  border:  solid 1px #bbb;
  padding:  4px 16px 16px;
  margin:  8px 0 -24px 0;
  box-shadow:  1px -1px 3px #00000050;
  border-top-left-radius:  4px;
  width:  max-content;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
}

.rule {
  margin: 24px 0;
  padding: 16px 24px;
  border-left: solid 8px #09b;
  border-radius: 16px;
  background: #0099bb14;
}

.chip {
  display: inline-block;
  border-radius: 28px;
  padding: 4px 12px;
  margin: 0 4px 4px 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-align: left;
}

.chip.spec {
  background: #970;
  color: #fff;
}

.chip.pure {
  background: #09b;
  color: #fff;
}

.chip.mutates {
  background: #fa0;
  color: #000;
}

.slogan  {
  display:  inline-block;
  transform:  rotate(-15deg) translate(50%, 48px);
  width:  60%;
  margin-bottom:  64px;
  color:  #f0f;
  font-family:  var(--funny-font);
  font-size:  18px;
  letter-spacing:  2px;
  font-weight:  bold;
}

main  {
  padding: 24px 32px 48px 48px;
  box-sizing:  border-box;
  max-width:  900px;
  width:  100%;
  margin-bottom:  24px;
  background:  var(--back-color);
}

div  {
  text-align:  justify;
  line-height:  1.8rem;
  max-width:  100%;
  margin:  16px 0;
}

div:empty  {
  margin:  0;
  padding:  0;
}

div  >  small  {
  line-height:  0;
}

img,  button,  input  {
  -webkit-user-select:  none;
  -moz-user-select:  none;
  user-select:  none;
}

img  {
  display: block;
  max-width:  90%;
  margin:  8px auto;
  vertical-align:  middle;
}

/* A tall picture in a window of its own — ![scroll](…) in a lesson.
   The page keeps its length and the reader scrolls the picture inside the
   frame; the corner grip makes the frame taller for a closer look.

   The height is set, not capped: a cap and a grip contradict each other —
   dragging past max-height does nothing, and the invitation to drag would
   be a lie. Only a picture taller than the window is written this way, so
   there is nothing for the set height to leave empty. */
.scroll-box  {
  max-width:  90%;
  height:  60vh;
  margin:  16px auto;
  overflow:  auto;
  resize:  vertical;
  border:  solid 1px #ccc;
  border-radius:  8px;
  background:  #fafafa;
}

.scroll-box  >  img  {
  max-width:  100%;
  margin:  0;
}

/* On a narrow screen the picture keeps its own size and the window scrolls
   sideways as well. Squeezed into 320 points it would be a thumbnail of a
   report rather than a report: the letters in it are small to begin with. */
@media (max-width: 760px) {
  .scroll-box  {
    max-width:  100%;
  }
  .scroll-box  >  img  {
    max-width:  none;
  }
}

a.visible-anchor  {
  text-decoration:  none;
  color:  #079;
  font-weight:  bold;
  padding:  8px 36px 8px 8px;
  background-position: right 8px center;
  background-repeat: no-repeat;
  background-size: 24px;
}

a.visible-anchor:hover  {
  background-color:  #eee;
  color:  #09b;
  text-decoration:  #09b;
}
a.visible-anchor  >  span  {
  vertical-align:  middle;
}

a.page-link {
  text-decoration:  none;
  color:  #079;
  font-weight:  bold;
}

a > span {
  vertical-align: middle;
}

h1, h2 {
  color: #079;
}
h3, h4 {
  color: #579;
}

table  {
  margin-bottom: 16px;
  border-collapse: collapse;
}

td {
  border: solid 1px #ddd;
  padding: 8px 12px;
  text-align: center;
}

td > * {
  margin: 0;
  font-size: 0.8rem;
  text-align: left;
}

menu-component {
  position: fixed;
  top: 8px;
  z-index: 500;
  cursor: pointer;
}

@media screen and (max-width: 900px)  {
  main  {
    padding: 48px 16px 48px 32px;
  }
}

@media screen and (max-width: 480px), screen and (max-height: 480px) {
  main  {
    padding: 24px 0px 24px 0px;
  }
  h1 { font-size: 1.2rem; }
  h2 { font-size: 1.0rem; }
  h3 { font-size: 0.9rem; }
  div { font-size: 0.8rem; }
  .slogan {
    transform: rotate(-15deg) translate(10%, 48px);
    width: 80%;
  }
  .black {
    margin: 0;
  }
}

.grid-component {
  width: 100%;
  display: grid;
  grid-template-columns: calc(50% - 20px) calc(50% - 20px);
  align-items: center;
  margin-inline: 0;
}

/* @@@@ on its own is two columns; @@@@ 1, @@@@ 3 and @@@@ 4 are also in use. */
.grid-component[data-columns="1"] {
  grid-template-columns: 100%;
}

.grid-component[data-columns="3"] {
  grid-template-columns: repeat(3, calc(33.333% - 20px));
}

.grid-component[data-columns="4"] {
  grid-template-columns: repeat(4, calc(25% - 20px));
}

/* On a phone, one column whatever the block asked for. */
@media (max-width: 600px) {
  .grid-component,
  .grid-component[data-columns] {
    grid-template-columns: 100%;
  }
}

.grid-component > * {
  display: block;
  width: max-content;
  height: max-content;
  padding: 0;
  margin: 0;
  border: 0;
  box-shadow: none;
}

.grid-component > *:first-child {
  justify-self: start;
}

.grid-component > *:last-child {
  justify-self: end;
}

.condition-expression,
.first-expression,
.second-expression {
  padding: 8px 12px;
  border-radius: 8px;
  color: #fff;
}

.condition-expression {
  background: #09b;
}

.first-expression {
  background: #090;
}

.second-expression {
  background: #770;
}

.ternary-sign {
  margin-inline: 12px;
  font-size: 20px;
  font-weight: bold;
  color: #f50;
}

::-webkit-scrollbar  {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track  {
  background: #079;
  box-shadow: inset 0 0 1px #00000070;
  border-radius: 1px;
}

::-webkit-scrollbar-thumb  {
  background:  #f50;
  border-radius: 1px;
}

::-webkit-scrollbar-thumb:hover  {
  background:  #fa0;
}
` + errorAndWarning + blackClass

export const pageStyles = new Promise(resolve => {
  worker.addEventListener('message', function listener (event) {
    const { route, iconList, error, response } = event.data
    if (route !== 'page') return

    // This asks for the route's own icons and sends no list, so the answer to
    // it carries none either. Answers that do carry one belong to a page or a
    // spoiler asking for the icons it found in its text, and taking one of
    // those here would paint the page with somebody else's icon set.
    if (iconList) return

    worker.removeEventListener('message', listener)

    if (error || !response) {
      console.error(error || 'There is no response from icons worker!')
    }

    Object.keys(response).forEach(key => {
      rawSource = rawSource.includes(`--${key}`) ? rawSource.replaceAll(`url(--${key})`, `url(${response[key]})`) : rawSource
    })

    resolve(minifier(rawSource))
  })
  worker.postMessage({ route: 'page' })
})
