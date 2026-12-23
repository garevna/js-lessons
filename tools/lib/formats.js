/**
 * Word formats: content/formats.json.
 *
 * A format is a set of marks — "**", "^^", "~", "_" — and the order they are
 * written in changes nothing on the page: **~_var_~** and **_~var~_** look
 * the same. So a format is stored as the set, and written in one order.
 *
 * The black ground needs no second table: there the code box (~) is a white
 * patch on black and ^^ shrinks text that is already small, so both are
 * dropped and whatever is left stays. Nothing left means italic.
 *
 *   keyword  **~_var_~**   on black  **_var_**
 *   value    ~_null_~      on black  _null_
 *   concept  **^^Lexical Environment^^**   on black  **Lexical Environment**
 *
 * Which words get which format is a list per format ("auto"), plus a pattern
 * for the one rule that needs no list: everything in [[double brackets]].
 * Words that are also plain English ("function", "this", "new") are listed
 * under notEnglish and left alone in the English text, where "a function is
 * an object" is a sentence and not code.
 *
 * What is never touched: code and console blocks, tests and code-fix tasks,
 * headings (the anchors are built from them), link and image text, inserted
 * demos, chips and buttons — and a word inside a span that is already open
 * with one of the format's own marks, where wrapping it would nest the mark
 * inside itself and break the span.
 */

const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '../../content/formats.json')
const ORDER = ['**', '^^', '~', '_']

const load = () => JSON.parse(fs.readFileSync(FILE, 'utf8'))

/**
 * The word in its format: marks outside in, then back out.
 *
 * Small text gets the black-ground treatment too: ~ draws code, and code is
 * already smaller, so ~ inside ^^ … ^^ would shrink it twice; and ^^ inside
 * ^^ shrinks nothing more. Bold and italic stay, as on black.
 */
const wrap = (marks, word, black) => {
  let set = ORDER.filter(mark => marks.includes(mark))
  if (black) {
    set = set.filter(mark => mark !== '~' && mark !== '^^')
    if (!set.length) set = ['_']
  }
  return set.join('') + word + [...set].reverse().join('')
}

/** "**~_" → ['**', '~', '_']; null when there is something that is not a mark. */
const tokens = (text) => {
  const out = []
  for (let i = 0; i < text.length;) {
    const two = text.slice(i, i + 2)
    if (two === '**' || two === '^^') { out.push(two); i += 2 } else if ('~_*'.includes(text[i])) { out.push(text[i]); i += 1 } else return null
  }
  return out
}

const sameSet = (a, b) => a.length === b.length && a.every(mark => b.includes(mark))
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** One regular expression for a language: the longest names first. */
const matcher = (config, lang) => {
  const words = []
  for (const [format, rule] of Object.entries(config.auto)) {
    if (rule.pattern) words.push({ format, source: rule.pattern })
    if (rule.dotted) {
      words.push({ format, source: `(?:${rule.dotted.map(esc).join('|')})(?:\\.(?:__[A-Za-z]+__|[A-Za-z_$][\\w$]*(?<!_)))+(?:\\(\\))?`, dotted: true })
    }
    for (const word of rule.everywhere || []) words.push({ format, source: esc(word), length: word.length })
    // In English these are words of the language too: only a place the
    // author has already marked as code is redrawn, a bare one is prose.
    for (const word of rule.notEnglish || []) {
      words.push({ format, source: esc(word), length: word.length, markedOnly: lang === 'eng' })
    }
  }
  // Patterns first (a dotted chain must win over its first name), then the
  // longer names before the shorter ones they start with.
  words.sort((a, b) => (b.length === undefined) - (a.length === undefined) || (b.length || 0) - (a.length || 0))
  const groups = words.map(w => `(${w.source})`)
  // Not part of a longer name, not a property (obj.this, this.x), not a call
  // or an index (window['x']) — those are code written in the text. An
  // underscore next to the word is italic (_null_), unless it glues the word
  // to another name: my_var, __proto__, var_2.
  const regex = new RegExp(`(?<![A-Za-z0-9$.\\-]|[\\w$]_)(?:${groups.join('|')})(?![A-Za-z0-9$]|_[\\w$]|\\.[A-Za-z]|[([])`, 'g')
  return { regex, formats: words.map(w => w.format), markedOnly: words.map(w => !!w.markedOnly) }
}

// Inside a line: the stretches a format must not reach into.
const PROTECTED = [
  /!?\[(?:!\[[^\]\n]*\]|[^\]\n])*\]\([^)\n]*\)/g, // links and pictures, an icon inside the link text too
  /!\[[^\]\n]*\]/g, // icons
  /\{\{\{[^}\n]*\}\}\}/g, // inserted demos
  /<[^>\n]+>/g, // html
  /https?:\/\/\S+/g,
  /⟪[^⟫\n]*⟫/g, // heading anchors
  /◇◇.*?◇◇|▲▲.*?▲▲|△△.*?△△/g, // chips
  /:::.*?:::|%%%.*?%%%/g // buttons
]

const mask = (line) => {
  let out = line
  for (const re of PROTECTED) out = out.replace(re, (m) => '\u0001'.repeat(m.length))
  return out
}

