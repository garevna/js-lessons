# ![ico-30 study] Exceptions⟪Exceptions⟫

Исключения приводят к прерыванию выполнения текущей функции.
Однако мы можем 'перехватывать' исключения и не допускать прерывания выполнения кода.

Когда мы 'перехватываем' исключение, то мы получаем некий объект, который содержит описание того, что привело к генерации исключения.

Прежде, чем перейти к перехвату исключений, разберемся с объектом ошибки (моделью исключения) и, соответственно, конструкторами, которые создают экземпляры ошибки.

___

## ![ico-30 icon] Конструкторы исключений⟪Exception_constructors⟫

☼☼☼ Видишь объект? - ищи конструктор ☼☼☼

### ![ico-20 icon] Error⟪Error⟫

Конструктор **~Error~** создаёт кастомный объект **~Error~**.

~~~demo
> console.dir(Error)
< ▼ ƒ Error()
<     stackTraceLimit: 10
<   ► captureStackTrace: ƒ captureStackTrace()
<   ► isError: ƒ isError()
<     length: 1
<     name: "Error"
<   ► prototype: {name: 'Error', message: '', toString: ƒ}
<   ► arguments: (...)
<   ► caller: (...)
<   ► [[Prototype]]: ƒ ()
~~~

![ico-20 warn] Конструктор **~Error~** может быть вызван без ключевого слова **~_new_~**.

Конструктор принимает необязательный параметр - текст сообщения об ошибке
^^(остальные опциональные параметры не были стандартизированы, и не поддерживаются браузерами).^^

♦♦♦1♦♦♦

~~~js
var err = new Error('Arguments are not valid')
~~~

~~~demo
> console.dir(err)
< ▼ Error: Arguments are not valid
<     at <anonymous>:1:11
<     message: "Arguments are not valid"
<     stack: "Error: Arguments are not valid\n    at <anonymous>:1:11"
<   ▼ [[Prototype]]: Object
<       ► constructor: ƒ Error()
<         message: ""
<         name: "Error"
<       ► toString: ƒ toString()
<       ► [[Prototype]]: Object
~~~

Однако мы можем добавлять свойства экземпляру конструктора **~Error~**.

♦♦♦2♦♦♦

~~~js
var error = new Error('Hello')

error.fileName = 'figure'
error.lineNumber = 11
error.stack = 'Welcome'
~~~

~~~demo
> console.dir(error)
< ▼ Error: Hello
<     fileName: "figure"
<     lineNumber: 11
<     message: "Hello"
<     stack: "Welcome"
<   ► [[Prototype]]: Object
> console.error(error)
! Error: Hello
~~~

___

Мы уже знаем основные типы исключений, такие как **^^_SyntaxError_^^**, **^^_ReferenceError_^^** и **^^_TypeError_^^**.
Для каждого типа исключения есть свой конструктор.
Однако каждый конструктор конкретного типа исключения наследует от конструктора **~Error~**.

### ![ico-20 icon] SyntaxError⟪SyntaxError⟫

~~~demo
> console.dir(SyntaxError)
< ▼ ƒ SyntaxError()
<     length: 1
<     name: "SyntaxError"
<   ► prototype: Error {name: 'SyntaxError', message: ''}
<   ► arguments: (...)
<   ► caller: (...)
<   ▼ [[Prototype]]: ƒ Error()
<       stackTraceLimit: 10
<     ► captureStackTrace: ƒ captureStackTrace()
<     ► isError: ƒ isError()
<       length: 1
<       name: "Error"
<     ► prototype: {name: 'Error', message: '', toString: ƒ}
<     ► arguments: (...)
<     ► caller: (...)
<     ► [[Prototype]]: ƒ ()
~~~

♦♦♦3♦♦♦

~~~js
var syntaxError = new SyntaxError('You should learn JS.')

syntaxError.name = 'Ignorant newbie Error.'
syntaxError.stack = 'Code execution failed.'
~~~

