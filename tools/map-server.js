/**
 * Две вещи, которые локальный сервер делает для карты: записать и выложить.
 *
 * Обе нужны и npm start, и npm run map-edit, и обе не должны жить в двух
 * экземплярах — поэтому они здесь, а оба сервера их подключают.
 *
 *   PUT  /maps/<карта>.json          записать карту в public/maps/<карта>.json
 *   POST /maps/publish?map=<карта>   закоммитить этот файл и запушить
 *
 * Карта — любая из public/maps: курса (course) или урока (Classes,
 * function-object…). Они одного устройства — кольца, — и правятся одной
 * страницей. Записывается только файл, который уже есть: новую карту так не
 * создать, и опечатка в адресе не оставит в папке мусор.
 *
 * Почему не хранить карту на сервере, раз уж правка идёт в браузере: тогда
 * у неё не будет истории. Карту переставляют подолгу и не с первого раза, и
 * «вернуть как было во вторник» — это git, а не база. Выкладывание отсюда
 * убирает единственное, что в этом было неудобно, — руками набранный пуш.
 */

const fs = require('fs')
const path = require('path')
const { execFile } = require('child_process')

const root = path.join(__dirname, '..')
const MAP = 'public/maps/course.json'
const FILE = path.join(root, MAP)

/** Имя карты — в путь к файлу, или null, если такой карты нет. */
const mapFile = (name) => {
  if (!/^[\w-]+$/.test(name || '')) return null
  const relative = `public/maps/${name}.json`
  return fs.existsSync(path.join(root, relative)) ? relative : null
}

const answer = (response, status, text) => {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
  response.end(text)
}

const body = (request) => new Promise(resolve => {
  let text = ''
  request.on('data', chunk => { text += chunk })
  request.on('end', () => resolve(text))
})

/** Записывается только карта и только если присланное разбирается как карта. */
const save = async (request, response, relative) => {
  let data
  try {
    data = JSON.parse(await body(request))
  } catch (error) {
    return answer(response, 400, 'не JSON: ' + error.message)
  }

  // Карта — это кольца (rings) или схема понятий (scheme и nodes,
  // public/maps/scheme.js).
  const scheme = data.scheme && Array.isArray(data.nodes)
  if (!scheme && !Array.isArray(data.rings)) {
    return answer(response, 400, 'это не карта: нет ни rings, ни nodes')
  }
  // У карты курса орбита есть всегда; потерять её при записи — потерять
  // четыре спутника со всеми темами.
  if (relative === MAP && !data.outerOrbit) {
    return answer(response, 400, 'это не карта курса: нет outerOrbit')
  }

  fs.writeFileSync(path.join(root, relative), JSON.stringify(data, null, 2) + '\n', 'utf8')
  const time = new Date().toLocaleTimeString()
  if (scheme) {
    console.log(`  схема сохранена: ${relative}, ${data.nodes.length} понятий, ${time}`)
  } else {
    const branches = data.rings.reduce((n, ring) => n + ring.branches.length, 0)
    console.log(`  карта сохранена: ${relative}, ${data.rings.length} колец, ${branches} веток, ${time}`)
  }
  answer(response, 200, 'ok')
}

const git = (args) => new Promise((resolve, reject) => {
  execFile('git', args, { cwd: root, maxBuffer: 1 << 24 }, (error, out, err) => {
    if (error) reject(new Error((err || out || error.message).trim()))
    else resolve((out || err).trim())
  })
})

/**
 * Коммит одного файла и пуш.
 *
 * Именно одного: в рабочей копии почти всегда есть что-то ещё, и выкладывать
 * вместе с картой чужую недоделанную правку — последнее, чего здесь хотят.
 * git commit <путь> берёт файл из рабочей копии мимо индекса, так что
 * заодно ничего не утащит и из того, что уже добавлено в индекс.
 *
 * Файл, которого git ещё не знает (новая карта урока), так закоммитить
 * нельзя — его сначала добавляют, и только его.
 */
const publish = async (request, response, relative) => {
  try {
    const changed = await git(['status', '--porcelain', '--', relative])
    if (!changed) return answer(response, 200, 'нечего выкладывать: карта уже такая, как в репозитории')
    if (changed.startsWith('??')) await git(['add', '--', relative])

    const stamp = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })
    const name = path.basename(relative, '.json')
    const what = name === 'course' ? 'Карта курса' : `Карта урока ${name}`
    await git(['commit', '-q', '-m', `${what}: блоки переставлены (${stamp})`, '--', relative])
    const where = await git(['rev-parse', '--abbrev-ref', 'HEAD'])
    await git(['push', 'origin', where])

    const head = await git(['rev-parse', '--short', 'HEAD'])
    console.log(`  карта выложена: ${relative}, ${head} → ${where}`)
    answer(response, 200, `ok ${head}`)
  } catch (error) {
    console.log('  выложить не удалось: ' + error.message)
    answer(response, 500, error.message.split('\n')[0] || 'git не справился')
  }
}

/** Connect-совместимая прослойка: подходит и live-server, и своему http. */
function mapServer (request, response, next) {
  const [url, query = ''] = request.url.split('?')

  if (request.method === 'PUT') {
    const asked = url.match(/^\/maps\/([\w-]+)\.json$/)
    const relative = asked && mapFile(asked[1])
    if (relative) return save(request, response, relative)
  }

  if (request.method === 'POST' && url === '/maps/publish') {
    // Без map — карта курса: так спрашивала прежняя страница.
    const relative = mapFile(new URLSearchParams(query).get('map') || 'course')
    if (!relative) return answer(response, 404, 'нет такой карты')
    return publish(request, response, relative)
  }

  return next ? next() : answer(response, 404, 'нет такого')
}

module.exports = { mapServer, MAP, FILE }