/** Which marks are open at a position: counted from the start of the line. */
const openAt = (text, end) => {
  const open = { '**': false, '^^': false, '~': false, _: false }
  for (let i = 0; i < end;) {
    const two = text.slice(i, i + 2)
    if (two === '**' || two === '^^') { open[two] = !open[two]; i += 2; continue }
    if (text[i] === '~') open['~'] = !open['~']
    if (text[i] === '_') {
      // Italic only where an underscore is not inside a word (my_var, __proto__).
      const before = text[i - 1] || ' '
      const after = text[i + 1] || ' '
      if (!/[\p{L}\p{N}_]/u.test(before) || !/[\p{L}\p{N}_]/u.test(after)) open._ = !open._
    }
    i += 1
  }
  return open
}

/** Black stretches of a line: •• … •• pairs; a line that opens with •• and never closes is black to its end. */
const blackRanges = (line) => {
  const at = [...line.matchAll(/••/g)].map(m => m.index)
  const ranges = []
  for (let i = 0; i + 1 < at.length; i += 2) ranges.push([at[i], at[i + 1]])
  if (at.length % 2 && /^\s*••/.test(line)) ranges.push([at[at.length - 1], line.length])
  return ranges
}

/**
 * Apply the formats to a built page. Returns the new text; every place is
 * reported to note(kind, details) when given: "new" (a bare word gets its
 * format), "same" (already written in it), "changed" (written in another
 * one), "skipped" (inside an open span, or inside code).
 */
const apply = (text, lang, config = load(), note = () => {}) => {
  const { regex, formats, markedOnly } = matcher(config, lang)
  const marks = config.formats
  let fence = null // the closing line of the block we are in
  let black = false

  return text.split('\n').map((line, n) => {
    if (fence) {
      if (fence.test(line)) fence = null
      return line
    }
    if (/^\s*~~~/.test(line)) { fence = /^\s*~~~/; return line }
    if (/^\s*♣{4}\s*$/.test(line)) { fence = /^\s*♣{4}\s*$/; return line }
    if (/^\s*♠{4}/.test(line)) { fence = /^\s*♠{4}\s*$/; return line }
    if (/^\s*•{4}/.test(line)) { black = !black; return line }
    if (/^#{1,6}\s/.test(line) || /^\^{3}/.test(line) || /^!!\[/.test(line)) return line
    // A test question: →→→ question | options | answer →→→. The answer is
    // compared with the option as written, so the line keeps every character.
    if (/→→→/.test(line)) return line

    const masked = mask(line)
    const blacks = black ? [[0, line.length]] : blackRanges(line)
    let out = ''
    let last = 0
    regex.lastIndex = 0
    for (let m; (m = regex.exec(masked));) {
      const word = line.slice(m.index, m.index + m[0].length)
      const which = m.slice(1).findIndex(g => g !== undefined)
      const format = formats[which]
      const want = marks[format]

      // The marks written right around the word, and how many of them are its own.
      let ls = m.index
      while (ls > 0 && '*_~^'.includes(masked[ls - 1])) ls--
      let re = m.index + m[0].length
      while (re < masked.length && '*_~^'.includes(masked[re])) re++
      const left = tokens(masked.slice(ls, m.index)) || []
      const right = tokens(masked.slice(m.index + m[0].length, re)) || []
      let k = Math.min(left.length, right.length)
      while (k > 0 && !sameSet(left.slice(left.length - k), right.slice(0, k))) k--
      const own = left.slice(left.length - k)
      const start = m.index - own.join('').length
      const end = m.index + m[0].length + own.join('').length

      // A bare English word: prose, nothing to report.
      if (markedOnly[which] && !own.length) continue

      const where = { lang, line: n + 1, word, format, text: line.trim().slice(0, 160) }
      const open = openAt(masked, start)
      const isBlack = blacks.some(([a, b]) => start > a && start < b)
      // ^^ open is not a reason to skip: inside small text the word is drawn
      // without ~ and ^^ (see wrap). Any other mark of the format already
      // open would nest inside itself.
      if (open['~'] || want.some(mark => mark !== '^^' && open[mark])) {
        note('skipped', { ...where, why: open['~'] ? 'внутри кода' : 'внутри открытой разметки' })
        continue
      }
      // 'function' in quotes is a string, not the keyword.
      if (/['"`«]/.test(masked[start - 1] || '') && /['"`»]/.test(masked[end] || '')) {
        note('skipped', { ...where, why: 'в кавычках' })
        continue
      }
      // (String) or (JSON): an argument in code, or an abbreviation explained.
      if (masked[start - 1] === '(' && masked[end] === ')' && !own.length) {
        note('skipped', { ...where, why: 'в скобках' })
        continue
      }
      // In Russian or Ukrainian text a Latin word next to another Latin word
      // is a phrase — Simple Object Access Protocol, function addElem — and
      // formatting one word of it would cut the phrase in two.
      if (lang !== 'eng' && (/[A-Za-z][\w$]*[*_~^]*\s+$/.test(masked.slice(0, start)) || /^[*_~^]*\s+[*_~^]*[A-Za-z]/.test(masked.slice(end)))) {
        note('skipped', { ...where, why: 'в латинской фразе' })
        continue
      }
      const small = open['^^']
      const target = wrap(want, word, isBlack || small)
      const was = line.slice(start, end)
      const kind = !own.length ? 'new' : sameSet(own, tokens(target.slice(0, target.indexOf(word))) || []) ? 'same' : 'changed'
      note(kind, { ...where, was, now: target, black: isBlack, small, start, end })
      out += line.slice(last, start) + target
      last = end
      regex.lastIndex = end
    }
    return out + line.slice(last)
  }).join('\n')
}

module.exports = { load, wrap, apply, FILE }
