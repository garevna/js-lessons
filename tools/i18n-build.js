#!/usr/bin/env node
/**
 * Builds public/lessons/{ru,eng,ua}/*.md from content/.
 *
 *   node tools/i18n-build.js            every page
 *   node tools/i18n-build.js var        one page
 *
 * A page is a skeleton, one message file holding all three languages, and one
 * table of fragments — the inline code and link targets hidden from
 * translators. This puts them back together. Nothing else writes
 * public/lessons; editing those files directly means losing the edit on the
 * next build.
 *
 * An empty translation falls back to Russian, so a half-translated page
 * renders: translated paragraphs in the chosen language, the rest still in
 * Russian. That is what makes it possible to translate a page over several
 * sittings without ever publishing a broken one.
 *
 * A language only gets a file when the page has at least one translated key.
 * Writing all 167 pages in every language would tell the menu that everything
 * is translated, when most of it would be Russian text under an English name.
 */

const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const CONTENT = path.join(root, 'content')
const LESSONS = path.join(root, 'public/lessons')

const REFERENCE = 'ru'
const LANGS = ['ru', 'eng', 'ua']
const { resolve } = require('./lib/phrase-refs')
const terms = require('./lib/terms')
const formats = require('./lib/formats')
const { convertStringForAnchor } = require('../src/configs/convertStringForAnchor')

const HEADING = /^#{1,6}\s+\S/

/**
 * The anchor a heading answers to, written into the page at build time.
 *
 *   ## ![ico-25 icon] Супер в литералах объектов⟪super_in_object_literals⟫
 *
 * The id used to be made from whatever the heading said in the language being
 * read, so the same section was #super_v_lyteralakh_obъektov in Russian and
 * #super_in_object_literals in English. Switch language with a section open
 * and the address in the bar no longer pointed at anything.
 *
 * The build is the only place that can settle this, because it is the only
 * place that has all three languages at once. Every language gets the English
 * anchor; where a heading has no English yet it gets the Russian one, which is
 * still the same in all three.
 */
const headingText = (line) => line
  .replace(/^#{1,6}\s+/, '')
  .replace(/!\[[^\]]*\]/g, '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .trim()

const args = process.argv.slice(2)
const check = args.includes('--check')
const only = args.find((a) => !a.startsWith('--'))

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

const book = readJson(path.join(CONTENT, 'phrases.json')) || {}
const dictionary = terms.load()
const formatRules = formats.load()

const pages = fs.readdirSync(path.join(CONTENT, 'lessons'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''))
  .filter((p) => !only || p === only)
  .sort()

if (!pages.length) {
  console.error(only ? `no content/lessons/${only}.md` : 'no pages in content/lessons')
  process.exit(1)
}

/**
 * Pages with no translation system: the 404s and the offline notice.
 *
 * They have no skeleton and no keys, because they have nothing to gain from
 * them — no prose to reuse, no phrase to share, and a 404 says the same short
 * thing every time. They are written directly in content/static and copied
 * here unchanged.
 *
 * They still go through this rather than being edited in public/lessons, so
 * there is one rule and not two: content/ is where you write, public/lessons is
 * what the build produces.
 */
function copyStatic () {
  const from = path.join(CONTENT, 'static')
  if (!fs.existsSync(from)) return

  const walk = (dir, into) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'README.md') continue

      const source = path.join(dir, entry.name)
      if (entry.isDirectory()) { walk(source, path.join(into, entry.name)); continue }
      if (!entry.name.endsWith('.md')) continue

      const target = path.join(into, entry.name)
      const out = fs.readFileSync(source, 'utf8')
      const before = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : null
      if (before === out) continue

      if (check) { stale.push(path.relative(LESSONS, target).split(path.sep).join('/')); continue }

      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, out)
      written += 1
    }
  }

  walk(from, LESSONS)
}

let written = 0
let skipped = 0
const stale = []
const problems = []

