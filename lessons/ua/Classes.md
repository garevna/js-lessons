# ![ico-30 study] Класи⟪Classes⟫

**ES6 (ECMAScript 2015)**

••Проксі для спрощення роботи з прототипною моделлю успадкування••

Оскільки прототипна модель успадкування базується на функції (конструкторі), то проксі-об’єкт **~_class_~** є, по суті, обгорткою для цієї функції-конструктора.

^^Ця оболонка значно полегшує побудову досить складних ланцюжків успадкування завдяки простішому та зручнішому інтерфейсу проксі-об’єкта.^^

^^Однак слід пам’ятати, що це всього лише 'целофан', у який загорнули той самий конструктор.^^

___________________________________________________

## ![ico-25 icon] Синтаксис⟪Syntax⟫

![ico-20 memo] «Тіло» класу завжди укладено в фігурні дужки ~{...}~.

~~~js
class User {
  ...
}
~~~

••![ico-20 warn] **_strict mode_**<br/>Код усередині тіла класу завжди виконується в строгому режимі<br/>(навіть якщо ви не використовували директиву _use strict_).••

![ico-20 memo] У фігурних дужках, як правило, оголошується конструктор:

~~~js
class User {
  constructor () {
    ...
  }
}
~~~

•••• pin
![ico-20 memo] До 2022 року в стандарті мови не було синтаксису для оголошення властивостей у тілі класу. Усі власні властивості мали створюватися виключно всередині **_constructor()_**.
![ico-20 memo] З появою специфікації **Class Fields** правила розширилися. Тепер будь-яка змінна (властивість), оголошена безпосередньо в тілі класу без ключового слова **_static_**, автоматично стає власною властивістю кожного створюваного екземпляра. «Під капотом» движок сам «переносить» ці оголошення в конструктор і виконує їх у момент виклику **_new_** перед вашим кодом.
••••

~~~js
class User {
  constructor (name) {
    this.name = name
  }
  age = 35
}
~~~

~~~demo
> const user = new User('Piter')
< undefined
> user
< ► User {age: 35, name: 'Piter'}
~~~

___________________________________________________

### ![ico-20 icon] Правила оголошення⟪The_rules⟫

Клас оголошується не так, як функція, і три відмінності варто запам'ятати одразу: саме на них спотикаються найчастіше.

![ico-20 pin] Клас не спливає. До рядка оголошення він уже існує, але перебуває в «мертвій зоні» (**_^^temporal dead zone^^_**), і будь-яке звернення до нього звідти — **^^_ReferenceError_^^**.

З функцією так не вийде: оголошену через **~_function_~** можна викликати вище за її оголошення, і це працює. З класом — ні.

~~~js
sayHi()             // працює: функція спливає
new User('Piter')   // ReferenceError: Cannot access 'User' before initialization

function sayHi () {
  console.log('Hi')
}

class User {
  constructor (name) {
    this.name = name
  }
}
~~~

![ico-20 pin] Клас викликається лише через **~_new_~**. Це функція — але не та, яку можна просто покликати: без **~_new_~** буде **^^_TypeError_^^**.

Чому так? У класу, як і у функції, оголошеної через **~_function_~**, є внутрішній метод ~_[[Construct]]_~ — рушій виконує його, коли клас викликають із **~_new_~**. А звичайний виклик (~_[[Call]]_~) класу рушій не виконує взагалі: одразу кидає **^^_TypeError_^^** — ^^Class constructor User cannot be invoked without 'new'^^.

~~~demo
> class User {}
< undefined
> User('Piter')
! Uncaught TypeError: Class constructor User cannot be invoked without 'new'
~~~

![ico-20 pin] Тіло класу завжди виконується в суворому режимі — директиву ~'use strict'~ писати не треба, вона діє сама. Звідси й поведінка ~_this_~ при втраті контексту, до якої ми ще повернемося.

___________________________________________________

### ![ico-20 icon] Приватні властивості⟪Private_class_fields⟫

••Символ **_#_** перед іменем властивості або методу оголошує його приватним (_^^Private class fields^^_). Це стандартний синтаксис **ES2022**.••

♦♦♦1♦♦♦

