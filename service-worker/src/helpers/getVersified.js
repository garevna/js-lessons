import { versions } from './versions'

/**
 * The key in versions.json that this address is versioned under.
 *
 * Matched against the end of the path, not anywhere in the address. With
 * url.includes(key), maps/course.js was also the key of maps/course.json —
 * "course.json" contains "course.js" — and the map would have been checked
 * against the version of the script that draws it.
 */
export async function getVersified (data) {
  const map = await versions()
  if (!map) return null

  const url = typeof data === 'string' ? data : data.url
  let path
  try {
    path = new URL(url).pathname
  } catch {
    path = url.split(/[?#]/)[0]
  }
  return Object.keys(map).find(key => path === key || path.endsWith(`/${key}`))
}
