/**
 * A ~~~js block, coloured by highlight.js (public/highlight.min.js) in the
 * colours of GitHub — the theme is in styles/codeStyles.js.
 *
 * The block is shown as it was written. It used to go in through innerHTML,
 * and sixty-eight blocks in the course write tags straight into their text —
 * '<p>' + text + '</p>', an HTML listing — which the browser turned into
 * elements: the tags vanished, and the code the reader saw was not the code in
 * the lesson. Now the text is read as text, entities and all: &lt;div> that a
 * lesson wrote to be safe still comes out as <div>.
 *
 * A language highlight.js does not know is left plain rather than guessed.
 *
 * Over the box, two tabs switch the colours between GitHub and VS Code for
 * the whole course (components/code-theme-tabs.js).
 */
export function createCodeSnippet (fragment, lang) {
  const div = document.createElement('div')
  div.appendChild(document.createElement('code-theme-tabs'))
  const pre = div.appendChild(document.createElement('pre'))
  const code = pre.appendChild(document.createElement('code'))

  code.textContent = codeText(fragment.trim())
  highlightCode(code, lang)

  Array.from(document.getElementsByClassName('preloader')).forEach(elem => elem.remove())
  return div
}

/** The text of a block as written: entities decoded, tags left as tags. */
export function codeText (source) {
  // A textarea's content is parsed as text, not markup, so this decodes
  // &lt; and &#95; without turning <p> into an element.
  const area = document.createElement('textarea')
  area.innerHTML = source
  return area.value
}

export function highlightCode (code, lang) {
  const language = String(lang || '').toLowerCase()
  code.setAttribute('data-language', language)

  if (typeof hljs === 'undefined' || !hljs.getLanguage(language)) return

  code.classList.add(`language-${language}`)
  hljs.highlightElement(code)

  if (language === 'js' || language === 'javascript') markNames(code)
}

/*
 * The names highlight.js leaves as plain text — variables, parameters,
 * properties, the method in console.log. VS Code colours them: a name in light
 * blue, a name that is called in yellow, and GitHub colours a call in purple.
 *
 * What highlight.js recognised is already in a span of its own — strings,
 * comments, keywords — so a word still lying in plain text can only be a name.
 * No list of the page's names is needed: the text left over says it.
 */
const NAME = /#?[A-Za-z_$][\w$]*/g
const CONTAINERS = ['hljs-params', 'hljs-subst']

function markNames (code) {
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      const parent = node.parentNode
      return parent === code || CONTAINERS.some((name) => parent.classList.contains(name))
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT
    }
  })

  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)

  for (const node of nodes) {
    const text = node.nodeValue
    if (!NAME.test(text)) continue
    NAME.lastIndex = 0

    const fragment = document.createDocumentFragment()
    let last = 0
    for (const match of text.matchAll(NAME)) {
      const end = match.index + match[0].length
      fragment.append(text.slice(last, match.index))
      const span = document.createElement('span')
      // A name followed by a bracket is called — or declared, as a method is.
      span.className = /^\s*\(/.test(text.slice(end)) ? 'hl-call' : 'hl-name'
      span.textContent = match[0]
      fragment.append(span)
      last = end
    }
    fragment.append(text.slice(last))
    node.replaceWith(fragment)
  }
}
