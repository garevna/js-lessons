#!/usr/bin/env node
/**
 * What the word formats would do to the course — without doing it.
 *
 *   node tools/formats-report.js                 summary
 *   node tools/formats-report.js report.md       and every place, into a file
 *
 * Reads the built pages (public/lessons/<lang>/*.md), runs the formats of
 * content/formats.json over them in memory and counts: words that would get
 * a format, words already written in it, words written in another format
 * that would be redrawn, and words left alone because they sit inside a span
 * the format would break. Nothing is written to the lessons.
 */

const fs = require('fs')
const path = require('path')
const formats = require('./lib/formats')

const root = path.join(__dirname, '..')
const BUILT = path.join(root, 'public/lessons')
const LANGS = ['ru', 'ua', 'eng']
const out = process.argv[2]

const config = formats.load()
const places = []
for (const lang of LANGS) {
  const dir = path.join(BUILT, lang)
  if (!fs.existsSync(dir)) continue
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.md')).sort()) {
    const page = file.slice(0, -3)
    const text = fs.readFileSync(path.join(dir, file), 'utf8')
    formats.apply(text, lang, config, (kind, place) => places.push({ kind, page, ...place }))
  }
}

const count = (rows, key) => rows.reduce((map, row) => {
  const k = typeof key === 'function' ? key(row) : row[key]
  map[k] = (map[k] || 0) + 1
  return map
}, {})

const KINDS = { new: 'получат формат', same: 'уже в нём', changed: 'перерисуются', skipped: 'не тронуты' }
console.log(`мест: ${places.length}`)
for (const [kind, label] of Object.entries(KINDS)) {
  const rows = places.filter(p => p.kind === kind)
  const byFormat = Object.entries(count(rows, 'format')).sort((a, b) => b[1] - a[1]).map(([f, n]) => `${f} ${n}`).join(', ')
  console.log(`  ${label.padEnd(16)} ${String(rows.length).padStart(5)}   ${byFormat}`)
}
const changed = places.filter(p => p.kind === 'changed')
console.log('\nперерисуются — было → станет:')
for (const [pair, n] of Object.entries(count(changed, p => `${p.was.replace(p.word, '…')} → ${p.now.replace(p.word, '…')}  (${p.format})`)).sort((a, b) => b[1] - a[1]).slice(0, 25)) {
  console.log(`  ${String(n).padStart(4)}  ${pair}`)
}
const skipped = places.filter(p => p.kind === 'skipped')
console.log('\nне тронуты — почему:')
for (const [why, n] of Object.entries(count(skipped, 'why'))) console.log(`  ${String(n).padStart(4)}  ${why}`)

if (out) {
  const lines = ['# Форматы слов: что изменится', '']
  for (const [kind, label] of Object.entries(KINDS)) {
    if (kind === 'same') continue
    const rows = places.filter(p => p.kind === kind)
    lines.push(`## ${label} — ${rows.length}`, '')
    const byWord = {}
    for (const row of rows) (byWord[`${row.format}: ${row.word}`] ||= []).push(row)
    for (const [word, list] of Object.entries(byWord).sort((a, b) => b[1].length - a[1].length)) {
      lines.push(`### ${word} — ${list.length}`, '')
      for (const row of list.slice(0, 6)) {
        const change = row.was !== undefined
          ? `\`${row.was}\` → \`${row.now}\`${row.black ? ' (чёрный)' : row.small ? ' (в примечании ^^)' : ''}`
          : row.why
        lines.push(`- ${row.page} · ${row.lang} · строка ${row.line}: ${change}`, `  > ${row.text.replace(/\|/g, '\\|')}`)
      }
      if (list.length > 6) lines.push(`- … и ещё ${list.length - 6}`)
      lines.push('')
    }
  }
  fs.writeFileSync(out, lines.join('\n'), 'utf8')
  console.log(`\nподробно: ${out}`)
}
