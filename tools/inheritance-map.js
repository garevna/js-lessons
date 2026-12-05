#!/usr/bin/env node
/**
 * Карта урока «Модель наследования» -> public/maps/inheritance-model.json
 *
 *   npm run map:inheritance
 *
 * Содержание — здесь, на трёх языках; раскладка считается: ветви по углам,
 * как в карте «Классов», группы — колонкой у своей ветви, пункты — общей
 * колонкой за группами. Ширина блока — по самой длинной из трёх подписей.
 * Хочется подвинуть блок — поправь y группы здесь или число в готовом JSON.
 */
const fs = require('fs')
const path = require('path')

const OUT = path.join(__dirname, '..', 'public/maps/inheritance-model.json')
const CENTER = { x: 800, y: 530 }

const t = (ru, ua, eng) => ({ ru, ua, eng })
const item = (title, desc, code, anchor) => ({ title, desc, code, anchor })

const BRANCHES = [
  {
    corner: 'top-left',
    title: t('1. Прототип', '1. Прототип', '1. Prototype'),
    colour: '#EA580C', tint: '#FFF7ED', line: '#FDBA74',
    groups: [
      {
        y: 150,
        title: t('Три ссылки', 'Три посилання', 'Three links'),
        items: [
          item(t('[[Prototype]]', '[[Prototype]]', '[[Prototype]]'),
            t('Скрытый слот каждого объекта: ссылка на объект, от которого он наследует. Движок заполняет его, когда объект рождается.',
              'Прихований слот кожного об’єкта: посилання на об’єкт, від якого він успадковує. Движок заповнює його, коли об’єкт народжується.',
              'The hidden slot of every object: a reference to the object it inherits from. The engine fills it in when the object is born.'),
            "var cup = {}\nObject.getPrototypeOf(cup) === Object.prototype // true",
            'The_JS_inheritance_model'),
          item(t('prototype', 'prototype', 'prototype'),
            t('Обычное свойство функции-конструктора, «сундук с наследством». Экземпляр, созданный через new, получает ссылку на этот объект в свой слот [[Prototype]].',
              'Звичайна властивість функції-конструктора, «скриня зі спадщиною». Екземпляр, створений через new, отримує посилання на цей об’єкт у свій слот [[Prototype]].',
              'An ordinary property of a constructor function, the ‘inheritance chest’. An instance created with new gets a reference to this object in its [[Prototype]] slot.'),
            "function User (name) {\n  this.name = name\n}\nvar ann = new User('Ann')\nObject.getPrototypeOf(ann) === User.prototype // true",
            'prototype'),
          item(t('constructor', 'constructor', 'constructor'),
            t('Ссылка из сундука обратно на функцию-«дедушку». У экземпляра своей нет: он видит её через [[Prototype]].',
              'Посилання зі скрині назад на функцію-«дідуся». В екземпляра власного немає: він бачить його через [[Prototype]].',
              'A reference from the chest back to the ‘grandfather’ function. The instance has none of its own: it sees this one through [[Prototype]].'),
            "User.prototype.constructor === User // true\nann.constructor === User // true\nObject.hasOwn(ann, 'constructor') // false",
            'constructor')
        ]
      },
      {
        y: 390,
        title: t('Поиск свойства', 'Пошук властивості', 'Property lookup'),
        items: [
          item(t('Цепочка прототипов', 'Ланцюжок прототипів', 'The prototype chain'),
            t('Не найдя свойство у объекта, движок идёт по ссылке [[Prototype]] к следующему объекту, и так до null. Не нашёл нигде — значение undefined.',
              'Не знайшовши властивість в об’єкта, движок іде за посиланням [[Prototype]] до наступного об’єкта, і так до null. Не знайшов ніде — значення undefined.',
              'When the object does not have the property, the engine follows the [[Prototype]] link to the next object, and so on down to null. Found nowhere, the value is undefined.'),
            "// ann → User.prototype → Object.prototype → null\nann.toString === Object.prototype.toString // true\nann.nothing // undefined",
            'The_prototype_chain'),
          item(t('Затенение', 'Затінення', 'Shadowing'),
            t('Присваивание через экземпляр прототип не трогает: у экземпляра появляется собственное свойство, которое заслоняет унаследованное.',
              'Присвоєння через екземпляр прототип не чіпає: в екземпляра з’являється власна властивість, яка заслоняє успадковану.',
              'Assigning through an instance leaves the prototype alone: the instance gets a property of its own that shadows the inherited one.'),
            "user.role = 'admin'\nproto.role // 'user'\ndelete user.role\nuser.role // 'user'",
            'OLOO'),
          item(t('this в методе', 'this у методі', 'this in a method'),
            t('Метод в прототипе один на всех, а this в нём — тот объект, через который метод вызвали.',
              'Метод у прототипі один на всіх, а this у ньому — той об’єкт, через який метод викликали.',
              'A method in the prototype is shared by all, and this inside it is the object the method was called on.'),
            "User.prototype.say = function () {\n  return 'Hi, I am ' + this.name\n}\nann.say() // 'Hi, I am Ann'",
            'this')
        ]
      }
    ]
  },
  {
    corner: 'top-right',
    title: t('2. Делегирование', '2. Делегування', '2. Delegation'),
    colour: '#0D9488', tint: '#F0FDFA', line: '#5EEAD4',
    groups: [
      {
        y: 110,
        title: t('Задать прототип', 'Задати прототип', 'Set the prototype'),
        items: [
          item(t('Object.setPrototypeOf()', 'Object.setPrototypeOf()', 'Object.setPrototypeOf()'),
            t('Записывает в слот [[Prototype]] готового объекта ссылку на другой объект.',
              'Записує у слот [[Prototype]] готового об’єкта посилання на інший об’єкт.',
              'Writes a reference to another object into the [[Prototype]] slot of an existing object.'),
            "var user = { role: 'user' }\nvar dev = { speciality: 'developer' }\nObject.setPrototypeOf(dev, user)\ndev.role // 'user'",
            'Object.setPrototypeOf'),
          item(t('Object.create()', 'Object.create()', 'Object.create()'),
            t('Создаёт объект, у которого [[Prototype]] с рождения ссылается на переданный объект. Object.create(null) даёт «сироту» без предков.',
              'Створює об’єкт, у якого [[Prototype]] з народження посилається на переданий об’єкт. Object.create(null) дає «сироту» без предків.',
              'Creates an object whose [[Prototype]] refers to the given object from birth. Object.create(null) gives an ‘orphan’ with no ancestors.'),
            "var proto = { role: 'user' }\nvar user = Object.create(proto)\nuser.role // 'user'",
            'OLOO')
        ]
      },
      {
        y: 250,
        title: t('Узнать прототип', 'Дізнатися прототип', 'Read the prototype'),
        items: [
          item(t('Object.getPrototypeOf()', 'Object.getPrototypeOf()', 'Object.getPrototypeOf()'),
            t('Надёжный способ прочитать [[Prototype]]: работает с любым объектом, даже с «сиротой».',
              'Надійний спосіб прочитати [[Prototype]]: працює з будь-яким об’єктом, навіть із «сиротою».',
              'The reliable way to read [[Prototype]]: it works with any object, even an ‘orphan’.'),
            'Object.getPrototypeOf([]) === Array.prototype // true',
            'Object.getPrototypeOf'),
          item(t('__proto__', '__proto__', '__proto__'),
            t('Не собственное свойство объекта, а пара get/set на Object.prototype. Устарел и не работает, если Object.prototype нет в цепочке. Присваивать его — антипаттерн.',
              'Не власна властивість об’єкта, а пара get/set на Object.prototype. Застарів і не працює, якщо Object.prototype немає в ланцюжку. Присвоювати його — антипатерн.',
              'Not an own property of the object but a get/set pair on Object.prototype. Outdated, and it does not work when Object.prototype is not in the chain. Assigning to it is an anti-pattern.'),
            "var proto = { role: 'user' }\nvar dev = {}\nObject.setPrototypeOf(proto, null)\nObject.setPrototypeOf(dev, proto)\ndev.__proto__ // undefined",
            'Object.setPrototypeOf')
        ]
      },
      {
        y: 400,
        title: t('OLOO', 'OLOO', 'OLOO'),
        items: [
          item(t('Объекты-делегаты', 'Об’єкти-делегати', 'Delegate objects'),
            t('Objects Linked to Other Objects: без конструкторов и new — равноправные объекты, связанные через Object.create().',
              'Objects Linked to Other Objects: без конструкторів і new — рівноправні об’єкти, пов’язані через Object.create().',
              'Objects Linked to Other Objects: no constructors and no new — equal objects linked with Object.create().'),
            "var proto = {\n  hello () { return 'Hi, ' + this.name }\n}\nvar ann = Object.create(proto)\nann.name = 'Ann'\nann.hello() // 'Hi, Ann'",
            'OLOO'),
          item(t('Общий массив — ловушка', 'Спільний масив — пастка', 'A shared array is a trap'),
            t('Изменяемые данные в прототипе общие для всех: элемент, добавленный через один объект, виден во всех. Свои данные нужны каждому объекту собственные.',
              'Змінювані дані в прототипі спільні для всіх: елемент, доданий через один об’єкт, видно в усіх. Свої дані кожному об’єкту потрібні власні.',
              'Mutable data in the prototype is shared by all: an element added through one object shows up in every one. Each object needs data of its own.'),
            "var proto = { items: [] }\nvar ann = Object.create(proto)\nvar bob = Object.create(proto)\nann.items.push('book')\nbob.items // ['book']",
            'OLOO')
        ]
      }
    ]
  },
  {
    corner: 'bottom-right',
    title: t('3. Что делает new', '3. Що робить new', '3. What new does'),
    colour: '#7C3AED', tint: '#F5F3FF', line: '#C4B5FD',
    groups: [
      {
        y: 620,
        title: t('Конструктор', 'Конструктор', 'Constructor'),
        items: [
          item(t('[[Call]] и [[Construct]]', '[[Call]] і [[Construct]]', '[[Call]] and [[Construct]]'),
            t('Внутренние методы функции: [[Call]] движок выполняет при обычном вызове, [[Construct]] — при вызове с new. Конструктором функцию делает [[Construct]].',
              'Внутрішні методи функції: [[Call]] движок виконує під час звичайного виклику, [[Construct]] — під час виклику з new. Конструктором функцію робить [[Construct]].',
              'Internal methods of a function: the engine runs [[Call]] on an ordinary call and [[Construct]] on a call with new. [[Construct]] is what makes a function a constructor.'),
            "User('Ann')     // [[Call]]\nnew User('Ann') // [[Construct]]",
            'What_new_does'),
          item(t('Нет [[Construct]]', 'Немає [[Construct]]', 'No [[Construct]]'),
            t('У функций, которые конструкторами не задуманы, [[Construct]] нет: вызов с new заканчивается TypeError.',
              'У функцій, які конструкторами не задумані, [[Construct]] немає: виклик із new закінчується TypeError.',
              'Functions not meant as constructors have no [[Construct]]: a call with new ends in a TypeError.'),
            "new parseInt('5')\n// TypeError: parseInt is not a constructor",
            'What_new_does')
        ]
      },
      {
        y: 770,
        title: t('Шаги 4–6', 'Кроки 4–6', 'Steps 4–6'),
        items: [
          item(t('4. Объект с [[Prototype]]', '4. Об’єкт із [[Prototype]]', '4. An object with [[Prototype]]'),
            t('Движок создаёт пустой объект, чей [[Prototype]] с рождения ссылается на User.prototype — как при Object.create(User.prototype).',
              'Движок створює порожній об’єкт, чий [[Prototype]] з народження посилається на User.prototype — як при Object.create(User.prototype).',
              'The engine creates an empty object whose [[Prototype]] refers to User.prototype from birth — as with Object.create(User.prototype).'),
            'var byHand = Object.create(User.prototype) // 4',
            'What_new_does'),
          item(t('5. Наш код: this', '5. Наш код: this', '5. Our code: this'),
            t('Движок вызывает функцию, и this в ней — новый объект. Это единственный шаг, на котором работает наш код.',
              'Движок викликає функцію, і this у ній — новий об’єкт. Це єдиний крок, на якому працює наш код.',
              'The engine calls the function, and this inside it is the new object. This is the only step where our code works.'),
            'function User (name) {\n  this.name = name // 5\n}',
            'What_new_does'),
          item(t('6. Значение выражения', '6. Значення виразу', '6. The value'),
            t('Если функция вернула объект, значением выражения становится он; иначе — объект из шага 4. Примитив движок игнорирует.',
              'Якщо функція повернула об’єкт, значенням виразу стає він; інакше — об’єкт із кроку 4. Примітив движок ігнорує.',
              'If the function returned an object, that object is the value of the expression; otherwise it is the object from step 4. A primitive is ignored.'),
            "function Strange () {\n  this.name = 'lost'\n  return { name: 'returned' }\n}\nnew Strange().name // 'returned'",
            'What_new_does')
        ]
      },
      {
        y: 920,
        title: t('Без new', 'Без new', 'Without new'),
        items: [
          item(t('Забыли new', 'Забули new', 'Forgot new'),
            t('Движок выполнит обычный [[Call]]: новый объект не создаётся, this указывает на глобальный объект, функция возвращает undefined.',
              'Движок виконає звичайний [[Call]]: новий об’єкт не створюється, this вказує на глобальний об’єкт, функція повертає undefined.',
              'The engine runs an ordinary [[Call]]: no new object is created, this points to the global object, and the function returns undefined.'),
            'function Point (x, y) {\n  this.x = x\n  this.y = y\n}\nvar p = Point(1, 2)\np // undefined',
            'What_new_does'),
          item(t('Литерал объекта', 'Літерал об’єкта', 'Object literal'),
            t('Наследник и без new: объект, записанный литералом, с рождения наследует от Object.prototype.',
              'Спадкоємець і без new: об’єкт, записаний літералом, із народження успадковує від Object.prototype.',
              'An heir without new: an object written as a literal inherits from Object.prototype from birth.'),
            'var cup = {}\nObject.getPrototypeOf(cup) === Object.prototype // true',
            'prototype')
        ]
      }
    ]
  },
  {
    corner: 'bottom-left',
    title: t('4. Встроенные и хост', '4. Вбудовані та хост', '4. Built-in and host'),
    colour: '#0284C7', tint: '#F0F9FF', line: '#7DD3FC',
    groups: [
      {
        y: 600,
        title: t('Встроенные', 'Вбудовані', 'Built-in'),
        items: [
          item(t('Array, Date, Error…', 'Array, Date, Error…', 'Array, Date, Error…'),
            t('Конструкторы из спецификации ECMAScript: они есть в любом движке. Их экземпляры наследуют от Array.prototype, Date.prototype и так далее.',
              'Конструктори зі специфікації ECMAScript: вони є в будь-якому движку. Їхні екземпляри успадковують від Array.prototype, Date.prototype і так далі.',
              'Constructors from the ECMAScript specification: every engine has them. Their instances inherit from Array.prototype, Date.prototype and so on.'),
            'Object.getPrototypeOf(new Date()) === Date.prototype // true',
            'Built-in_constructors'),
          item(t('Math, JSON — не функции', 'Math, JSON — не функції', 'Math, JSON: not functions'),
            t('Math, JSON и Reflect — встроенные объекты, а не функции: их не вызывают и не создают через new.',
              'Math, JSON і Reflect — вбудовані об’єкти, а не функції: їх не викликають і не створюють через new.',
              'Math, JSON and Reflect are built-in objects, not functions: they are neither called nor created with new.'),
            "typeof Math // 'object'\nnew Math()\n// TypeError: Math is not a constructor",
            'Built-in_constructors')
        ]
      },
      {
        y: 740,
        title: t('Object — «Адам»', 'Object — «Адам»', 'Object, the ‘Adam’'),
        items: [
          item(t('Конец цепочки', 'Кінець ланцюжка', 'The end of the chain'),
            t('Сундук Object.prototype замыкает цепочку почти любого объекта, его [[Prototype]] — null. Сам «дедушка» Object в цепочке не стоит: до него ведёт ссылка constructor из сундука.',
              'Скриня Object.prototype замикає ланцюжок майже будь-якого об’єкта, її [[Prototype]] — null. Сам «дідусь» Object у ланцюжку не стоїть: до нього веде посилання constructor зі скрині.',
              'The Object.prototype chest closes the chain of almost every object; its [[Prototype]] is null. The ‘grandfather’ Object himself is not in the chain: the constructor reference in the chest leads to him.'),
            'Object.getPrototypeOf(Object.prototype) // null\nObject.prototype.constructor === Object // true',
            'Built-in_constructors'),
          item(t('Статические методы', 'Статичні методи', 'Static methods'),
            t('Инструменты самого Object, а не сундука: работают снаружи с любым объектом, даже с «сиротой». Object.hasOwn() надёжнее унаследованного hasOwnProperty().',
              'Інструменти самого Object, а не скрині: працюють ззовні з будь-яким об’єктом, навіть із «сиротою». Object.hasOwn() надійніший за успадкований hasOwnProperty().',
              'Tools of Object himself, not of the chest: they work from outside on any object, even an ‘orphan’. Object.hasOwn() is safer than the inherited hasOwnProperty().'),
            "var orphan = Object.create(null)\norphan.name = 'Piter'\nObject.hasOwn(orphan, 'name') // true",
            'Built-in_constructors')
        ]
      },
      {
        y: 880,
        title: t('Хост', 'Хост', 'Host'),
        items: [
          item(t('Браузер и Node.js', 'Браузер і Node.js', 'Browser and Node.js'),
            t('Хост-конструкторы и хост-объекты даёт не язык, а программа-хозяин, в которой запущен JavaScript: браузер или Node.js. Но и их цепочки прототипов сходятся к Object.prototype.',
              'Хост-конструктори та хост-об’єкти дає не мова, а програма-господар, у якій запущено JavaScript: браузер або Node.js. Але і їхні ланцюжки прототипів сходяться до Object.prototype.',
              'Host constructors and host objects come not from the language but from the host program JavaScript runs in: the browser or Node.js. Their prototype chains still meet at Object.prototype.'),
            '',
            'Host_constructors'),
          item(t('console', 'console', 'console'),
            t('Хост-объект, с которым мы работаем с начала курса. Его методы можно перебрать через for...in и вызвать по имени в квадратных скобках — имя можно вычислить.',
              'Хост-об’єкт, з яким ми працюємо від початку курсу. Його методи можна перебрати через for...in і викликати за ім’ям у квадратних дужках — ім’я можна обчислити.',
              'The host object we have used since the start of the course. Its methods can be listed with for...in and called by name in square brackets, so the name can be computed.'),
            "var ok = false\nconsole[ok ? 'info' : 'error']('mail')",
            'Host_constructors')
        ]
      },
      {
        y: 1020,
        title: t('Кто первый?', 'Хто перший?', 'Which is first?'),
        items: [
          item(t('Object и Function', 'Object і Function', 'Object and Function'),
            t('Движок создаёт Object.prototype, потом Function.prototype, потом сами функции Function и Object. Object — функция, поэтому наследует от Function.prototype.',
              'Движок створює Object.prototype, потім Function.prototype, потім самі функції Function і Object. Object — функція, тому успадковує від Function.prototype.',
              'The engine creates Object.prototype, then Function.prototype, then the functions Function and Object. Object is a function, so it inherits from Function.prototype.'),
            "getPrototypeChain(Object)\n// 'Function.prototype → Object.prototype → null'",
            'Constructors_Object_and_Function:_which_is_first?')
        ]
      }
    ]
  }
]