~~~js
class User {
  #status
  constructor (name = 'Unknown', status) {
    this.name = name
    this.#status = status
    this.getStatus = () => console.log(this.#status)
  }
}
~~~

![ico-25 warn] Зверніть увагу, що для оголошення власної приватної властивості екземпляра ми попередньо декларуємо її в тілі класу (**~#status~**).<br/>^^На відміну від звичайних властивостей, які можуть динамічно додаватися до об’єкта в будь-який момент, приватні властивості жорстко прив’язані до структури класу.<br/>Движок JavaScript повинен заздалегідь (ще на етапі компіляції коду) точно знати, які приватні властивості має клас, щоб гарантувати безпеку доступу та оптимізувати швидкість роботи коду.<br/>^^

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class User {
...   #status
...   constructor (name = 'Unknown', status) {
...     this.name = name
...     this.#status = status
...     this.getStatus = () => console.log(this.#status)
...   }
... }
< undefined
> const user = new User('Piter', 'registered')
< undefined
> user
< User { name: 'Piter', getStatus: [Function (anonymous)] }
> user.getStatus()
registered
undefined
> user.#status = 'test'
< user.#status = 'test'
<     ^
<
< Uncaught SyntaxError: Private field '#status' must be declared in an enclosing class
~~~

^^![ico-25 warn] Не намагайтеся відтворити цей код в консолі браузера або у фрагменті коду, оскільки DevTools виконує його в спеціальному розширеному режимі налагодження (REPL-контексті). У цьому режимі браузер навмисно вимикає синтаксичні обмеження щодо приватних полів.<br/>![ico-25 bash] Якщо ви просто введете в терміналі команду **~node~** і натиснете Enter, ви потрапите в інтерактивний режим (як консоль браузера). Там можна вводити будь-який код по рядках, а щоб вийти, двічі натисніть Ctrl + C.^^

___________________________________________________

### ![ico-25 icon] Властивості та методи класу⟪Class_properties_and_methods⟫

Усе, що оголошується в тілі класу, розподіляється на чотири категорії залежно від синтаксису:

•••• none
![ico-20 pin] Власні властивості екземпляра (_Instance fields_): звичайні змінні (наприклад, age = 25), оголошені поза конструктором. Вони створюються індивідуально для кожного нового об’єкта в момент його створення.
![ico-20 pin] Прототипні методи (_Prototype methods_): звичайні функції, оголошені в тілі класу. Вони зберігаються в єдиному екземплярі в **_prototype_** класу задля економії пам’яті, а об’єкти отримують до них доступ через ланцюжок прототипів.
![ico-20 pin] Приватні елементи (_Private fields/methods_): властивості та методи, що починаються з **_#_**. Доступні лише коду всередині фігурних дужок цього класу. Кожен екземпляр має свої власні приватні властивості.
![ico-20 pin] Статичні елементи (_Static fields/methods_): оголошуються з ключовим словом **_static_**. Вони є власністю самого класу (конструктора). Доступ до них можливий лише через <Ім’яКласу>.<властивість> (як, наприклад, метод **Object.keys()** та інші статичні методи конструктора **Object**).
••••

♦♦♦2♦♦♦

~~~js
class User {
  #status

  constructor (name, status) {
    this.name = name
    this.#status = status
  }

  getStatus () {
    return this.#status
  }

  get status () {
    return this.#status
  }

  set status (newStatus) {
    const allowedStatuses = ['registered', 'admin', 'customer'];
    if (allowedStatuses.includes(newStatus)) {
      this.#status = newStatus
    } else {
      console.error(`Invalid status '${newStatus}'.`)
    }
  }
}
~~~

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class User {
...   #status
...
...   constructor (name, status) {
...     this.name = name
...     this.#status = status
...   }
...
...   getStatus () {
...     return this.#status
...   }
...
...   get status () {
...     return this.#status
...   }
...
...   set status (newStatus) {
...     const allowedStatuses = ['registered', 'admin', 'customer'];
...     if (allowedStatuses.includes(newStatus)) {
...       this.#status = newStatus
...     } else {
...       console.error(`Invalid status '${newStatus}'.`)
...     }
...   }
... }
< undefined
> const user = new User('Piter', 'registered')
< undefined
> user.getStatus()
< 'registered'
> user.status
< 'registered'
> user.status = 'figma'
! Invalid status 'figma'.
> user.status = 'hacker'
! Invalid status 'hacker'.
~~~

___________________________________________________

♦♦♦3♦♦♦

~~~js
class Demo {
  publicField = 'Я належу до екземпляра'

  #privateField = 'Я прихований усередині екземпляра'

  static staticField = 'Я належу до самого класу Demo'

  constructor (name) {
    this.name = name
  }

  publicMethod () {
    return `Доступ до приватного поля: ${this.#privateField}`
  }

  static staticMethod () {
    return 'Мене викликають як Demo.staticMethod()'
  }
}
~~~

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class Demo {
...   publicField = 'Я належу до екземпляра'
...
...   #privateField = 'Я прихований усередині екземпляра'
...
...   static staticField = 'Я належу до самого класу Demo'
...
...   constructor(name) {
...     this.name = name
...   }
...
...   publicMethod () {
...     return `Доступ до приватного поля: ${this.#privateField}`
...   }
...
...   static staticMethod () {
...     return 'Мене викликають як Demo.staticMethod()'
...   }
... }
< undefined
> const instance = new Demo('Test')
< undefined
> instance
< Demo { publicField: 'Я належу до екземпляра', name: 'Test' }
> instance.publicMethod()
< 'Доступ до приватного поля: Я прихований усередині екземпляра'
> Demo.staticMethod()
< 'Мене викликають як Demo.staticMethod()'
> Demo.staticField
< 'Я належу до самого класу Demo'
~~~

___________________________________________________

## ![ico-25 icon] Порядок ініціалізації⟪Initialisation_process⟫

Під час створення екземпляра движок виконує ініціалізацію суворо зверху вниз, але у два чіткі етапи. Код, написаний у тілі класу, завжди виконується раніше, ніж тіло самого **~_constructor_~**.
**Етап 1**: Движок створює в пам’яті порожній об’єкт (майбутній екземпляр) і відразу починає ініціалізувати властивості, оголошені в тілі класу, у порядку їх написання:

Розглянемо порядок ініціалізації полів класу на попередньому прикладі 3.

•••• none

1. Виділяється прихований слот і записується приватна властивість **_#privateField_**;
2. Створюється власна публічна властивість **_publicField_** із значенням  '**Я належу до екземпляра**'

••••

**Етап 2**: Виконання конструктора
Лише після того, як усі поля з тіла класу успішно створено в екземплярі, движок переходить до виконання коду всередині функції **~_constructor_~**:

•••• none
3. Виконується рядок _this.name = name_, додаючи екземпляру ще одну власну властивість.
••••

Щоб це довести, зробимо так: замість того, щоб просто присвоювати властивостям рядкові значення, будемо викликати функцію ~output()~, яка виводитиме в консоль ім’я змінної, що ініціалізується.

♦♦♦4♦♦♦

~~~js
function output (stepName, value) {
  console.log(`-> Виконується: ${stepName}`)
  return value
}
~~~

♦♦♦5♦♦♦

~~~js
class TestOrder {
  firstField = output('Поле класу (firstField)', 1)

  constructor () {
    this.secondField = output('Код у конструкторі', 2)
  }

  thirdField = output('Поле класу (thirdField)', 3)
}

const instance = new TestOrder()
~~~

Це дозволить відстежити порядок ініціалізації змінних.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> function output (stepName, value) {
...   console.log(`-> Виконується: ${stepName}`)
...   return value
... }
< undefined
> class TestOrder {
...   firstField = output('Поле класу (firstField)', 1)
...
...   constructor() {
...     this.secondField = output('Код у конструкторі', 2)
...   }
...
...   thirdField = output('Поле класу (thirdField)', 3)
... }
< undefined
> const instance = new TestOrder()
< -> Виконується: Поле класу (firstField)
< -> Виконується: Поле класу (thirdField)
< -> Виконується: Код у конструкторі
< undefined
~~~

Це дозволить відстежити порядок ініціалізації змінних.

___________________________________________________

## ![ico-25 icon] Class expression⟪Class_expression⟫

Оголошення класів за допомогою **_^^Class Expression^^_** працює аналогічно до **_^^Function Expression^^_**. Цей синтаксис робить класи «першокласними громадянами» (**^^First-Class Citizens^^**) у JS — їх можна динамічно передавати у функції, повертати з них або присвоювати змінним.
Головна відмінність полягає в області видимості імені класу та зручності налагодження.

### ![ico-20 icon] Анонімний класовий вираз⟪Anonymous_class_expression⟫

♦♦♦6♦♦♦

~~~js
const User = class {
  #name
  constructor (name = 'Unknown') {
    this.#name = name
  } 
  setName = name => {
    if (!!name) {
      this.#name = name
    } else {
      console.error('Invalid name: ', name)
    }
  }
  getName = () => this.#name
}
~~~

**Ім'я класу**: Цей клас не має власного внутрішнього імені. Однак сучасні JS-двигуни досить розумні: вони автоматично беруть ім'я зі змінної, в якій записано клас (~User.name === “User”~).
**Де доступно**: Лише через змінну ~User~.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type ".help" for more information.
> const User = class {
...   #name
...   constructor (name = 'Unknown') {
...     this.#name = name
...   }
...   setName = name => {
...     if (!!name) {
...       this.#name = name
...     } else {
...       console.error('Invalid name: ', name)
...     }
...   }
...   getName = () => this.#name
... }
< undefined
> User.name
< 'User'
> const user = new User
< undefined
> user
< User { setName: [Function: setName], getName: [Function: getName] }
> user.getName()
< 'Unknown'
> user.setName('Piter')
< undefined
> user.getName()
< 'Piter'
~~~

___________________________________________________

### ![ico-20 icon] Іменований класовий вираз⟪Named_class_expression⟫

♦♦♦7♦♦♦

~~~js
const User = class Human {
  #name
  constructor (name = 'Unknown') {
    this.#name = name
  } 
  setName = name => {
    if (!!name) {
      this.#name = name
    } else {
      console.error('Invalid name: ', name)
    }
  }
  getName = () => this.#name
}
~~~

**Ім’я класу**: Властивість **~name~** тепер жорстко прив’язана до внутрішнього імені: ~User.name === “Human”~.
**Область видимості імені**: Ім’я **~Human~** доступне лише всередині самого тіла класу (у конструкторі або методах). Ззовні викликати ~new Human()~ не можна — ви отримаєте **^^_ReferenceError_^^**. Ззовні цей клас доступний виключно за іменем **~User~**.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type ".help" for more information.
> const User = class Human {
...   #name
...   constructor (name = 'Unknown') {
...     this.#name = name
...   }
...   setName = name => {
...     if (!!name) {
...       this.#name = name
...     } else {
...       console.error('Invalid name: ', name)
...     }
...   }
...   getName = () => this.#name
... }
< undefined
> User.name
< 'Human'
~~~

___________________________________________________

На перший погляд, створення двох різних імен (**~User~** зовні та **~Human~** всередині) здається заплутаним, але цей підхід має дві важливі практичні цілі:

^^^[Відладження та стек викликів]
^^Якщо всередині конструктора або методу трапиться помилка, у консолі браузера ви побачите чітке ім’я класу.^^
![ico-20 paperclip] ^^Для анонімного класу у складних ланцюжках або під час передачі в інші модулі у стеку помилок може відображатися ~&lt;anonymous>~.^^
![ico-20 paperclip] ^^Для іменованого класу в логах завжди буде вказано конкретну назву: **~Human.constructor~** або **~Human.myMethod~**.^^

~~~js
let User = class {
  static createDefault() { return new User }
}
~~~

~~~demo
> const Student = User
< undefined
> User = null
< null
> Student.createDefault()
! Uncaught TypeError: User is not a constructor
~~~

^^^

^^^[Рекурсія та статичні властивості]
^^Якщо вам усередині класу потрібно звернутися до його власних статичних методів або рекурсивно викликати конструктор, використання внутрішньої назви **~Human~** захищає код від зовнішніх змін.^^
^^^

___________________________________________________

♦♦♦8♦♦♦

~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine (from, to) {
    this.lines.push({ from, to })
    return this
  }

  static of (...lines) {
    return lines.reduce((sketch, line) => sketch.addLine(...line), new Sketch())
  }
}
~~~

Внутрішнє ім'я **~Sketch~** тут не прикраса: статичний метод **~of()~** створює екземпляр саме за ним. Ззовні клас відомий як ~Picture~, усередині — як ~Sketch~.

~~~demo
> Picture.name
< 'Sketch'
> const picture = Picture.of(
...   [{ x: 50, y: 50 }, { x: 250, y: 250 }],
...   [{ x: 250, y: 250 }, { x: 100, y: 250 }]
... )
< undefined
> picture.lines.length
< 2
~~~

![ico-20 pin] Ось той самий захист від перейменування, обіцяний вище, у дії. Метод **~of()~** можна відірвати від класу й викликати окремо: усередині він каже ~Sketch~, а не ~Picture~, і тому не залежить ні від зовнішнього імені, ні від того, що з цим іменем потім зроблять.

~~~demo
> const makeSketch = Picture.of
< undefined
> makeSketch([{ x: 0, y: 0 }, { x: 10, y: 10 }]).lines.length
< 1
~~~

А ззовні внутрішнього імені просто немає — ні як класу, ні як змінної:

~~~demo
> picture instanceof Picture
< true
> picture instanceof Sketch
! Uncaught ReferenceError: Sketch is not defined
~~~

{{{Classes-5.js}}}

___________________________________________________

## ![ico-25 icon] get & set⟪get_&_set⟫

Для створення обчислюваних властивостей потрібно використовувати геттери та сеттери.
![ico-20 memo] За допомогою ключового слова **~get~** можна оголосити геттер, який повертає значення обчислюваної властивості.
![ico-20 memo] За допомогою ключового слова **~set~** можна оголосити сеттер, який змінює значення властивості.

•••• none
^^Геттер викликатиметься щоразу при зверненні до властивості екземпляра.^^
^^Сеттер викликатиметься щоразу, коли ідентифікатор обчислюваної властивості буде в лівій частині оператора присвоєння.^^
••••

Розглянемо приклад класу **~Sketch~** із обчислюваною властивістю **~history~**:

♦♦♦9♦♦♦

~~~js
const Sketch = class {
  constructor () {
    let history = []

    Object.defineProperty(this, 'history', {
      get: () => Object.freeze(history),

      set: newHistory => {
        if (!Array.isArray(newHistory)) {
          console.error('Неприпустиме значення.')
          return
        }

        const tmp = newHistory
          .filter(item => item.path && Array.isArray(item.path))

        if (!tmp.length) {
          console.error('sketch.history — це масив об’єктів з обов’язковою властивістю `path`.')
          return
        }

        history = tmp
      },

      enumerable: true,
      configurable: true
    })
  }
}
~~~

Створимо екземпляр цього класу та виведемо його в консоль:

~~~js
const sketch = new Sketch
console.log(sketch)
~~~

~~~console
▼ Sketch {}
    history: (...)
  ► get history: () => history
  ► set history: newHistory => {…}
  ▼ [[Prototype]]: Object
      ► constructor: class Sketch
      ► [[Prototype]]: Object
~~~

У екземпляра з’явилася власна обчислювана властивість **~history~**.
Перевіримо роботу сеттера цієї властивості, присвоївши значення обчислювальній властивості:

~~~js
sketch.history = [
  { path: [{ x: 150, y: 250 }, { x: 350, y: 50 }], lineColor: 'red' },
  { path: [{ x: 350, y: 50 }, { x: 100, y: 250 }], lineColor: 'green' },
  '***',
  { val: '***' }
]
~~~

Ми навмисно передаємо сеттеру некоректні дані, що не відповідають схемі даних об’єкта **~history~**. Тепер перевіримо, яке значення матиме ця властивість, тобто скористаємося геттером:

~~~js
console.log(sketch.history)
~~~

~~~console
▼ (2) [{…}, {…}]
  ► 0: {path: Array(2), lineColor: 'red'}
  ► 1: {path: Array(2), lineColor: 'green'}
    length: 2
  ► [[Prototype]]: Array(0)
~~~

Чудово, наш сеттер відфільтрував отримані значення, запобігаючи потраплянню сміття до масиву **~history~**.

Спробуємо виконати присвоєння, передаючи некоректні значення:

~~~demo
> sketch.history = 'History'
! Неприпустиме значення.
> sketch.history = ['***']
! sketch.history — це масив об’єктів з обов’язковою властивістю `path`.
~~~

Сеттер обчислюваної властивості не дозволив нам зіпсувати дані, і в консолі ми побачимо виняток:

Оскільки **~history~** — це посилальний тип даних, а посилання — це відмичка, перевіримо, що після отримання геттером посилання на **~history~** ми не зможемо його пошкодити:

~~~demo
> sketch.history.push({ x: 10, y: 20 })
! Uncaught TypeError: Cannot add property 2, object is not extensible
> sketch.history.pop()
! Uncaught TypeError: Cannot delete property '1' of [object Array]
~~~

___________________________________________________

## ![ico-25 icon] Втрата контексту⟪Loss_of_context⟫

![ico-20 pin] У строгому режимі не відбувається неявної передачі контексту виклику.

![ico-25 pin] Втрата контексту (~_undefined_~) відбувається внаслідок того, що весь код усередині тіла класу виконується в **~strict mode~**, хоча явного вказівки 'use strict' у коді класу немає.

•••• none
За відсутності явного вказівника на об’єкт, що викликає метод
у строгому режимі _this_ не буде посиланням на глобальний об’єкт **window**.
У строгому режимі _this_ буде _undefined_.
••••

Повернемося до прикладу 8:

~~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine (points) {
    this.lines.push(points)
  }
}

const picture = new Picture
~~~~

![ico-20 warn] Втрата контексту відбувається завжди, якщо посилання на метод передається в нову змінну:

~~~demo
> const addLine = picture.addLine
< undefined
> addLine([{ x: 50, y: 50 }, { x: 250, y: 250 }])
! Uncaught TypeError: Cannot read properties of undefined (reading 'lines')
~~~

Оголосимо метод **~drawLine~** за допомогою стрілкової функції:

♦♦♦10♦♦♦

~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine = (points) => {
    this.lines.push(points)
  }
}
~~~

