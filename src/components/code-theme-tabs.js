/**
 * Two tabs over the top right corner of a code box — GitHub and VS Code — that
 * switch how code is coloured, for the whole course at once.
 *
 * The switch is one attribute on <html>: data-code-theme. The colours are
 * custom properties chosen by it (styles/codeStyles.js), so every code box on
 * the page, in the document or in a shadow tree, repaints by itself. The tabs
 * only have to know which of them is active, and hear when another set of
 * tabs changes it.
 *
 * The active tab is drawn as an editor tab: the colour of the code box under
 * it, joined to it, with a thin line along its top — orange as on GitHub, blue
 * as in VS Code. The other one is pale.
 *
 * The choice is kept in localStorage, so the next lesson opens in it.
 */
const STORAGE_KEY = 'code-theme'
const EVENT = 'code-theme-change'
const THEMES = ['github', 'vscode']

const ICONS = {
  // Simple Icons, CC0: the GitHub mark and the Visual Studio Code logo.
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  vscode: 'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z'
}

const TITLES = { github: 'GitHub', vscode: 'VS Code' }

const STYLE = `
  :host {
    display: flex;
    justify-content: flex-end;
    gap: 4px;
    margin: 8px 8px 0 0;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 28px;
    padding: 0;
    border: 0;
    border-top: solid 2px transparent;
    border-radius: 8px 8px 0 0;
    background: #ececec;
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.2s, background 0.2s;
  }

  button:hover { opacity: 0.9; }

  button:focus-visible { outline: solid 2px #09b; outline-offset: 2px; }

  svg { width: 16px; height: 16px; fill: #6a737d; }

  button[aria-pressed="true"] {
    background: var(--code-bg, #fff);
    border-top-color: var(--code-tab-accent, #fd8c73);
    box-shadow: 0 -2px 4px #00000026;
    opacity: 1;
    cursor: default;
  }

  button[aria-pressed="true"] svg { fill: var(--code-tab-icon, #24292e); }
`

export const currentCodeTheme = () => {
  let saved = null
  try { saved = localStorage.getItem(STORAGE_KEY) } catch (error) {}
  return THEMES.includes(saved) ? saved : 'github'
}

export const setCodeTheme = (theme) => {
  if (!THEMES.includes(theme)) return
  document.documentElement.dataset.codeTheme = theme
  try { localStorage.setItem(STORAGE_KEY, theme) } catch (error) {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: theme }))
}

class CodeThemeTabs extends HTMLElement {
  constructor () {
    super()
    this.shadow = this.attachShadow({ mode: 'open' })
    this.shadow.innerHTML = `<style>${STYLE}</style>` + THEMES.map((theme) => `
      <button type="button" data-theme="${theme}" title="${TITLES[theme]}" aria-label="${TITLES[theme]}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[theme]}"/></svg>
      </button>`).join('')

    this.buttons = [...this.shadow.querySelectorAll('button')]
    this.buttons.forEach((button) => { button.onclick = () => setCodeTheme(button.dataset.theme) })
    this.update = this.update.bind(this)
  }

  connectedCallback () {
    window.addEventListener(EVENT, this.update)
    this.update()
  }

  disconnectedCallback () {
    window.removeEventListener(EVENT, this.update)
  }

  update () {
    const active = document.documentElement.dataset.codeTheme || currentCodeTheme()
    this.buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.theme === active)))
  }
}

customElements.define('code-theme-tabs', CodeThemeTabs)
