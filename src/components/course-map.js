/**
 * The mind maps — the course's and the lessons' — opened over whatever page
 * is being read.
 *
 * The course map answers "where am I in the course": four concentric rings
 * from the core outwards, the topics that sit on the boundaries between
 * them, and the satellites that belong to no single ring. A lesson map is
 * the same kind of drawing for one subject: rings of depth around it. It
 * opens from the main menu (the course) or from the head of the lesson's
 * contents (the lesson), and it hangs off the body, because the start page
 * wants it too.
 *
 * The drawing itself is public/maps/course.html: one page for every map,
 * with its own small renderer and, on a local server, its own editor. Which
 * map it draws is in its address (?map=Classes). It is shown in a frame
 * rather than ported into a component, because porting would mean a second
 * copy of the same picture — and the one thing a map must never be is two
 * maps that disagree. There used to be a second renderer for the lessons;
 * there is not any more, for exactly that reason.
 *
 * The frame is given its address only on the first open. A 35 KB document
 * that draws two hundred boxes should not be built on a page nobody asked
 * it for.
 */
const { createElem } = require('../helpers').default
const { lang } = require('../configs').default

const WORDS = {
  ru: { title: 'Ментальная карта', close: 'Закрыть' },
  ua: { title: 'Ментальна карта', close: 'Закрити' },
  eng: { title: 'Mind map', close: 'Close' }
}

const styles = `
  *, *::before, *::after { box-sizing: border-box; }

  :host { font-family: var(--font-family, system-ui, sans-serif); }

  .sheet {
    display: none;
    position: fixed;
    inset: 0;
    z-index: 800;
    background: rgba(15, 23, 42, .6);
  }

  .sheet.shown { display: block; }

  .frame {
    position: absolute;
    inset: 16px;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    background: #0F172A;
    box-shadow: 0 16px 48px rgba(15, 23, 42, .5);
    overflow: hidden;
  }

  header {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid #1E293B;
    background: #111C33;
  }

  h3 { flex: 1; margin: 0; color: #E2E8F0; font-size: 16px; font-weight: 700; }

  .close {
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1px solid #334155;
    border-radius: 8px;
    background: none;
    color: #94A3B8;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
  }

  .close:hover { background: #1E293B; color: #fff; }

  iframe { flex: 1; width: 100%; border: 0; }

  @media screen and (max-width: 520px) {
    .frame { inset: 8px; }
    header { padding: 8px 12px; }
    h3 { font-size: 14px; }
  }
`

class CourseMap extends HTMLElement {
  constructor () {
    super()

    this.shadow = this.attachShadow({ mode: 'closed' })
    createElem('style', this.shadow).textContent = styles

    // Без подписей: их ставит open(), на языке, который выбран к тому
    // моменту. Написанные здесь, они остались бы языком, который был при
    // загрузке страницы, — а переключатель языка страницу не
    // перезагружает, он сообщает о смене воркеру.
    this.shadow.innerHTML += `
      <div class="sheet">
        <div class="frame">
          <header>
            <h3></h3>
            <button class="close" type="button">×</button>
          </header>
          <iframe loading="lazy"></iframe>
        </div>
      </div>
    `

    this.sheet = this.shadow.querySelector('.sheet')
    this.frame = this.shadow.querySelector('iframe')
    this.heading = this.shadow.querySelector('h3')
  }

  connectedCallback () {
    this.shadow.querySelector('.close').onclick = () => this.close()
    this.sheet.onclick = event => { if (event.target === this.sheet) this.close() }
    this.escape = event => { if (event.key === 'Escape') this.close() }

    // "Read it in the lesson" inside the frame. The frame cannot take the
    // reader there itself without reloading the whole application around
    // it, so it asks, and this is where the asking arrives.
    this.listen = event => {
      if (event.source !== this.frame.contentWindow) return
      const { courseMap, ref } = event.data || {}
      if (courseMap !== 'go' || typeof ref !== 'string') return

      this.close()
      this.goTo(ref)
    }
    window.addEventListener('message', this.listen)
  }

  /**
   * The lessons that have a map, from lessons/index.json — the registry the
   * build writes. Fetched once per page load; null when it cannot be read.
   */
  static listed () {
    if (!CourseMap.registry) {
      CourseMap.registry = fetch('lessons/index.json', { headers: { Accept: 'application/json' } })
        .then(response => response.ok ? response.json() : null)
        .then(data => data && Array.isArray(data.maps) ? data.maps : null)
        .catch(() => null)
    }
    return CourseMap.registry
  }

  /**
   * Whether a lesson has a map. The contents panel asks before offering the
   * way in, because a line that opens an apology is worse than no line.
   * Without the registry the file itself is asked: not knowing is not the
   * same as knowing there is none.
   */
  async has (page) {
    if (!/^[\w-]+$/.test(page || '')) return false
    const listed = await CourseMap.listed()
    if (listed) return listed.includes(page)
    try {
      return (await fetch(`maps/${page}.json`, { method: 'HEAD' })).ok
    } catch {
      return false
    }
  }

  /** page#Anchor: the same lesson is scrolled, another one is opened. */
  goTo (ref) {
    const [page, anchor] = ref.split('#')
    const here = location.search.slice(1) || 'start-page'

    if (page !== here) {
      location.href = `${location.pathname}?${page}${anchor ? `#${anchor}` : ''}`
      return
    }

    const target = anchor && document.getElementById(anchor)
    if (!target) return
    history.replaceState(null, '', `${location.pathname}${location.search}#${anchor}`)
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  disconnectedCallback () {
    document.removeEventListener('keydown', this.escape)
    window.removeEventListener('message', this.listen)
  }

  /** Without a name, the course map; with one, that lesson's map. */
  open (map) {
    // Подписи и язык — каждый раз заново.
    //
    // Переключатель языка не перезагружает страницу: он пишет выбор в
    // localStorage и сообщает воркеру, а всё, что успело назвать себя
    // раньше, остаётся на прежнем языке. Шапка этого окна так и
    // оставалась русской над английской картой.
    //
    // Карта внутри читает тот же localStorage, но читает его при
    // загрузке фрейма, поэтому язык стоит и в адресе: сменился — адрес
    // другой, и фрейм перечитывается. Не сменился — фрейм остаётся как
    // был, и читатель находит карту там, где её оставил.
    const words = WORDS[lang()] || WORDS.eng

    this.heading.textContent = words.title
    this.frame.setAttribute('title', words.title)

    const close = this.shadow.querySelector('.close')
    close.setAttribute('title', words.close)
    close.setAttribute('aria-label', words.close)

    const query = new URLSearchParams({ lang: lang() })
    if (map && map !== 'course') query.set('map', map)
    const address = `maps/course.html?${query}`

    // Not the src attribute: inside the frame the reader can go from a
    // lesson map to the course map and back, and the attribute still says
    // where the frame started. What it shows now is its own location.
    const wanted = new URL(address, location.href)
    let shown = null
    try {
      const { pathname, search } = this.frame.contentWindow.location
      shown = pathname + search
    } catch {}
    if (shown !== wanted.pathname + wanted.search) this.frame.setAttribute('src', address)

    this.sheet.classList.add('shown')
    document.addEventListener('keydown', this.escape)
  }

  close () {
    this.sheet.classList.remove('shown')
    document.removeEventListener('keydown', this.escape)
  }
}

customElements.define('course-map', CourseMap)

export default CourseMap