~~~demo
> console.dir(syntaxError)
< ▼ Ignorant newbie Error.: You should learn JS.
<     message: "You should learn JS."
<     name: "Ignorant newbie Error."
<     stack: "Code execution failed."
<   ► [[Prototype]]: Error
> console.error(syntaxError)
! Ignorant newbie Error.: You should learn JS.
~~~

___

### ![ico-20 icon] ReferenceError⟪ReferenceError⟫

~~~demo
> console.dir(ReferenceError)
< ▼ ƒ ReferenceError()
<     length: 1
<     name: "ReferenceError"
<   ▼ prototype: Error
<       ► constructor: ƒ ReferenceError()
<         message: ""
<         name: "ReferenceError"
<       ► [[Prototype]]: Object
<   ► arguments: (...)
<   ► caller: (...)
<   ► [[Prototype]]: ƒ Error()
~~~

♦♦♦4♦♦♦

~~~js
var referenceError = new ReferenceError('We do not know such a person.')

referenceError.name = 'Identification Error.'
referenceError.stack = 'Search for person failed.'
~~~

~~~demo
> console.dir(referenceError)
< ▼ Identification Error.: We do not know such a person.
<     message: "We do not know such a person."
<     name: "Identification Error."
<     stack: "Search for person failed."
<   ► [[Prototype]]: Error
> console.error(referenceError)
! Identification Error.: We do not know such a person.
~~~

___

### ![ico-20 icon] TypeError⟪TypeError⟫

~~~demo
> console.dir(TypeError)
< ▼ ƒ TypeError()
<     length: 1
<     name: "TypeError"
<   ► prototype: Error {name: 'TypeError', message: ''}
<   ► arguments: (...)
<   ► caller: (...)
<   ▼ [[Prototype]]: ƒ Error()
<       stackTraceLimit: 10
<     ► captureStackTrace: ƒ captureStackTrace()
<     ► isError: ƒ isError()
<       length: 1
<       name: "Error"
<     ► prototype: {name: 'Error', message: '', toString: ƒ}
<     ► arguments: (...)
<     ► caller: (...)
<     ► [[Prototype]]: ƒ ()
~~~

♦♦♦5♦♦♦

~~~js
var typeError = new TypeError('Invalid pincode')

typeError.name = 'Custom Error'
typeError.stack = 'Look here...'
~~~

~~~demo
> console.dir(typeError)
< ▼ Custom Error: Invalid pincode
<     message: "Invalid pincode"
<     name: "Custom Error"
<     stack: "Look here..."
<   ▼ [[Prototype]]: Error
<     ► constructor: ƒ TypeError()
<       message: ""
<       name: "TypeError"
<     ► [[Prototype]]: Object
> console.error(typeError)
! Custom Error: Invalid pincode
~~~

___

## ![ico-30 icon] Оператор throw⟪The_throw_statement⟫

Вы можете сами сгенерировать исключение с помощью оператора **~_throw_~**.

Оператор **~_throw_~** генерирует пользовательское исключение (ошибку).

Выполнение текущей функции будет прервано, и управление будет передано в первый блок **~_catch_~** в стеке вызовов.

Если блок **~_catch_~** отсутствует, выполнение программы завершится.

♦♦♦6♦♦♦

~~~js
var syntaxError = new SyntaxError('You should learn JS.')

syntaxError.name = 'Ignorant newbie Error.'
syntaxError.stack = 'Code execution failed.'
~~~

~~~demo
> throw syntaxError
! Uncaught Ignorant newbie Error.: You should learn JS.
~~~

Как видно из примера, результат в консоли будет тот же самый, что и в случае, когда мы выводим объект ошибки в консоль с помощью **~console.log~**.

Теперь, когда мы поняли, что из себя представляет экземпляр ошибки, как создавать пользовательские экземпляры ошибок, и как можно сгенерировать исключение, можно переходить к перехвату ошибок.

___

## ![ico-25 icon] try ... catch⟪try_..._catch⟫