// ── ширины ──────────────────────────────────────────────────────────────
// Подпись меряется грубо, с запасом: широкие кириллические буквы и жирное
// начертание. Блок не бывает уже 90px.
const width = (title, size, factor) => {
  const longest = Math.max(...Object.values(title).map((s) => s.length))
  return Math.max(90, Math.ceil((longest * size * factor + 30) / 5) * 5)
}

const r = Math.round
const branches = BRANCHES.map((b, bi) => {
  const left = b.corner.endsWith('left')
  const top = b.corner.startsWith('top')
  const dir = left ? -1 : 1
  const bx = CENTER.x + dir * 240
  const by = top ? 290 : 740
  const bw = width(b.title, 15, 0.62)
  const start = { x: CENTER.x + dir * 70, y: CENTER.y + (top ? -65 : 65) }

  const groups = b.groups.map((g) => ({ ...g, w: width(g.title, 13.5, 0.57) }))
  // группы — прижаты внутренним краем к ветви
  const groupInner = bx + dir * (bw / 2 + 35)
  for (const g of groups) g.x = groupInner + dir * g.w / 2
  // пункты — общей колонкой за самой широкой группой
  const groupOuter = Math.max(...groups.map((g) => g.w))
  const itemInner = groupInner + dir * (groupOuter + 45)

  return {
    id: `b${bi + 1}`,
    title: b.title,
    x: bx,
    y: by,
    w: bw,
    path: `M ${start.x} ${start.y} C ${start.x + dir * 50} ${start.y + (top ? -95 : 95)}, ${bx - dir * 80} ${by}, ${bx} ${by}`,
    colour: b.colour,
    tint: b.tint,
    line: b.line,
    groups: groups.map((g, gi) => {
      const from = { x: bx + dir * bw / 2, y: by }
      const to = { x: g.x - dir * g.w / 2, y: g.y }
      const items = g.items.map((it, k) => {
        const iw = width(it.title, 13, 0.53)
        const iy = r(g.y + (k - (g.items.length - 1) / 2) * 54)
        const ix = itemInner + dir * iw / 2
        const s = { x: g.x + dir * g.w / 2, y: g.y }
        const e = { x: ix - dir * iw / 2, y: iy }
        const bend = s.x + dir * Math.min(28, Math.abs(e.x - s.x) / 2)
        return {
          title: it.title,
          x: r(ix),
          y: iy,
          w: iw,
          path: iy === g.y
            ? `M ${r(s.x)} ${s.y} L ${r(e.x)} ${e.y}`
            : `M ${r(s.x)} ${s.y} C ${r(bend)} ${s.y}, ${r(bend)} ${iy}, ${r(e.x)} ${iy}`,
          code: it.code,
          desc: it.desc,
          anchor: it.anchor
        }
      })
      return {
        id: `b${bi + 1}-${gi + 1}`,
        title: g.title,
        x: r(g.x),
        y: g.y,
        w: g.w,
        path: `M ${r(from.x)} ${from.y} C ${r(from.x + dir * 20)} ${from.y}, ${r(from.x + dir * 12)} ${g.y}, ${r(to.x)} ${g.y}`,
        items
      }
    })
  }
})

const map = {
  _: [
    'Карта урока «Модель наследования».',
    '',
    'Собрана tools/inheritance-map.js: содержание там, на трёх языках;',
    'раскладка посчитана по образцу карты «Классов». Переносить узел —',
    'поменять число здесь или y группы в генераторе (и пересобрать:',
    'npm run map:inheritance — генератор перезапишет этот файл).',
    '',
    'anchor — якорь раздела урока для ссылки «читать в уроке».'
  ],
  viewBox: '0 0 1600 1060',
  center: { ...CENTER, title: t('Прототипы', 'Прототипи', 'Prototypes') },
  branches,
  links: []
}

fs.writeFileSync(OUT, JSON.stringify(map, null, 2) + '\n', 'utf8')
console.log(`${path.relative(process.cwd(), OUT)}: ${branches.length} ветви, ` +
  `${branches.reduce((n, b) => n + b.groups.length, 0)} групп, ` +
  `${branches.reduce((n, b) => n + b.groups.reduce((m, g) => m + g.items.length, 0), 0)} пунктов`)