Тепер контекст виклику успадкованого методу **~drawLine~** визначається в момент створення екземпляра, і змінити його вже неможливо.
А в момент створення екземпляра, як ми вже знаємо, контекст виклику буде посиланням на екземпляр, що створюється.

Після виклику функції **~test~** лінія на полотні буде намальована.

~~~demo
> const picture = new Picture()
< undefined
> const test = picture.addLine
< undefined
> test([{ x: 50, y: 50 }, { x: 250, y: 250 }])
< undefined
~~~

___________________________________________________

♦♦♦11♦♦♦

~~~js
class User {
  constructor (name) {
    this.name = name || 'unknown'
  }

  addProperties (props) {
    if (!Array.isArray(props)) {
      console.error('The argument must be an array.')
      return
    }

    function setProp (prop) {
      try {
        this[prop.name] = prop.value
      } catch (err) {
        console.error(err.message)
      }
    }

    for (const prop of props) {
      setProp(prop)
    }
  }
}
~~~

~~~demo
> const user = new User('Piter')
< undefined
> user.addProperties([{ name: 'country', value: 'UA' }])
! Cannot set properties of undefined (setting 'country')
~~~

•••• none
У цьому прикладі контекст втрачається у функції **_setProp()_**,  оголошеній усередині методу **_addProperties_**
(внутрішня функція не успадковує контекст виклику батьківської функції).
••••