Оператор ~try ... catch~ позволяет перехватить исключения, возникающие в процессе выполнения кода.

~~~js
try {
  ...
} catch (err) {
  ...
}
~~~

Если при выполнении кода в блоке **~try { ... }~** возникнет ошибка, управление перейдет в блок **~_catch_~** с передачей в качестве аргумента объекта ошибки.

♦♦♦7♦♦♦

~~~js
var obj = null

try {
  var x = obj.name
} catch (err) {
  var x = null
}
~~~

В этом примере при выполнении кода

~~~js
var x = obj.name
~~~

должно быть сгенерировано исключение, которое приведет к прерыванию работы программы.

Благодаря тому, что код выполняется в блоке **~_try_~**, исключение «перехватывается»: управление переходит в блок **~_catch_~**, где переменной **~x~** присваивается значение ~_null_~, и работа программы продолжается.

___

♦♦♦8♦♦♦

~~~js
function outerFunc () {
  return innerFunc()
}

function innerFunc () {
  try {
    return sample()
  } catch (err) {
    console.group(err.name)
    console.warn(err.message)
    console.groupEnd(err.name)
    return err.name === 'ReferenceError' ? 1 : 2
  }
}
~~~

~~~demo
> console.log('Result:', outerFunc())
< ▼ ReferenceError
?     sample is not defined
< Result: 1
~~~

♦♦♦9♦♦♦

~~~js
var sample = 5

function outerFunc () {
  return innerFunc()
}

function innerFunc () {
  try {
    return sample()
  } catch (err) {
    console.group(err.name)
    console.warn(err.message)
    console.groupEnd(err.name)
    return err.name === 'ReferenceError' ? 1 : 2
  }
}
~~~

~~~demo
> console.log('Result:', outerFunc())
< ▼ TypeError
?     sample is not a function
< Result: 2
~~~

___

^^^[ES 2019]

С 2019 года в блок **~_catch_~** не обязательно передавать аргумент:

~~~js
var obj = null

try {
  var x = obj.name
} catch {
  x = null
}
~~~

^^^

### ![ico-20 icon] finally⟪finally⟫

Этот блок кода отработает независимо от того, чем завершился ~try...catch~.

♦♦♦10♦♦♦

~~~js
try {
  throw {
    name: 'Hi',
    message: 'It\'s a joke',
    stack: 'Hello, sorry for the interruption, I really wanted to say hello 😉'
  }
} catch (err) {
  console.error(err.stack)
} finally {
  console.info('try...catch completed')
}
~~~

~~~console
! Hello, sorry for the interruption, I really wanted to say hello 😉
try...catch completed
~~~

![ico-20 warn] Обрати внимание: здесь брошен обычный объект, а не экземпляр **~Error~**. Оператор **~_throw_~** принимает любое значение — строку, число, объект, — а свойства ~name~, ~message~ и ~stack~ есть у него только потому, что мы их сами написали.

___

В результате выполнения кода:

♦♦♦11♦♦♦

~~~js
try {
  throw new Error('Arguments not valid')
} catch (err) {
  console.error(`${err.name}: ${err.message}`)
}
~~~

в консоль будет выброшено исключение:

~~~console
! Error: Arguments not valid
~~~

___

♦♦♦12♦♦♦

~~~js
var num = {}

try {
  if (typeof num !== 'number') {
    var err = new Error('Arguments not valid')
    err.name = 'ValidationError'
    throw err
  }
} catch (err) {
  console.error(`${err.name}: ${err.message}`)
}
~~~

~~~console
! ValidationError: Arguments not valid
~~~

~~~demo
> console.dir(err)
< ▼ ValidationError: Arguments not valid
<     at <anonymous>:5:15
<     name: "ValidationError"
<     message: "Arguments not valid"
<     stack: "ValidationError: Arguments not valid\n    at <anonymous>:5:15"
<   ► [[Prototype]]: Object
~~~

___

## ![ico-30 icon] AggregateError⟪AggregateError⟫

