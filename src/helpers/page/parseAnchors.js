import { createAnchors } from './createAnchors'

export function parseAnchors (line) {
  const create = createAnchors.bind(this)
  // A link's text holds no brackets of its own, only an icon or a picture:
  // [![ico-20 link]](…), [![ico-30 hw] **Label**](…). The old pattern began at
  // the first "[" of the line and ran to the nearest "](", so an icon or a
  // [[Prototype]] standing before a link in the same paragraph was swallowed
  // into the link's text — "![ico-25 smile] … [Lesson](page/x)" lost its "![".
  const anchors = line.match(/\[(?:[^[\]()\n]|!\[[^\]\n]*\](?:\([^)\n]*\))?)+\]\([^)\n]+\)/g)
  return anchors ? create(line, anchors) : this.parseIcons(this.formatText(line))
}