Внесемо деякі зміни до коду прикладу: перетворимо **~setProp()~** на стрілкову функцію:

~~~js
class User {
  constructor (name) {
    this.name = name || 'unknown'
  }

  addProperties (props) {
    if (!Array.isArray(props)) {
      console.error('The argument must be an array.')
      return
    }

    const setProp = (prop) => {
      try {
        this[prop.name] = prop.value
      } catch (err) {
        console.error(err.message)
      }
    }

    for (const prop of props) {
      setProp(prop)
    }
  }
}
~~~

Стрілкова функція **~setProp()~** оголошена всередині методу **~addProperties~**, контекст виклику якого — це посилання на екземпляр. У момент оголошення стрілкова функція отримує контекст виклику від методу **~addProperties~**, і цей контекст уже неможливо змінити.

~~~demo
> const user = new User('Piter')
< undefined
> user.addProperties([{ name: 'country', value: 'UA' }])
< undefined
> user
< ► User {name: 'Piter', country: 'UA'}
~~~

___________________________________________________

## ![ico-25 icon] Спадкування⟪Inheritance⟫

### ![ico-20 icon] extends⟪extends⟫

Ключове слово **~_extends_~** використовується для створення дочірнього класу.

•••• none
![ico-20 smile] Пекельна робота зі створення ланцюжка прототипів залишилася в минулому. <br />Більше не потрібно вручну виконувати безліч маніпуляцій за допомогою **Object.create** та **Object.setPrototypeOf**.<br />Більше не потрібно ламати голову над тим, чому у дочірнього класу зникає властивість _prototype.constructor_ і чому не успадковуються статичні властивості батьківського класу.
Ключове слово **_extends_** робить процес створення ланцюжка прототипів декларативним, безпечним і монолітним, перетворюючи складне низькорівневе «ручне» складання на лаконічну та зрозумілу конструкцію. <br />Синтаксис **_extends_** приховує під капотом одразу кілька обов’язкових кроків, які при використанні **Object.create** або **Object.setPrototypeOf** доводиться писати самостійно.
••••

^^^[]
![ico-20 warn] ^^**Object.create** пов’язує лише прототип нащадка та прототип батька. Статичні методи батька автоматично не успадковуються дочірнім класом.^^
![ico-20 warn] ^^Використання **Object.setPrototypeOf** для зміни прототипу вже створеного об’єкта — це вкрай повільна операція в JS. Вона порушує внутрішні оптимізації движка (hidden classes) для всіх подальших операцій із цим об’єктом.^^
![ico-20 warn] ^^При перезаписі прототипу за допомогою ~Object.create(Parent.prototype)~ властивість ~Child.prototype.constructor~ повністю стирається. Якщо її не відновити вручну, перевірка ~instance.constructor~ помилково повертатиме ~Parent~.^^
^^^

♦♦♦12♦♦♦

~~~js
class Provider extends Array {
  constructor () {
    super();
    ['Google', 'Mozilla', 'Opera', 'Safari', 'IE']
      .forEach((item, index) => { this[index] = item })
  }

  valueOf () {
    return this.length
  }
}
~~~

![ico-25 warn] ^^Зверніть увагу, що в конструкторі класу насамперед за допомогою **~super()~** ми викликаємо конструктор батьківського класу.^^

^^Створимо екземпляр класу **Provider**^^

~~~js
let provider = new Provider
~~~

^^Подивимося на ланцюжок прототипів:^^

~~~console

▼ Provider(5) ['Google', 'Mozilla', 'Opera', 'Safari', 'IE']
    0: 'Google'
    1: 'Mozilla'
    2: 'Opera'
    3: 'Safari'
    4: 'IE'
    length: 5
  ▼ [[Prototype]]: Array
      ► constructor: class Provider
      ► valueOf: ƒ valueOf()
      ► [[Prototype]]: Array(0)
~~~

^^Тепер протестуємо екземпляр:^^

~~~demo
> provider instanceof Provider
< true
> provider instanceof Array
< true

> provider + 5
< 10
> provider * 3
< 15
~~~

___________________________________________________

♦♦♦13♦♦♦