Конструктор **^^_AggregateError_^^** создаёт одну ошибку, которая держит в себе несколько других. Он нужен там, где неудача не одна: проверка формы нашла три негодных поля, загрузка пробовала четыре зеркала и ни одно не ответило. Бросать первую попавшуюся и молчать об остальных — значит рассказать четверть правды.

~~~js
new AggregateError(errors, message)
~~~

![ico-20 green-ok] принимает итерируемую коллекцию ошибок и — необязательно — общее сообщение;
![ico-20 green-ok] у экземпляра появляется свойство **~errors~** — массив тех самых ошибок, — а ~name~, ~message~ и ~stack~ у него обычные, как у любой другой ошибки.

Появился в 2020 году: есть во всех нынешних браузерах и в Node.js начиная с пятнадцатой версии.

♦♦♦13♦♦♦

~~~js
var numbers = [5, 'hero', 9, 34.5, 11]
var errors = []

for (var item of numbers) {
  // parseInt leaves an integer as it is and changes anything else
  if (parseInt(item) !== item) {
    errors.push(new TypeError(`${item} is not an integer`))
  }
}

var trouble = new AggregateError(errors, 'The list is not all integers')
~~~

~~~demo
> trouble.name
< 'AggregateError'
> trouble.message
< 'The list is not all integers'
> trouble.errors.length
< 2
> trouble.errors[0].message
< 'hero is not an integer'
> trouble.errors[1].message
< '34.5 is not an integer'
~~~

___

Перехватывают его как любую другую ошибку, а разбирают обходом **~errors~**:

♦♦♦14♦♦♦

~~~js
var numbers = [5, 'hero', 9, 34.5, 11]

function check (list) {
  var errors = []

  for (var item of list) {
    if (parseInt(item) !== item) {
      errors.push(new TypeError(`${item} is not an integer`))
    }
  }

  if (errors.length) throw new AggregateError(errors, 'The list is not all integers')

  return list
}

try {
  check(numbers)
} catch (err) {
  console.error(err.message)
  for (var one of err.errors) console.error(`${one.name}: ${one.message}`)
}
~~~

~~~console
! The list is not all integers
! TypeError: hero is not an integer
! TypeError: 34.5 is not an integer
~~~

^^![ico-20 warn] Свойство ~stack~ не стандартизировано, и консоль печатает не его: в заголовке она показывает ~name~ и ~message~. Поэтому ошибка, созданная без сообщения, выглядит в консоли просто как **_AggregateError_** — сколько бы текста ни было записано в ~stack~.^^

___

## ![ico-25 hw] Тесты⟪Tests⟫

♣♣♣♣
? Что увидит консоль?

~~~js
var errors = {
  notArray: new Error('Argument must be an array'),
  notNumber: new Error('Argument must be a number')
}

try {
  var arr = null
  for (var x of arr) console.log(x)
} catch (error) {
  throw errors.notArray
}
~~~

+ **~Uncaught Error: Argument must be an array~**
= Да. Перебор ~_null_~ бросает **~TypeError~**, его ловит **~catch~** — и бросает дальше уже свою, заготовленную ошибку; ловить её некому. ![ico-20 warn] Заготовки удобны, но у такой ошибки стек указывает на строку, где её **создали**, а не где бросили, и один и тот же объект гуляет по всему коду.

- **~Uncaught TypeError: arr is not iterable~**
= Эта ошибка возникла первой, но её перехватил **~catch~**; наружу вышла другая.

- **~Uncaught Error: Argument must be a number~**
= Такая заготовка в коде есть, но её никто не бросал.

- Ничего: исключение перехвачено
= Перехвачено первое, а **~catch~** бросил новое — и этого уже никто не ловит.

? Что окажется на странице?

~~~js
var errors = {
  noArguments: new Error('There must be some arguments'),
  notProperty: new Error('There is no such a property')
}

for (var key in errors) {
  errors[key].name = key
  errors[key].callback = function () {
    document.body.append(this.toString())
  }
}