for (const page of pages) {
  const skeleton = fs.readFileSync(path.join(CONTENT, 'lessons', `${page}.md`), 'utf8')
  const fragments = readJson(path.join(CONTENT, 'fragments', `${page}.json`)) || []
  // A page can legitimately have no message file: if every key in its skeleton
  // points at the shared phrase book, or the page has no keys at all, there is
  // nothing left to keep per page — XMLHttpRequest is the second kind. The
  // build used to refuse to run when such a file was tidied away, and took the
  // deploy with it. A page that really is missing its text still fails, one
  // line per key, from the lookup below.
  const entries = readJson(path.join(CONTENT, 'messages', `${page}.json`)) || {}

  // Word formats come last, over the page as the reader gets it: by then a
  // message knows whether it landed on the black ground, and a term or a
  // fragment has become the word it stands for. See tools/lib/formats.js.
  const render = (lang, report) => formats.apply(assemble(lang, report), lang, formatRules)

  const assemble = (lang, report) => skeleton
    .replace(/(?<!\{)\{\{([a-zA-Z0-9_.]+)\}\}(?!\})/g, (whole, key) => {
      // A repeated phrase lives in the shared table, not in the page: the
      // skeleton points at it so "или:" is one entry and one translation
      // rather than twelve keys saying the same thing.
      const entry = resolve(book, key) || entries[key]

      if (!entry) {
        if (report) problems.push(`${page}.${lang}: {{${key}}} has no text in any language`)
        return whole
      }
      // An empty string is a key nobody has translated yet, not a paragraph
      // that is meant to be blank — the extractor never makes a key for one.
      return entry[lang] || entry[REFERENCE]
    })
    // {=name} — the shared term dictionary, the same value in every language.
    // Expanded after the keys, so it works in a message and in the skeleton.
    .replace(terms.TERM, (whole) => terms.expand(whole, dictionary, (name) => {
      if (report) problems.push(`${page}.${lang}: {=${name}} is not in content/terms.json`)
    }))
    .replace(/⟦f(\d+)⟧/g, (whole, i) => {
      const value = fragments[Number(i)]
      if (value === undefined) {
        if (report) problems.push(`${page}.${lang}: ⟦f${i}⟧ is not in the fragment table`)
        return whole
      }
      return value
    })

  // Worked out once from the English page and then written into all three, so
  // the three files agree on where a section lives.
  //
  // Two headings can come out with the same anchor and do: "super" and
  // "super()" differ by the brackets, and the brackets are the first thing
  // dropped. One id then belongs to two places - the address #super reaches
  // only the first, a link to the second cannot be written at all, and the
  // page carries two elements with one id, which is not valid HTML either.
  //
  // The first keeps the plain anchor, so no address that worked yesterday
  // stops working; every repeat takes the next free number. It also means a
  // run of sections can simply be called "Тест" without anyone numbering
  // them by hand to keep their anchors apart.
  const taken = new Set()
  const anchors = render('eng', false)
    .split(/\r?\n/)
    .filter((line) => HEADING.test(line))
    .map((line) => {
      const plain = convertStringForAnchor(headingText(line))
      if (!taken.has(plain)) {
        taken.add(plain)
        return plain
      }
      // Keep counting until something is free: the suffix can collide too,
      // if a heading of its own spells out the number.
      let n = 2
      while (taken.has(`${plain}_${n}`)) n += 1
      taken.add(`${plain}_${n}`)
      return `${plain}_${n}`
    })

  const stamp = (text) => {
    const eol = text.includes('\r\n') ? '\r\n' : '\n'
    let n = 0
    return text.split(/\r?\n/).map((line) => {
      if (!HEADING.test(line)) return line
      const anchor = anchors[n++]
      return anchor ? `${line.trimEnd()}⟪${anchor}⟫` : line
    }).join(eol)
  }

  for (const lang of LANGS) {
    const translated = lang === REFERENCE
      ? 1
      : Object.values(entries).filter((e) => e[lang]).length

    if (!translated) {
      skipped += 1
      continue
    }

    const out = stamp(render(lang, true))

    if (out.includes('⟦')) {
      problems.push(`${page}.${lang}: a marker survived assembly`)
      continue
    }

    const file = path.join(LESSONS, lang, `${page}.md`)
    fs.mkdirSync(path.dirname(file), { recursive: true })

    // Only write when something changed, so an unchanged page keeps its
    // modification time and the build stays quiet in git.
    const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
    if (before === out) continue

    if (check) {
      stale.push(`${lang}/${page}.md`)
      continue
    }

    fs.writeFileSync(file, out)
    written += 1
  }
}

// Pages with no keys are copied last, so their result lands in the same
// count and the same check as everything else.
if (!only) copyStatic()

if (check) {
  // A page in public/lessons that does not match what content/ says it should
  // be. It happens when messages are edited and the build is not run, and it
  // is invisible: the page renders, it is just out of date. One such page put
  // an example heading where a paragraph belonged, for weeks.
  if (stale.length) {
    console.error(`
  ${stale.length} built page${stale.length === 1 ? '' : 's'} no longer match content/:
`)
    for (const s of stale.slice(0, 20)) console.error(`    ${s}`)
    if (stale.length > 20) console.error(`    … and ${stale.length - 20} more`)
    console.error('\n  npm run lessons\n')
    process.exit(1)
  }
  console.log(`
  ${pages.length} pages: every built page matches content/
`)
  process.exit(0)
}

console.log(`${pages.length} page${pages.length > 1 ? 's' : ''}: ${written} file${written === 1 ? '' : 's'} written, ${skipped} language file${skipped === 1 ? '' : 's'} skipped for having no translation`)

if (problems.length) {
  console.log('\nproblems:')
  for (const p of problems.slice(0, 15)) console.log(`  ${p}`)
  if (problems.length > 15) console.log(`  … and ${problems.length - 15} more`)
  process.exit(1)
}
