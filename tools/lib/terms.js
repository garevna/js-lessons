/**
 * The term dictionary: content/terms.json.
 *
 *   {
 *     "white": { "Obj": "**~Object~**" },
 *     "black": { "Obj": "**_Object_**" }
 *   }
 *
 * A lesson or a message says {=white.Obj} and the build puts the value in its
 * place, markup and all. The sections are the backgrounds a term appears on:
 * white for prose, black inside a black block. Changing how a term looks is
 * then one edit here, and every lesson shows it the same way.
 *
 * The same value goes into every language: a term is code, and code is not
 * translated — so a translation keeps {=white.Obj} exactly as the Russian has
 * it, and the checks treat it like ⟦fN⟧.
 *
 * Unlike ⟦fN⟧, which the extractor numbers per page for the translators'
 * sake, a term has a name a person chose and is shared by every page.
 */

const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, '../../content/terms.json')

/** {=section.name}: anything up to the closing brace except spaces and braces. */
const TERM = /\{=([^{}\s]+)\}/g

const load = () => {
  if (!fs.existsSync(FILE)) return {}
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'))
  } catch (error) {
    // A broken dictionary would otherwise turn into "every term is unknown"
    // across 165 pages; one line naming the file is easier to act on.
    throw new Error(`content/terms.json не читается как JSON: ${error.message}`)
  }
}

const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key)

/**
 * white.Obj -> dictionary.white.Obj. A name may itself contain a dot
 * ("white.Object.prototype" -> white["Object.prototype"]), so the whole rest
 * is tried as one key before descending into a section.
 */
const lookup = (dictionary, name) => {
  const walk = (node, parts) => {
    if (!node || typeof node !== 'object') return undefined
    const whole = parts.join('.')
    if (own(node, whole) && typeof node[whole] === 'string') return node[whole]
    for (let i = 1; i < parts.length; i++) {
      const head = parts.slice(0, i).join('.')
      if (own(node, head) && typeof node[head] === 'object') {
        const found = walk(node[head], parts.slice(i))
        if (found !== undefined) return found
      }
    }
    return undefined
  }
  return walk(dictionary, name.split('.'))
}

/** Every term as [ 'white.Obj', '**~Object~**' ], in the file's order. */
const flatten = (node, prefix = '') => Object.entries(node).flatMap(([key, value]) =>
  typeof value === 'string'
    ? [[prefix + key, value]]
    : value && typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [])

/** Puts the values in; a name the dictionary lacks stays as it was and is reported. */
const expand = (text, dictionary, missing) => text.replace(TERM, (whole, name) => {
  const value = lookup(dictionary, name)
  if (value !== undefined) return value
  if (missing) missing(name)
  return whole
})

/** The references in a string, for comparing a translation with its Russian. */
const refs = (s) => s.match(TERM) || []

module.exports = { FILE, TERM, load, lookup, flatten, expand, refs }