~~~js
const BaseClass = class Canvas {
  constructor (w = 300, h = 300) {
    Canvas.create(w, h)
  }

  static #context = null

  static getContext = () => this.#context

  static create (width, height) {
    if (this.#context) return

    // Одна канва на страницу, а не по канве на каждый запуск примера:
    // найдём свою по id, и только если её нет - создадим.
    const canvas = document.querySelector('#demo-canvas') || Object.assign(
      document.body.appendChild(document.createElement('canvas')),
      { id: 'demo-canvas' }
    )

    Object.assign(canvas, { width, height })
    this.#context = canvas.getContext('2d')
    this.#context.clearRect(0, 0, width, height)
  }

  setLineWidth (width = 2) {
    const context = Canvas.getContext()
    context.lineWidth = width 
  }
  setLineColor (color = '#09b') {
    const context = Canvas.getContext()
    context.strokeStyle = color
  }
  setFillColor (color = '#ff0') {
    const context = Canvas.getContext()
    context.fillStyle = color 
  }

  drawLine (points, lineWidth, lineColor) {
    const context = Canvas.getContext()
    context.beginPath()
    this.setLineWidth(lineWidth)
    this.setLineColor(lineColor)
    context.moveTo(points[0].x, points[0].y)
    context.lineTo(points[1].x, points[1].y)
    context.stroke()
  }
}
~~~

♦♦♦**~_extends_~**♦♦♦

~~~js
class ExtendedCanvas extends BaseClass {
  drawCircle (center, radius, lineWidth, lineColor, fill) {
    const context = BaseClass.getContext()
    context.beginPath()
    this.setLineWidth(lineWidth)
    this.setLineColor(lineColor)
    this.setFillColor(fill)
    context.arc(center.x, center.y, radius, 0, 2 * Math.PI)
    context.stroke()
    context.fill()
  }
}

const newCanvas = new ExtendedCanvas()
newCanvas.drawCircle({ x: 100, y: 100 }, 100)
newCanvas.drawLine([{ x: 20, y: 20 }, { x: 300, y: 400 }], 5, '#f0f')
~~~

{{{Classes-extends-1.js}}}

~~~console
▼ ExtendedCanvas {}
  ▼ [[Prototype]]: Canvas
    ► constructor: class ExtendedCanvas
    ► drawCircle: ƒ drawCircle(center, radius, lineWidth, lineColor, fill)
    ▼ [[Prototype]]: Object
      ► constructor: class Canvas
      ► drawLine: ƒ drawLine(points, lineWidth, lineColor)
      ► setFillColor: ƒ setFillColor(color = '#ff0')
      ► setLineColor: ƒ setLineColor(color = '#09b')
      ► setLineWidth: ƒ setLineWidth(width = 2)
      ► [[Prototype]]: Object
~~~

••••none
Обратите внимание, что метод **_drawCircle()_** находится в прототипе экземпляра
(что логично, поскольку это собственный метод дочернего класса)
а унаследованный метод **_drawLine()_** родительского класса **Canvas** находится в прототипе прототипа
(що відповідає прототипній моделі успадкування — ми отримали ланцюжок прототипів).
••••

___________________________________________________

### ![ico-20 icon] instanceof⟪instanceof⟫

Оператор **~_instanceof_~** відповідає на питання, чи створено об'єкт цим класом — або будь-яким його предком. Він іде ланцюжком прототипів, а не порівнює імена.

~~~demo
> class Animal {}
< undefined
> class Dog extends Animal {}
< undefined
> const dog = new Dog()
< undefined
> dog instanceof Dog
< true
> dog instanceof Animal
< true
> dog instanceof Array
< false
~~~

Тому **~dog instanceof Animal~** — теж **~_true_~**: **~Animal~** стоїть у тому самому ланцюжку, яким перевірка піднімається до самого кінця.

![ico-20 warn] Перевірка дивиться на ланцюжок, а не на того, хто викликав **~_new_~**. Підмініть об'єкту прототип після створення — і відповідь зміниться. **~_instanceof_~** каже, що в об'єкта в ланцюжку зараз, а не хто його зробив.

___________________________________________________

### ![ico-20 icon] super⟪super⟫

Методи батьківського класу доступні в дочірньому класі за допомогою ключового слова **~_super_~**.

Звичайні (не статичні) методи батьківського об’єкта успадковуються і доступні дочірньому об’єкту через ~_this_~. Ключове слово **~_super_~** для них потрібне лише тоді, коли метод із таким самим іменем є в екземплярі (або в дочірньому класі) і необхідно викликати батьківську версію.

Зі статичними методами (**~_static_~**) ситуація інша. У нас є два варіанти виклику статичного методу батьківського класу: через ключове слово **~_super_~** або через ім’я батьківського класу.
![ico-25 warn] У статичних методах ~_this_~ посилається на клас, у якому викликається метод. Якщо статичний метод батьківського класу викликається через ключове слово **~_super_~**, то ~_this_~ буде посиланням на дочірній клас.
Таким чином, статичні методи успадковуються, але контекст виклику в них буде посиланням на клас, у якому викликається метод.

![ico-25 warn] Важливо пам’ятати, що викликати статичні методи батьківського класу за допомогою ключового слова **~_super_~** можна лише всередині статичних методів дочірнього класу.

♦♦♦14♦♦♦

~~~js
const BaseClass = class Canvas {
  constructor (w = 300, h = 300) {
    Canvas.create(w, h)
  }

  static #context = null

  static getContext = () => this.#context

  static create (width, height) {
    if (this.getContext()) return

    // Одна канва на страницу, а не по канве на каждый запуск примера.
    const canvas = document.querySelector('#demo-canvas') || Object.assign(
      document.body.appendChild(document.createElement('canvas')),
      { id: 'demo-canvas' }
    )

    Object.assign(canvas, { width, height })
    this.#context = canvas.getContext('2d')
    this.#context.clearRect(0, 0, width, height)
  }

  static setLineWidth (width = 2) {
    this.getContext().lineWidth = width 
  }
  static setLineColor (color = '#09b') {
    this.getContext().strokeStyle = color
  }
  static setFillColor (color = '#ff0') {
    this.getContext().fillStyle = color
  }
}
~~~

◘◘ ![ico-25 cap] **~_extends_~** ◘◘

~~~js
class ExtendedCanvas extends BaseClass {
  constructor (w, h) {
    super(w, h)
  }
  static config (lineWidth, lineColor, fill) {
    super.create(360, 280)
    super.setLineWidth(lineWidth)
    super.setLineColor(lineColor)
    super.setFillColor(fill)
  }
  static drawLine (points, lineWidth, lineColor) {
    const context = super.getContext()
    this.config(lineWidth, lineColor)
    context.moveTo(points[0].x, points[0].y)
    context.lineTo(points[1].x, points[1].y)
    context.stroke()
  }
  static drawCircle (center, radius, lineWidth, lineColor, fill) {
    const context = super.getContext()
    this.config(lineWidth, lineColor, fill)
    context.arc(center.x, center.y, radius, 0, 2 * Math.PI)
    context.stroke()
    context.fill()
  }
}
~~~

^^![ico-20 speach] Створимо екземпляр дочірнього класу:^^

~~~js
BaseClass.create(400, 400)
ExtendedCanvas.drawCircle({ x: 110, y: 110 }, 100, 8, '#f50', '#ff7')
ExtendedCanvas.drawLine([{ x: 20, y: 20 }, { x: 220, y: 220 }], 5, '#f0f')
~~~

^^![ico-20 speach] і викличемо його метод  **~drawLine()~**^^

^^![ico-20 speach] Тепер лінія буде відтворюватися із заданою товщиною.^^

___________________________________________________

### ![ico-20 icon] super()⟪super_2⟫

У попередніх прикладах ми не використовували конструктор класу, що успадковує

![ico-20 warning] Коли потрібно додати власні властивості до екземпляра класу, що успадковує, без конструктора це зробити неможливо.

![ico-20 warning] Перше, що потрібно виконати у конструкторі класу, що успадковується, — викликати метод **~super()~**

![ico-20 pin] Чому **~super()~** — першим? Виконуючи ~_[[Construct]]_~ нащадка, рушій не створює об’єкт сам: цей крок він доручає конструктору батька, і відбувається це всередині **~super()~**. Поки **~super()~** не викликано, об’єкта ще немає — і звернення до ~_this_~ кине **^^_ReferenceError_^^**.

♦♦♦15♦♦♦

~~~js
const Sketch = class {
  constructor () {
    this.lines = []
  }

  addLine (from, to) {
    this.lines.push({ from, to })
  }
}

class Shaded extends Sketch {
  constructor () {
    super ()
    this.history = []
  }
}
~~~

В іншому разі буде згенеровано виняток:

~~~console
! Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
~~~

___________________________________________________


^^![ico-25 pin] Ключевое слово **_super_** работает и без классов — в обычных
объектах, через их прототип. Это отдельная тема, и она вынесена на свою
страницу:^^

[%%%super в литералах объектов%%%](page/super-in-object-literals)

## ![ico-25 icon] static⟪static⟫

Статичні методи класу оголошуються за допомогою ключового слова **~_static_~**.

•••• warn
![ico-25 warn] Ці методи можуть бути викликані лише як методи класу
![ico-25 warn] Усередині статичного методу _this_ вказує на конструктор класу, а не на екземпляр.
••••

♦♦♦16♦♦♦

~~~js
class Canvas {
  constructor () {
    this.canvas = Canvas.createCanvas()
    this.area = this.canvas.getContext('2d')
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: 'background: #ddd; margin-inline: 32px'
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }
}
~~~

У цьому прикладі статичний метод **~createCanvas~** класу **~Canvas~** створює та вставляє в тіло документа полотно canvas, а також додає до нього слухач події **~resize~**.
Після створення екземпляра та встановлення слухача події **~resize~** глобального об’єкта **~window~** створений екземпляр реагуватиме на зміну ширини вікна браузера.

~~~js
const picture = new Canvas()
window.onresize = function () {
  picture.canvas.dispatchEvent(new Event('resize'))
}
~~~

Давайте трохи вдосконалимо цей приклад. Додамо до класу **~Canvas~** статичну властивість **~instances~**, у якій реєструватимуться всі створені екземпляри, а також статичну властивість **~listener~**, яка прийматиме значення **~_true_~**, якщо слухач події ~resize~ встановлено для глобального об’єкта **~window~**.
Також додамо до класу **~Canvas~** статичний метод **~setListener~**, який встановлює слухач події ~resize~ для глобального об’єкта **~window~**, якщо статична властивість **~listener~** має значення **~_false_~**.

♦♦♦17♦♦♦

~~~js
class Canvas {
  constructor () {
    this.constructor.instances.add(this)
    this.canvas = this.constructor.createCanvas()
    this.area = this.canvas.getContext('2d')
  }

  static instances = new Set()
  static listener = false

  static setListener () {
    if (this.listener) {
      console.log('The listener is already enabled.')
      return
    }
    window.onresize = function () {
      const event = new Event('resize')
      Canvas.instances
        .forEach(instance => instance.canvas.dispatchEvent(event))
    }
    this.listener = true
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: `
        background: #ddd;
        margin: 32px;
        border: solid 1px #777;
      `
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }
}
~~~

Зверніть увагу, що слухач події ~resize~ глобального об’єкта **~window~**, який встановлюється за допомогою статичного методу класу **~setListener~**, створює та розповсюджує подію ~resize~ для всіх зареєстрованих екземплярів класу **~Canvas~**.
У конструкторі екземпляра ми реєструємо його у статичній властивості класу **~instances~** і викликаємо статичний метод класу **~createCanvas~**, який створює полотно ~canvas~ та додає до нього слухач події ~resize~.

___________________________________________________

### ![ico-20 icon] Де тут витік⟪Where_the_leak_is⟫

Реєстр **~instances~** тримає екземпляри **звичайним, сильним посиланням**. Клас живе стільки ж, скільки сторінка, — отже жоден зареєстрований екземпляр не буде зібраний складальником сміття. Ніколи.

![ico-20 pin] І посилань таких два. **~Canvas.instances~** тримає сам об'єкт, а обробник у **~window.onresize~** — замикання, у якому лежить **~Canvas~**. Обидва переживають будь-який екземпляр.

~~~demo
> const first = new Canvas()
< undefined
> const second = new Canvas()
< undefined
> Canvas.instances.size
< 2
> first.canvas.remove()
< undefined
> Canvas.instances.size
< 2
~~~

Прибрати полотно з документа недостатньо: у реєстрі лишився сам екземпляр, а в ньому — **~this.area~**, контекст малювання. Разом із ним у пам'яті лишається й бітова карта полотна, а це мегабайти на кожну тисячу на тисячу пікселів.

Лікується це двома способами. Перший — знімати з обліку руками: метод, який прибирає полотно з документа й викреслює екземпляр із реєстру. Він простий, але його треба не забути викликати. Другий — тримати в реєстрі слабкі посилання, і про нього нижче.

![ico-25 warn] У наведеному вище прикладі існує серйозна небезпека витоків пам’яті.

^^^[Витоки пам'яті]

Для повноцінної реєстрації об’єктів у реєстрі класу з можливістю їх обходу без витоків пам’яті використовується **~FinalizationRegistry~** разом із **~Set~** та **~WeakRef~**. Це дозволяє автоматично видаляти посилання на об’єкти з реєстру, щойно їх видалить збирач сміття.
^^Щоб екземпляр Canvas міг бути видалений збирачем сміття, потрібно:<br/>• Викликати метод очищення (видалити елемент із DOM-дерева);<br/>• Встановити нульове значення (null) для всіх змінних, які посилаються на цей екземпляр.^^


| [![ico-20 link] **~FinalizationRegistry~**⯈](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry) | [![ico-20 link] **~WeakRef~**⯈](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) |

~~~js
class Canvas {
  constructor () {
    const ref = new WeakRef(this)
    Canvas.#registry.add(ref)
    Canvas.#cleaner.register(this, ref)
    this.canvas = this.constructor.createCanvas()
    this.area = this.canvas.getContext('2d')
    
    Canvas.setListener()
  }

  static #registry = new Set()
  static #listener = false

  static #cleaner = new FinalizationRegistry((ref) => {
    Canvas.#registry.delete(ref)
    console.log('Об’єкт було видалено з пам’яті, реєстр очищено!')
  })

  static setListener () {
    if (this.#listener) return // Если слушатель уже есть, ничего не делаем
    
    window.onresize = function () {
      const event = new Event('resize')
      Canvas.#registry.forEach(ref => {
        const instance = ref.deref()
        if (instance && instance.canvas) {
          instance.canvas.dispatchEvent(event)
        }
      })
    }
    this.#listener = true
  }

  static getAliveInstances() {
    const alive = []
    for (const ref of this.#registry) {
      const obj = ref.deref()
      if (obj) alive.push(obj)
    }
    return alive
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: `
        background: #ddd;
        margin: 32px;
        border: solid 1px #777;
      `
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }

  destroy () {
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas)
    }
    this.canvas = null
    this.area = null
  }
}

