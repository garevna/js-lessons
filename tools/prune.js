#!/usr/bin/env node
/**
 * Sweeps out what no page reads any more.
 *
 * Text is rewritten in the skeleton and in the message file, and what falls
 * out of the page stays behind: a key the skeleton no longer names, a fragment
 * no phrase points at, a shared phrase no lesson uses. None of it shows on the
 * page, but all of it is read by the person editing the files, and translated
 * by whoever translates them.
 *
 *   1. a key in content/messages/<page>.json that the skeleton does not name;
 *   2. an entry of content/fragments/<page>.json that neither the skeleton nor
 *      a remaining phrase points at. The table is positional, so the rest are
 *      renumbered and every ⟦fN⟧ is rewritten in the skeleton and in all three
 *      languages of the messages, in one pass;
 *   3. a message or fragment file whose page is gone, and a fragment table
 *      left empty;
 *   4. an entry of content/phrases.json that no skeleton names.
 *
 *   node tools/prune.js           report only
 *   node tools/prune.js --write   remove
 */
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const CONTENT = path.join(root, 'content')
const LESSONS = path.join(CONTENT, 'lessons')
const MESSAGES = path.join(CONTENT, 'messages')
const FRAGMENTS = path.join(CONTENT, 'fragments')
const BOOK = path.join(CONTENT, 'phrases.json')

const write = process.argv.includes('--write')

// The same pattern the build uses: {{key}}, not {{{…}}}.
const KEY = /(?<!\{)\{\{([a-zA-Z0-9_.]+)\}\}(?!\})/g
const FRAGMENT = /⟦f(\d+)⟧/g

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const writeJson = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n', 'utf8')
const strings = (entry) => Object.values(entry).filter((v) => typeof v === 'string')

const pages = fs.readdirSync(LESSONS).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3))
const skeletons = new Map(pages.map((page) => [page, fs.readFileSync(path.join(LESSONS, `${page}.md`), 'utf8')]))

const report = []
let keysGone = 0
let fragmentsGone = 0

for (const page of pages) {
  let skeleton = skeletons.get(page)
  const messageFile = path.join(MESSAGES, `${page}.json`)
  const fragmentFile = path.join(FRAGMENTS, `${page}.json`)
  const messages = fs.existsSync(messageFile) ? readJson(messageFile) : null
  const fragments = fs.existsSync(fragmentFile) ? readJson(fragmentFile) : null

  // 1. keys
  const named = new Set([...skeleton.matchAll(KEY)].map((m) => m[1]))
  const deadKeys = messages ? Object.keys(messages).filter((key) => !named.has(key)) : []
  for (const key of deadKeys) delete messages[key]

  // 2. fragments, counted after the dead keys are gone
  let deadFragments = []
  let renumber = null
  if (fragments) {
    let text = skeleton
    for (const entry of Object.values(messages || {})) text += '\n' + strings(entry).join('\n')
    const used = new Set([...text.matchAll(FRAGMENT)].map((m) => Number(m[1])))
    deadFragments = fragments.map((_, i) => i).filter((i) => !used.has(i))
    if (deadFragments.length) {
      renumber = new Map()
      fragments.forEach((_, i) => { if (used.has(i)) renumber.set(i, renumber.size) })
    }
  }

  if (!deadKeys.length && !deadFragments.length) continue
  keysGone += deadKeys.length
  fragmentsGone += deadFragments.length
  report.push(`${page}: фраз ${deadKeys.length}, фрагментов ${deadFragments.length}` +
    (deadKeys.length ? `\n    ${deadKeys.join(' ')}` : ''))
  if (!write) continue

  if (renumber) {
    const move = (s) => s.replace(FRAGMENT, (whole, i) => `⟦f${renumber.get(Number(i))}⟧`)
    skeleton = move(skeleton)
    for (const entry of Object.values(messages || {})) {
      for (const [lang, value] of Object.entries(entry)) if (typeof value === 'string') entry[lang] = move(value)
    }
    const kept = fragments.filter((_, i) => renumber.has(i))
    if (kept.length) writeJson(fragmentFile, kept)
    else fs.unlinkSync(fragmentFile)
    fs.writeFileSync(path.join(LESSONS, `${page}.md`), skeleton, 'utf8')
  }
  if (messages) writeJson(messageFile, messages)
}

// 3. files whose page is gone, and empty fragment tables
const strays = []
for (const [dir, label] of [[MESSAGES, 'messages'], [FRAGMENTS, 'fragments']]) {
  for (const file of fs.readdirSync(dir)) {
    const page = file.replace(/\.json$/, '')
    const empty = dir === FRAGMENTS && readJson(path.join(dir, file)).length === 0
    if (skeletons.has(page) && !empty) continue
    strays.push(`${label}/${file}${empty ? ' (пустая таблица)' : ' (нет урока)'}`)
    if (write) fs.unlinkSync(path.join(dir, file))
  }
}

// 4. the shared phrase book
const book = readJson(BOOK)
const everything = [...skeletons.values()].join('\n')
const usedShared = new Set([...everything.matchAll(KEY)].map((m) => m[1]))
const deadShared = []
for (const [group, entries] of Object.entries(book)) {
  for (const key of Object.keys(entries)) {
    if (usedShared.has(`${group}.${key}`)) continue
    deadShared.push(`${group}.${key}`)
    if (write) delete entries[key]
  }
  if (write && !Object.keys(entries).length) delete book[group]
}
if (write && deadShared.length) writeJson(BOOK, book)

console.log(report.join('\n') || 'в уроках лишнего нет')
console.log(`\nфраз: ${keysGone}; фрагментов: ${fragmentsGone}`)
console.log(`файлы: ${strays.join(', ') || '—'}`)
console.log(`phrases.json: ${deadShared.join(' ') || '—'}`)
if (!write && (keysGone || fragmentsGone || strays.length || deadShared.length)) {
  console.log('\nубрать: node tools/prune.js --write')
}
