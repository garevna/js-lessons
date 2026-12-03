/**
 * Writes the registry of lesson pages: which pages exist, and in which
 * languages.
 *
 *   node content-worker/build-content.js
 *
 * It used to write four modules into src/configs, which webpack then compiled
 * into content.worker.js. That made the bundle depend on the set of lesson
 * files: translating one page meant rebuilding the worker, and the built
 * bundle showed up in the diff of a commit that only added a translation.
 *
 * Now it writes one JSON file into public/lessons, next to the lessons
 * themselves, and the worker fetches it at startup. Pages are content, and
 * content is not part of the build — adding, translating or removing one
 * touches nothing but public/.
 *
 * This reads file names only. What is inside a lesson has never mattered here
 * and still does not, so editing the text of a page does not even change this
 * file.
 */

const fs = require('fs')
const path = require('path')

const dirPath = path.join(__dirname, '../public/lessons')

// The three languages the course is written in. Read as a list rather than
// scanned for, because public/lessons also holds lessons/js — the demo
// scripts the pages run, which are not pages.
const LANGS = ['ru', 'eng', 'ua']

const registry = {}

for (const lang of LANGS) {
  const dir = path.join(dirPath, lang)
  if (!fs.existsSync(dir)) continue

  registry[lang] = fs.readdirSync(dir)
    .filter(name => name.endsWith('.md'))
    .map(name => name.slice(0, -3))
    .sort()
}

// Russian is the language the lessons are written in, so a page missing from
// it is a page that does not exist at all — that list is what "pages" means.
registry.pages = registry.ru || []

// Which lessons have a map of their own: public/maps/<page>.json. The page
// used to find out by asking for the file, and every lesson without one left
// a 404 in the server log and the Network tab — the line that makes a working
// page look broken. With the list here, it asks only for maps that exist.
// course.json is the course map, not a lesson's, and is not a page.
const mapsDir = path.join(__dirname, '../public/maps')
registry.maps = fs.existsSync(mapsDir)
  ? fs.readdirSync(mapsDir)
    .filter(name => name.endsWith('.json'))
    .map(name => name.slice(0, -5))
    .filter(name => registry.pages.includes(name))
    .sort()
  : []

const target = path.join(dirPath, 'index.json')
const text = JSON.stringify(registry, null, '\t') + '\n'

// Only write when something actually changed, so a watcher does not reload the
// browser for a build that produced the same registry.
const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf-8') : null

if (current === text) {
  console.log(`lessons/index.json unchanged (${registry.pages.length} pages, ${registry.maps.length} lesson maps)`)
} else {
  fs.writeFileSync(target, text, { encoding: 'utf-8' })
  console.log(`lessons/index.json — ${registry.pages.length} pages, ${LANGS.filter(lang => registry[lang]).length} languages, ${registry.maps.length} lesson maps`)
}
