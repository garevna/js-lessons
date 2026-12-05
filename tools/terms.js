#!/usr/bin/env node
/**
 * The term dictionary at a glance: every name, what it turns into, and how
 * often the lessons use it.
 *
 *   npm run terms
 *   npm run terms:check     only what is wrong (part of npm run check)
 *
 * Write {=white.Obj} in a lesson or a message; the value comes from
 * content/terms.json and is the same in every language. A name used
 * somewhere but missing from the dictionary is listed with its pages, and
 * the run fails, because the page would show {=white.Obj} as it is.
 *
 * A term that one section has and another lacks is only mentioned: the
 * sections are meant to mirror each other, but nothing breaks if they don't.
 */

const fs = require('fs')
const path = require('path')
const { load, lookup, flatten, TERM } = require('./lib/terms')

const root = path.join(__dirname, '..')
const dictionary = load()
const quiet = process.argv.includes('--check')

const used = new Map()
const unknown = new Map()

for (const dir of ['lessons', 'messages']) {
  for (const file of fs.readdirSync(path.join(root, 'content', dir))) {
    const text = fs.readFileSync(path.join(root, 'content', dir, file), 'utf8')
    const page = file.replace(/\.(md|json)$/, '')
    for (const [, name] of text.matchAll(TERM)) {
      const into = lookup(dictionary, name) !== undefined ? used : unknown
      if (!into.has(name)) into.set(name, new Map())
      const pages = into.get(name)
      pages.set(page, (pages.get(page) || 0) + 1)
    }
  }
}

const terms = flatten(dictionary)

if (!quiet) {
  const width = Math.max(...terms.map(([name]) => name.length + 3))
  const valueWidth = Math.max(...terms.map(([, value]) => value.length))
  console.log(`\n  content/terms.json — ${terms.length} терминов; в тексте пишется {=раздел.имя}`)

  let section = null
  for (const [name, value] of terms) {
    const head = name.split('.')[0]
    if (head !== section) { section = head; console.log('') }
    const pages = used.get(name)
    const times = pages ? [...pages.values()].reduce((a, b) => a + b, 0) : 0
    // Считаются все три языка: термин в русской фразе и в двух её переводах — это 3.
    const where = pages ? `вхождений (ru+eng+ua): ${times}, уроков: ${pages.size}` : 'не используется'
    console.log(`  ${`{=${name}}`.padEnd(width)}  ${value.padEnd(valueWidth)}  ${where}`)
  }

  // Sections that are plain lists of terms are expected to have the same names.
  const sections = Object.entries(dictionary).filter(([, v]) => v && typeof v === 'object')
  const all = new Set(sections.flatMap(([, v]) => Object.keys(v)))
  const gaps = []
  for (const key of all) {
    const lacking = sections.filter(([, v]) => !(key in v)).map(([s]) => s)
    if (lacking.length) gaps.push(`${key} — нет в ${lacking.join(', ')}`)
  }
  if (gaps.length) {
    console.log('\n  есть не во всех разделах:')
    for (const g of gaps) console.log(`  ${g}`)
  }
}

if (unknown.size) {
  console.log('\n  нет в словаре content/terms.json:')
  for (const [name, pages] of unknown) {
    console.log(`  {=${name}}  — ${[...pages.keys()].join(', ')}`)
  }
  console.log('')
  process.exit(1)
}
console.log(quiet ? `\n  терминов в ходу: ${used.size}, все есть в content/terms.json\n` : '')