const first = new Canvas()
const second = new Canvas()
~~~

^^^

___________________________________________________

♦♦♦18♦♦♦

~~~js
class Canvas {
  constructor () {
    this.canvas = document.body.appendChild(document.createElement('canvas'))
    Canvas.resizeCanvas ()
  }

  static resizeCanvas (event) {
    console.log(`name: '${this.name}'`)
  }
}

var pict = new Canvas()
window.onresize = Canvas.resizeCanvas
~~~

Коли метод **_~resizeCanvas()~_** буде викликано з конструктора, він виведе в консоль:

••name: 'Canvas'••

Змініть розмір вікна браузера
Тепер метод **_~resizeCanvas()~_** буде викликано в глобальній області видимості, і в консоль буде виведено:

••name: ''••

оскільки ~_this_~ всередині **_~resizeCanvas()~_** тепер вказує на глобальний об’єкт (**~window~**).

___________________________________________________

## ![ico-25 icon] Під капотом⟪Under_the_bonnet⟫

Усе, що було вище, — це те, як класом користуються. Далі — три факти про те, чим він є насправді. Без них важко зрозуміти, чому він поводиться саме так.

### ![ico-20 icon] Клас — це функція⟪A_class_is_a_function⟫

Не «майже функція» і не «обгортка над функцією». **~_typeof_~** відповідає буквально:

~~~demo
> class User {}
< undefined
> typeof User
< 'function'
~~~

Синтаксис класів — зручний запис того, що раніше писали руками: функція-конструктор і методи в її **~_prototype_~**. Движок робить те саме, тільки суворіше й коротше.

___________________________________________________

### ![ico-20 icon] Методи не перелічуються⟪Methods_are_not_enumerable⟫

Методи, записані в **~_prototype_~**, отримують прапорець **~enumerable: false~**. Тому цикл **~for..in~** їх не бачить і **~Object.keys()~** не показує — на відміну від полів екземпляра.