function testProp (obj, prop) {
  if (!obj.hasOwnProperty(prop)) throw errors.notProperty
}

try {
  testProp({}, 'name')
} catch (error) {
  error.callback()
}
~~~

+ **~notProperty: There is no such a property~**
= Да. Ошибка — обычный объект: ей дали имя (ключ, под которым она лежит) и дописали метод. Метод вызван как **~error.callback()~**, поэтому ~_this_~ внутри — сама ошибка, а **~toString()~** у ошибки складывает имя и сообщение.

- **~There is no such a property~**
= Это только сообщение, а **~toString()~** ставит перед ним имя.

- **~Error: There is no such a property~**
= Так было бы, не перепиши цикл имя: он поставил вместо **~Error~** ключ **~notProperty~**.

- Ничего: у ошибки не может быть своих методов
= Может: экземпляр ошибки — такой же объект, как любой другой, и свойства ему дописываются так же.

? Что увидит консоль?

~~~js
var errors = {
  noArguments: new Error('There are no arguments')
}

function testArgs (arg) {
  if (!arg) throw errors.noArguments
}

try {
  testArgs()
} catch (error) {
  `Custom ${error.toString()}`
}
~~~

+ Ничего
= Да. Строка в **~catch~** вычисляется и выбрасывается: её никто не печатает и никуда не записывает. Исключение было, но от него не осталось следа — это худший вид обработки: код сделал вид, что ничего не случилось.

- **~Custom Error: There are no arguments~**
= Такая строка действительно собирается — и тут же пропадает: её не передали ни в **~console.log~**, ни куда-либо ещё.

- **~Uncaught Error: There are no arguments~**
= Нет: ошибка перехвачена, наружу она не вышла.

- **~Error: There are no arguments~**
= Исключение с таким текстом было сгенерировано, но в консоль оно не попало: его перехватили и промолчали.

? Что напечатает этот код?

~~~js
try {
  throw 'oops'
} catch (err) {
  console.log(typeof err, err.message)
}
~~~

+ **~string undefined~**
= Да. Оператор **~throw~** принимает любое значение; брошена строка, а свойства **~message~** у строки нет.

- **~object oops~**
= Нет: брошенная строка не превращается в объект ошибки.

- **~string oops~**
= Нет: **~err.message~** — свойство объекта ошибки, а здесь в **~err~** лежит сама строка.

- **~TypeError~**: бросать можно только ошибки
= Нет, бросать можно что угодно — другое дело, что ловить такое неудобно.

? Что будет в заголовке красной строки?

~~~js
var err = new Error('Arguments not valid')

err.name = 'ValidationError'

console.error(err)
~~~

+ **~ValidationError: Arguments not valid~**
= Да. Заголовок складывается из **~name~** и **~message~**, а имя переписали до того, как к ошибке обратились.

- **~Error: Arguments not valid~**
= Нет: имя — обычное свойство, и его новое значение попадёт в заголовок.

- **~ValidationError~** без сообщения
= Нет: сообщение осталось тем, что передали конструктору.

- **~Error: ValidationError~**
= Нет, местами они не меняются: сначала имя, потом сообщение.

? Что напечатает код?

~~~js
var obj = {
  name: 'sample',
  type: 'figure',
  test: function () {
    throw new Error('Sample error')
  }
}

for (var prop in obj) {
  console.log(typeof obj[prop] === 'function' ? obj[prop]() : obj[prop])
}
~~~

+ **~sample~**, **~figure~** — и дальше необработанная **~Error: Sample error~**
= Да. Два первых свойства печатаются, на третьем вызов бросает ошибку, и, поскольку ловить её некому, цикл не продолжится: прерывается не итерация, а всё, что было в стеке.

- **~sample~**, **~figure~**, ~_undefined_~
= Нет: функция не вернула ничего — она бросила ошибку, а это не то же самое.

