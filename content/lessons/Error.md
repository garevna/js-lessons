# ![ico-30 study] Exceptions

{{p1}}
{{p2}}

{{p3}}

{{p4}}

___

## ![ico-30 icon] {{p6}}

☼☼☼ {{p5}} ☼☼☼

### ![ico-20 icon] Error

{{p7}}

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

{{p8}}

{{p9}}
{{p10}}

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

{{p11}}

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

{{p12}}
{{p13}}
{{p14}}

### ![ico-20 icon] SyntaxError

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

### ![ico-20 icon] ReferenceError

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

### ![ico-20 icon] TypeError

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

## ![ico-30 icon] {{p15}}

{{p16}}

{{p17}}

{{p18}}

{{p19}}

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

{{p20}}

{{p21}}

___

## ![ico-25 icon] try ... catch

{{p22}}

~~~js
try {
  ...
} catch (err) {
  ...
}
~~~

{{p23}}

♦♦♦7♦♦♦

~~~js
var obj = null

try {
  var x = obj.name
} catch (err) {
  var x = null
}
~~~

{{p24}}

~~~js
var x = obj.name
~~~

{{p25}}

{{p26}}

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

{{p27}}

~~~js
var obj = null

try {
  var x = obj.name
} catch {
  x = null
}
~~~

^^^

### ![ico-20 icon] finally

{{p28}}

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

{{throwAnything}}

___

{{p29}}

♦♦♦11♦♦♦

~~~js
try {
  throw new Error('Arguments not valid')
} catch (err) {
  console.error(`${err.name}: ${err.message}`)
}
~~~

{{p30}}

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

## ![ico-30 icon] AggregateError

{{aggWhat}}

~~~js
new AggregateError(errors, message)
~~~

{{aggArgs}}
{{aggErrors}}

{{aggWhere}}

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

{{aggCatch}}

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

^^{{stackNote}}^^

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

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

+ {{test01Variant1}}
= {{test01Variant1Answer}}

- {{test01Variant2}}
= {{test01Variant2Answer}}

- {{test01Variant3}}
= {{test01Variant3Answer}}

- {{test01Variant4}}
= {{test01Variant4Answer}}

? {{test02Question}}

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

+ {{test02Variant1}}
= {{test02Variant1Answer}}

- {{test02Variant2}}
= {{test02Variant2Answer}}

- {{test02Variant3}}
= {{test02Variant3Answer}}

- {{test02Variant4}}
= {{test02Variant4Answer}}

? {{test03Question}}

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

+ {{test03Variant1}}
= {{test03Variant1Answer}}

- {{test03Variant2}}
= {{test03Variant2Answer}}

- {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

~~~js
try {
  throw 'oops'
} catch (err) {
  console.log(typeof err, err.message)
}
~~~

+ {{test04Variant1}}
= {{test04Variant1Answer}}

- {{test04Variant2}}
= {{test04Variant2Answer}}

- {{test04Variant3}}
= {{test04Variant3Answer}}

- {{test04Variant4}}
= {{test04Variant4Answer}}

? {{test05Question}}

~~~js
var err = new Error('Arguments not valid')

err.name = 'ValidationError'

console.error(err)
~~~

+ {{test05Variant1}}
= {{test05Variant1Answer}}

- {{test05Variant2}}
= {{test05Variant2Answer}}

- {{test05Variant3}}
= {{test05Variant3Answer}}

- {{test05Variant4}}
= {{test05Variant4Answer}}

? {{test06Question}}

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

+ {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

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

+ {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

- {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}

? {{test08Question}}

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

+ {{test08Variant1}}
= {{test08Variant1Answer}}

- {{test08Variant2}}
= {{test08Variant2Answer}}

- {{test08Variant3}}
= {{test08Variant3Answer}}

- {{test08Variant4}}
= {{test08Variant4Answer}}

? {{test09Question}}

~~~js
var trouble = new AggregateError([new TypeError('bad')])

trouble.stack = 'Parse errors: element 1 is not an integer'

throw trouble
~~~

+ {{test09Variant1}}
= {{test09Variant1Answer}}

- {{test09Variant2}}
= {{test09Variant2Answer}}

- {{test09Variant3}}
= {{test09Variant3Answer}}

- {{test09Variant4}}
= {{test09Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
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
? 3 | {{quest01Check1}}
OUTPUT[0] === 'AggregateError'

? 4 | {{quest01Check2}}
OUTPUT[2] === '2'

? 3 | {{quest01Check3}}
Boolean(OUTPUT[1]) && !/is not an integer$/.test(OUTPUT[1])

? 2 | {{quest01Check4}}
/^TypeError: .+ \| TypeError: .+$/.test(OUTPUT[3])
♠♠♠♠

♠♠♠♠ {{quest02Task}}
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
? 3 | {{quest02Check1}}
OUTPUT[0] === '1500'

? 4 | {{quest02Check2}}
OUTPUT[1] === 'caught: Not enough!' && OUTPUT[2] === 'caught: Not a number!'

? 2 | {{quest02Check3}}
OUTPUT[3] === 'closed: 3'

? 3 | {{quest02Check4}}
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

♠♠♠♠ {{quest03Task}}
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
? 4 | {{quest03Check1}}
OUTPUT.length === 5 && !OUTPUT.some((line) => line.includes('TypeError'))

? 4 | {{quest03Check2}}
OUTPUT[0] === '3 4 7'

? 4 | {{quest03Check3}}
OUTPUT.slice(1).every((line) => line === OUTPUT[0])
♠♠♠♠