~~~demo
> class User {
...   name = 'Piter'
...   login () { console.log('in') }
... }
< undefined
> const user = new User()
< undefined
> Object.keys(user)
< ► ['name']
> Object.keys(User.prototype)
< ► []
> User.prototype.login
< ƒ login () { console.log('in') }
~~~

![ico-20 pin] Так і задумано: перебираючи об'єкт, майже завжди хочуть його дані, а не його поведінку. Метод нікуди не зник — він на місці й викликається, просто не потрапляє в перебір.

___________________________________________________

### ![ico-20 icon] Статика успадковується своїм ланцюжком⟪Statics_inherit_by_a_chain_of_their_own⟫

Статичні методи теж дістаються нащадку — і це та сама механіка прототипів, тільки не в екземплярів, а в самих класів.

~~~demo
> class Animal {
...   static kind () { return 'animal' }
... }
< undefined
> class Dog extends Animal {}
< undefined
> Dog.kind()
< 'animal'
> Object.getPrototypeOf(Dog) === Animal
< true
> Object.getPrototypeOf(Dog.prototype) === Animal.prototype
< true
~~~

![ico-20 pin] **~_extends_~** пов'язує одразу два ланцюжки: ~Dog.prototype~ успадковує від ~Animal.prototype~ — це про екземпляри, і сам ~Dog~ успадковує від ~Animal~ — це про статику. Два різні успадкування одним словом.

___________________________________________________

## ![ico-25 cap] Приклад SVG⟪Example_SVG⟫

У цьому прикладі ми будемо працювати з графікою [svg](external/svg).
^^**SVG** — це тип _XML_-розмітки, який має власний простір імен, що може бути вбудований у HTML5.^^
^^![ico-20 warn] Для коректної роботи svg-елементів потрібно, щоб браузер інтерпретував їх у просторі імен **SVG**.^^

^^^[createElementNS()]

^^![ico-20 warn] Для динамічного створення елементів SVG потрібно використовувати метод **~createElementNS()~** із зазначенням посилання на простір імен (**_NS_** - namespace)^^

^^Це необхідно для того, щоб браузер правильно розпізнавав і відображав ~svg~-елементи.^^