- **~sample~**, **~figure~** — и больше ничего, ошибка пропадёт
= Нет: непойманная ошибка не пропадает, она выходит в консоль.

- Ничего: ошибка случится до первой печати
= Нет: до метода цикл доходит третьим, и две строки уже напечатаны.

? А здесь?

~~~js
var obj = {
  name: 'sample',
  type: 'figure',
  test: function () {
    var err = new Error('Ha-ha!')
    err.name = 'It is a joke: '
    throw err
  }
}

for (var prop in obj) {
  if (typeof obj[prop] !== 'function') {
    console.log(obj[prop])
    continue
  }

  try {
    obj[prop]()
  } catch (err) {
    console.log(err.name, err.message)
  }
}
~~~

+ **~sample~**, **~figure~**, **~It is a joke:  Ha-ha!~**
= Да. Исключение сгенерировано и здесь, но его перехватили — и цикл спокойно дошёл до конца. Двойной пробел не опечатка: двоеточие с пробелом дописаны в само имя, а **~console.log~** ставит свой пробел между аргументами.

- **~sample~**, **~figure~** — и необработанная ошибка
= Нет: вызов обёрнут в **~try~**, и ошибка дальше **~catch~** не ушла.

- **~sample~**, **~figure~**, **~Error: Ha-ha!~**
= Нет: имя у ошибки переписано, и печатается именно оно.

- **~sample~**, **~figure~**, ~_undefined_~
= Нет: в **~catch~** печатают имя и сообщение, а не то, что вернул метод.

? В каком порядке выйдут строки?

~~~js
function read () {
  try {
    return 'value'
  } finally {
    console.log('cleanup')
  }
}

console.log(read())
~~~

+ сначала **~cleanup~**, потом **~value~**
= Да. Значение уже вычислено и ждёт, но **~finally~** выполняется прежде, чем функция его отдаст.

- сначала **~value~**, потом **~cleanup~**
= Нет: **~_return_~** не выпускает управление из функции мимо **~finally~**.

- только **~value~**
= Нет: **~finally~** выполняется всегда, в том числе после **~_return_~**.

- только **~cleanup~**
= Нет: возвращённое значение никуда не делось, его печатает внешний **~console.log~**.

? Что покажет консоль?

~~~js
var trouble = new AggregateError([new TypeError('bad')])

trouble.stack = 'Parse errors: element 1 is not an integer'

throw trouble
~~~

+ **~Uncaught AggregateError~** — и больше ничего
= Да. В заголовке консоль показывает **~name~** и **~message~**; сообщения у этой ошибки нет, потому что конструктору его не передали, а **~stack~** — не стандарт, и записанное в него консоль не печатает.

- текст из **~stack~**: **~Parse errors: element 1 is not an integer~**
= Так было в старых версиях Chrome, и на этом построена не одна картинка в интернете — в том числе та, что до недавнего времени стояла в этом уроке. Сегодня консоль печатает не **~stack~**.

- **~Uncaught AggregateError: bad~**
= Нет: **~bad~** — сообщение вложенной ошибки, а у самой **~AggregateError~** сообщения нет.

- **~Uncaught TypeError: bad~**
= Нет: брошена **~AggregateError~**, а вложенные ошибки лежат в **~errors~** и сами по себе не всплывают.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Проверка останавливается на первой же негодной записи, и о второй никто не узнает. Почини так, чтобы она прошла список до конца, собрала все негодные записи и бросила одну **~AggregateError~** с общим сообщением — своим, а не взятым у одной из вложенных ошибок (например, **~The list is not all integers~**), а каждая негодная запись осталась внутри отдельным **~TypeError~** со своим сообщением.
var numbers = [5, 'hero', 9, 34.5, 11]

function check (list) {
  for (var item of list) {
    if (parseInt(item) !== item) throw new TypeError(`${item} is not an integer`)
  }

  return list
}

try {
  check(numbers)
} catch (err) {
  console.log(err.name)
  console.log(err.message)
  console.log(err.errors ? err.errors.length : 0)
  console.log(err.errors ? err.errors.join(' | ') : err.name)
}
???
? 3 | брошена одна ошибка, и это AggregateError
OUTPUT[0] === 'AggregateError'

? 4 | в ней собраны обе негодные записи, а не только первая
OUTPUT[2] === '2'

? 3 | у неё своё общее сообщение, а не сообщение одной из вложенных ошибок
Boolean(OUTPUT[1]) && !/is not an integer$/.test(OUTPUT[1])

? 2 | внутри остались настоящие TypeError, а не строки
/^TypeError: .+ \| TypeError: .+$/.test(OUTPUT[3])
♠♠♠♠

♠♠♠♠ Функция **~read~** проверяет значение и возвращает его, а блок **~finally~** после каждого вызова прибирает за собой — и заодно глотает всё подряд: вместо прочитанного возвращается **~closed~**, а ошибки не доходят до того, кто их ждёт. Почини так, чтобы правильное значение возвращалось, ошибки выходили наружу, а уборка по-прежнему делалась после каждого вызова.
var closed = 0

function read (value) {
  try {
    if (typeof value !== 'number') throw new Error('Not a number!')
    if (value < 1000) throw new Error('Not enough!')
    return value
  } finally {
    closed++
    return 'closed'
  }
}

try {
  console.log(read(1500))
} catch (err) {
  console.log('caught:', err.message)
}
try {
  console.log(read(500))
} catch (err) {
  console.log('caught:', err.message)
}
try {
  console.log(read())
} catch (err) {
  console.log('caught:', err.message)
}

console.log('closed:', closed)
???
? 3 | правильное значение возвращается
OUTPUT[0] === '1500'

? 4 | обе ошибки дошли до того, кто вызывал
OUTPUT[1] === 'caught: Not enough!' && OUTPUT[2] === 'caught: Not a number!'

? 2 | уборка сделана после каждого из трёх вызовов
OUTPUT[3] === 'closed: 3'

? 3 | уборка осталась в finally, и он только прибирает: в нём нет ни return, ни throw
const from = SOURCE.search(/finally\s*\{/)
const open = SOURCE.indexOf('{', from)
let depth = 0
let to = SOURCE.length
for (let at = open; at < SOURCE.length; at++) {
  if (SOURCE[at] === '{') depth++
  if (SOURCE[at] === '}' && --depth === 0) { to = at; break }
}
from !== -1 && !/\b(return|throw)\b/.test(SOURCE.slice(open, to))
♠♠♠♠

♠♠♠♠ Метод **~changeParams~** верит аргументу на слово, и любой вызов не по форме роняет код: ~_null_~, вызов без аргумента, объект без **~center~**, пустой массив. Почини так, чтобы ни один из пяти вызовов не бросил исключение: правильный аргумент применяется целиком, а любой другой не меняет ничего — параметры остаются такими, какими были.
var figure = {
  type: 'circle',
  params: {
    center: [0, 0],
    radius: 10
  },
  changeParams: function (newParams) {
    this.params.center[0] = newParams.center[0] || 0
    this.params.center[1] = newParams.center[1] || 0
    this.params.radius = newParams.radius || 10
  }
}

function show (what) {
  try {
    figure.changeParams(what)
    console.log(figure.params.center[0], figure.params.center[1], figure.params.radius)
  } catch (err) {
    console.log(`${err.name}: ${err.message}`)
  }
}

show({ center: [3, 4], radius: 7 })
show(null)
show()
show({ name: 5, size: 8 })
show([])
???
? 4 | ни один вызов не уронил код: пять строк, и ни одного TypeError
OUTPUT.length === 5 && !OUTPUT.some((line) => line.includes('TypeError'))

? 4 | правильный аргумент применён целиком
OUTPUT[0] === '3 4 7'

? 4 | негодные аргументы ничего не испортили: параметры остались прежними
OUTPUT.slice(1).every((line) => line === OUTPUT[0])
♠♠♠♠