| Перший аргумент | посилання на простір імен (~http://www.w3.org/2000/svg~) |
| Другий аргумент | ім’я тегу елемента в цьому просторі імен |

^^Наприклад, щоб коректно створити контейнер для svg-графіки:^^

~~~js
document.createElementNS('http://www.w3.org/2000/svg', 'svg')
~~~

^^![ico-20 warn] Якщо використовувати звичайний метод ~createElement()~, то браузер за замовчуванням інтерпретуватиме його в просторі імен HTML.^^

**^^Valid Namespace URIs:^^**

| **^^HTML^^** | ^^http://www.w3.org/1999/xhtml^^ |
| **^^SVG^^**  | ^^http://www.w3.org/2000/svg^^   |

^^^

~~~demo
> const svg = document.createElement('svg')
< undefined
> svg.namespaceURI
< 'http://www.w3.org/1999/xhtml'
> const picture = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
< undefined
> picture.namespaceURI
< 'http://www.w3.org/2000/svg'
~~~

___________________________________________________

#### ![ico-20 icon] Базовий клас⟪Base_class⟫

Створимо клас **~SVG~**, який буде створювати елемент ~svg~:

~~~js
class SVG {
  constructor (w, h) {
    SVG.createCanvas()
    SVG.setSize(w, h)
  }
  static #canvas = null
  static #attrs = {
    line: ['x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width'],
    circle: ['cx', 'cy', 'r', 'stroke', 'stroke-width', 'fill']
  }

  static createCanvas () {
    if (this.#canvas) return
    this.#canvas = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    document.body.appendChild(SVG.#canvas)
  }

  static getCanvas () {
    return this.#canvas
  }

  static getAttrs (figure) {
    return this.#attrs[figure]
  }

  static setSize (w, h) {
    this.#canvas.setAttribute('width', w)
    this.#canvas.setAttribute('height', h)
  }

  drawFigure (figure, params) {
    if (!SVG.getAttrs(figure)) {
      console.error('Invalid figure:', figure)
    }
    const elem = document.createElementNS('http://www.w3.org/2000/svg', figure)
    SVG.getCanvas().appendChild(elem)
    for (const attr of SVG.getAttrs(figure)) {
      if (params[attr]) {
        elem.setAttribute(attr, params[attr])
      }
    }
    return elem
  }
}
~~~

••••none
Зверніть увагу, що контейнер _svg_ є статичною приватною властивістю (**_#canvas_**) класу **SVG** і створюється за допомогою статичного методу **_createCanvas_**. Він створюється лише один раз.
Клас **SVG** має також статичну приватну властивість **_#attrs_**, яка описує допустимі атрибути для кожного типу фігури.
Оскільки доступ до приватних статичних властивостей класу можливий лише всередині статичних методів цього класу, ми створюємо статичні методи **_getCanvas_** і **_getAttrs_** для доступу до цих властивостей.
••••

Перевірити роботу класу можна так:

~~~js
const picture = new SVG(360, 360)
picture.drawFigure('circle', {
  cx: 100,
  cy: 150,
  r: 80,
  stroke: '#090',
  'stroke-width': 5,
  fill: '#ff0d'
})
const image = new SVG(300, 300)
image.drawFigure('line', {
  x1: 20,
  y1: 30,
  x2: 180,
  y2: 270,
  stroke: '#f50',
  'stroke-width': 4
})
~~~

{{{Classes-3.js}}}

___________________________________________________

#### ![ico-20 icon] Дочірній клас⟪Subclass⟫

Тепер створимо дочірній клас **~ExtendedSVG~**, який успадковує від батьківського класу **~SVG~**:

~~~js
class ExtendedSVG extends SVG {
  constructor () {
    super(420, 420)
  }

  line (x1, y1, x2, y2, stroke = '#777', strokeWidth = 2) {
    super.drawFigure('line', {
      x1,
      y1,
      x2,
      y2,
      stroke,
      'stroke-width': strokeWidth
    })
  }
  circle (cx, cy, r, stroke = '#777', strokeWidth = 2, fill = '#fff5') {
    super.drawFigure('circle', {
      cx,
      cy,
      r,
      stroke,
      'stroke-width': strokeWidth,
      fill
    })
  }
}
~~~

У конструкторі дочірнього класу викличемо метод **~super()~**, щоб було створено контейнер **&lt;svg>** з потрібними розмірами.
••![ico-25 speach] Метод **_super()_** має бути викликаний першим у конструкторі, оскільки до його виклику значення _this_ не буде визначено.••

![ico-20 speach] Перевіримо, як працює розширений клас **~ExtendedSVG~**:

~~~js
const canvas = new ExtendedSVG
const picture = new ExtendedSVG

canvas.circle(150, 150, 100, '#090', 5, '#ff0d')
picture.line(20, 30, 180, 270, '#f50', 4)
~~~

{{{Classes-4.js}}}

___________________________________________________

## ![ico-25 hw] Тести⟪Tests⟫

♣♣♣♣
? Яке з наведених нижче тверджень є правильним щодо Class Expression?

+ Воно може бути як іменованим, так і безіменним, і не підлягає hoisting.
= Правильно! Вираз класу може бути анонімним або мати ім’я, доступне лише всередині самого класу. До моменту виклику класу він перебуває в зоні недоступності (temporal dead zone), і звернення до нього призводить до помилки **ReferenceError**.

- Воно обов’язково має мати унікальне ім’я в глобальній області видимості.
= Неправильно. Class Expression може бути абсолютно анонімним.

- Він автоматично переміщується (hoisted) у найвищу частину області видимості.
= Неправильно. Класи (як декларації, так і вирази) перебувають у зоні недоступності (temporal dead zone) до моменту їхньої ініціалізації в коді.

- Його не можна присвоїти змінній або передати як аргумент функції.
= Неправильно. Головна особливість Class Expression — це можливість присвоювати його змінним і передавати куди завгодно як звичайне значення.

? Який спеціальний символ використовується в синтаксисі сучасного JS для оголошення справді приватних властивостей і методів усередині класу?

- Ключове слово **private** перед іменем властивості.
= Неправильно. У JavaScript для інкапсуляції не використовується ключове слово **private** на рівні синтаксису полів.

- Символ підкреслення **_** на початку імені.
= Неправильно. Підкреслення **_** — це лише традиційна домовленість (convention) серед розробників, яка жодним чином не забороняє доступ до властивості ззовні.

+ Символ решітки **#** на початку імені властивості або методу.
= Правильно! Префікс **#** робить поля та методи дійсно приватними на рівні движка JavaScript.

- Символ долара **$** перед іменем.
= Неправильно. Символ **$** не має спеціального вбудованого значення для приватності в класах (хоча іноді використовується в бібліотеках на кшталт jQuery).

? Яке твердження щодо статичних методів (**static**) у класах JavaScript є правильним?

- Статичні методи автоматично копіюються в кожен новий створений екземпляр класу.
= Неправильно. Статичні методи належать самому класу-конструктору, а не його окремим екземплярам.

+ Статичні методи викликаються безпосередньо в класі, а не в його екземплярах, і ~_this_~ всередині них посилається на конструктор класу.
= Правильно! Ви викликаєте їх через ім’я класу (_Class.method()_), а ключове слово ~_this_~ всередині статичного методу вказує на сам клас.

- Статичні методи неможливо викликати, якщо в коді не створено хоча б один екземпляр класу.
= Неправильно. Навпаки, статичні методи існують незалежно від створення будь-яких екземплярів.

- Статичні методи за замовчуванням завжди є приватними.
= Неправильно. За замовчуванням статичні методи є публічними, якщо явно не вказано символ **#** перед їхнім іменем.

? Що станеться, якщо відокремити метод звичайного класу від екземпляра та викликати його як звичайну функцію (наприклад, _const fn = instance.method; fn()_)?

- ~_this_~ усередині методу автоматично залишиться прив’язаним до екземпляра класу.
= Неправильно. При відокремленні методу від об’єкта метод втрачає посилання на свій вихідний об’єкт («втрата контексту»).

- Виникне синтаксична помилка ще на етапі компіляції скрипта.
= Неправильно. Синтаксично передача методу як функції є цілком коректною, проблема проявиться лише під час виконання.

- ~_this_~ усередині методу завжди вказуватиме на глобальний об’єкт **window** у всіх режимах виконання.
= Неправильно. Тіла класів у JS завжди виконуються у строгому режимі (_strict mode_), тому при втраті контексту ~_this_~ не стає посиланням на глобальний об’єкт.

+ ~_this_~ всередині методу втратить контекст і в строгому режимі стане рівним ~_undefined_~.
= Правильно! Оскільки класи працюють у _strict mode_, під час виклику методу як звичайної функції значення ~_this_~ втрачається і стає ~_undefined_~, що призведе до винятку при спробі звернутися до властивостей через ~_this_~.

? Де в сучасному синтаксисі JS дозволено оголошувати публічні поля екземпляра класу?

+ Безпосередньо в тілі класу (поза методами та конструктором).
= Правильно! Стандарт **Class Fields** дозволяє оголошувати публічні властивості безпосередньо в тілі класу без використання this та конструктора.

- Тільки всередині методу _constructor_ з обов’язковим зазначенням ключового слова ~_this_~.
= Неправильно. Хоча історично це робилося саме так, сучасний синтаксис дозволяє виносити ініціалізацію полів назовні з конструктора.

- Виключно у прототипі класу після його повного оголошення через крапку.
= Неправильно. Властивість на _prototype_ — це одне значення, яке застосовується одразу до всіх екземплярів, а не поле конкретного екземпляра, і це не має жодного стосунку до синтаксису полів класу.

- Тільки всередині спеціального статичного блоку **_~static~_** {}.
= Неправильно. Статичний блок призначений для ініціалізації статичних змінних класу, а не публічних полів екземпляра.

♣♣♣♣

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Натискання на кнопку має змінювати текст на ній, показуючи кількість кліків. Однак код не працює. Виправ його.
class CustomButton {
  constructor (label) {
    this.label = label
    this.clicks = 0
    this.elem = document.createElement('button')
    this.elem.textContent = this.label
    this.elem.addEventListener('click', this.handleClick)
    document.body.appendChild(this.elem)
  }

  handleClick () {
    this.clicks++
    this.textContent = `Clicked: ${this.clicks}`
  }
}

const btn = new CustomButton('Click me!')
???
? 2 | кнопка з’явилася на сторінці
document.querySelector('button') !== null

? 2 | клік збільшує лічильник
document.querySelector('button').click()
btn.clicks === 1

? 2 | напис на кнопці змінюється при кліці та показує кількість кліків
document.querySelector('button').textContent === 'Clicked: 1'

? 3 | завдання вирішено без використання bind
/handleClick\s*=\s*[(\w$]/.test(SOURCE) && !/\.bind\s*\(/.test(SOURCE)
♠♠♠♠

♠♠♠♠ Вызов UserTracker.logAction('login') падает с TypeError, хотя статический метод increment() наследуется нормально. Разберись почему и почини — счётчик должен остаться приватным и быть одним на всех наследников.
const Tracker = class {
  static #count = 0

  static increment () {
    this.#count++
    console.log(`Total events tracked: ${this.#count}`)
  }
}

class UserTracker extends Tracker {
  static logAction (action) {
    console.log(`Action: ${action}`)
    this.increment()
  }
}

UserTracker.logAction('login')
???
? 2 | действие попадает в консоль, без исключения
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('login') } finally { console.log = real }
seen.some((line) => line.includes('login'))

? 4 | счётчик действительно растёт на каждом вызове
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('a'); UserTracker.logAction('b') } finally { console.log = real }
const n = (seen.join(' ').match(/\d+/g) || []).map(Number)
n.length >= 2 && n[n.length - 1] === n[n.length - 2] + 1

? 4 | счётчик один на всех: любой наследник, а не только UserTracker, продолжает общий счёт, а не начинает свой
class SecondTracker extends Tracker {
  static logAction (action) { this.increment() }
}
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('a'); SecondTracker.logAction('b') } finally { console.log = real }
const n = (seen.join(' ').match(/\d+/g) || []).map(Number)
n.length >= 2 && n[n.length - 1] === n[n.length - 2] + 1

? 2 | счётчик остался приватным (static #count)
/static\s+#count/.test(SOURCE)
♠♠♠♠

___

◘◘**![ico-20 hw] Квест 3**◘◘

~~~js
function createModelFactory (prefix) {
  return class DBModel {
    constructor (id) {
      this.dbId = `${prefix}_${id}`
    }
    
    static getModelName() {
      return DBModel.name
    }
  }
}

const OrderModel = createModelFactory('ORD')
const userOrder = new OrderModel('1024')

console.log(OrderModel.getModelName())
~~~

→→→ Що поверне OrderModel.getModelName()? | 'OrderModel', 'DBModel', TypeError, 'ORD_1024', undefined | DBModel →→→
___________________________________________________

[![ico-30 hw] Quiz](quiz/classes)
