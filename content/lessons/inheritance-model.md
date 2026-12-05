# ![ico-30 study] {{p1}}

••••
{{p2}}

{{p3}}
••••

@@@@
{{p4}}
<img src="images/self-logo.png"/>
@@@@

{{p5}}

••{{p6}}••

___

@@@@
![](illustrations/smoke-monkey.gif)
{{p7}}
@@@@

___

••••
{{p8}}
{{p9}}
{{p10}}
{{p11}}
••••

••••
{{p12}}
{{p13}}
{{p14}}
••••

{{p15}}

••••
{{p16}}

{{p17}}

{{p18}}

••••
___

## ![ico-25 icon] prototype

{{p19}}

◘◘![ico-25 cap] **1**◘◘

~~~js
var sample = {
  name: 'master'
}
~~~

{{p20}}

~~~console
▼ { name: "master" }
    name: "master"
  ► [[Prototype]]: Object
~~~

{{p21}}

{{p22}}

___

@@@@

![](illustrations/cat-no.gif)
{{p23}}<br /><br />{{p24}}<br /><br />{{p25}}

@@@@

___

{{p26}}

{{p27}}

~~~console
▼ { name: "master" }
    name: "master"
  ▼ [[Prototype]]:
      ► constructor: ƒ Object()
      ► hasOwnProperty: ƒ hasOwnProperty()
      ► isPrototypeOf: ƒ isPrototypeOf()
      ► propertyIsEnumerable: ƒ propertyIsEnumerable()
      ► toLocaleString: ƒ toLocaleString()
      ► toString: ƒ toString()
      ► valueOf: ƒ valueOf()
      ► __defineGetter__: ƒ __defineGetter__()
      ► __defineSetter__: ƒ __defineSetter__()
      ► __lookupGetter__: ƒ __lookupGetter__()
      ► __lookupSetter__: ƒ __lookupSetter__()
      ► get __proto__: ƒ __proto__()
      ► set __proto__: ƒ __proto__()
~~~

{{p28}}

{{p29}}

{{p30}}

••••warn
{{p31}}
••••

~~~demo
> sample.__proto__ === Object.prototype
< true
~~~

{{p32}}

{{p33}}

{{p34}}

•••• question
{{p35}}

{{newWhy}}
••••

{{p36}}

••••
{{p37}}
{{p38}}
{{p39}}
{{p40}}
••••

![](illustrations/prototype.svg)

___

## ![ico-25 icon] constructor

{{constructor_1}}

◘◘![ico-25 cap] **2**◘◘

~~~js
function User () {}

var user = new User()

user.name = 'Piter'

console.dir(User)

console.log(user)
~~~

{{constructor_2}}

~~~console
▼ ƒ User()
    length: 0
    name: "User"
  ▼ prototype:
      ► constructor: ƒ User()
      ► [[Prototype]]: Object
    arguments: null
    caller: null
  ► [[Prototype]]: ƒ ()
~~~

~~~console
▼ User {name: 'Piter'}
    name: "Piter"
  ▼ [[Prototype]]: Object
    ► constructor: ƒ User()
    ► [[Prototype]]: Object
~~~

{{constructor_3}}

{{constructor_4}}

{{constructor_5}}

{{constructor_6}}

~~~demo
> User.prototype.constructor === user.__proto__.constructor
< true
~~~

{{constructor_7}}

~~~js
const clone = new user.__proto__.constructor()
~~~

{{constructor_8}}

~~~demo
> user.__proto__ === User.prototype
< true
> clone.__proto__ === User.prototype
< true
~~~

^^{{constructor_9}}^^

••••
{{constructor_10}}
••••

☼☼☼ {{function_slogan}} ☼☼☼

•••• none
{{constructor_11}}

{{constructor_12}}

{{constructor_13}}
{{constructor_14}}
{{constructor_15}}
{{constructor_16}}
••••

••••
{{constructor_17}}
{{constructor_18}}
{{constructor_19}}
••••

◘◘![ico-25 cap] **3**◘◘

~~~js
function User (name = 'Unknown', speciality = 'developer') {
  this.name = name
  this.speciality = speciality
}
~~~

~~~demo
> var user = new User('Piter', 'worker')
< undefined
> user
< ▼ User {name: 'Piter', speciality: 'worker'}
<     name: "Piter"
<     speciality: "worker"
<   ▼ [[Prototype]]: Object
<       ► constructor: ƒ User(name = 'Unknown', speciality = 'developer')
<       ► [[Prototype]]: Object
~~~

![](illustrations/constructor.svg)

___

^^^[4]

^^{{example}}^^

~~~demo
> var sigma = new (function Sigma () {})
< undefined
> var sample = new (function Sigma () {})
< undefined
> sigma.__proto__.constructor
< ƒ Sigma () {}
> sample.__proto__.constructor
< ƒ Sigma () {}
> sample.__proto__.constructor === sigma.__proto__.constructor
< false
~~~

^^{{constructor_20}}^^
^^{{constructor_21}}^^
^^{{constructor_22}}^^
^^{{constructor_23}}^^

^^^
___

## ![ico-25 icon] {{delegation}}

{{delegation_1}}
{{delegation_2}}

••••
{{delegation_3}}
••••

{{delegation_4}}
{{delegation_5}}

••••
{{delegation_6}}
••••

___

### ![ico-20 icon] Object.setPrototypeOf

{{setPrototypeOf_1}}

~~~demo
> var dev = new (function Developer () { this.name = 'Piter' })
< undefined
> var proto = { speciality: 'developer', profile: 'front-end' }
< undefined
> Object.setPrototypeOf(proto, null)
< ► {speciality: 'developer', profile: 'front-end'}
> Object.setPrototypeOf(dev, proto)
< ▼ Developer {name: 'Piter'}
<     name: "Piter"
<   ▼ [[Prototype]]: Object
<       profile: "front-end"
<       speciality: "developer"
> dev.__proto__
< undefined
> proto.__proto__
< undefined
~~~

^^{{setPrototypeOf_2}}^^
^^{{setPrototypeOf_3}}^^
^^{{setPrototypeOf_4}}^^

~~~demo
> dev.constructor
< undefined
> dev.speciality
< 'developer'
~~~

{{another}}

___

### ![ico-20 icon] OLOO

^^{{oloo_1}}^^

◘◘![ico-25 cap] **5**◘◘

~~~js
const proto = {
  say () {
    return `Hi, I am ${this.name}`
  }
}

const dev = Object.create(proto)
dev.name = 'Piter'
~~~

^^{{oloo_2}}^^
^^{{oloo_3}}^^

◘◘![ico-25 cap] **6**◘◘

~~~js
var Employee = {
  setName (name) {
    this.name = name
  },
  getName () {
    return this.name
  }
}

var Developer = Object.create(Employee)

Developer.setup = function (name, stack) {
  this.setName(name)
  this.stack = stack
}

Developer.code = function () {
  return `${this.getName()} writes ${this.stack}`
}
~~~

~~~demo
> var dev = Object.create(Developer)
< undefined
> dev.setup('Piter', 'Vue.js')
< undefined
> dev.code()
< 'Piter writes Vue.js'
~~~

^^{{oloo_4}}^^

•••• none
_dev_ → **_Developer_** → **_Employee_** → {=black.Obj.prototype}
••••

___

### ![ico-20 icon] Object.getPrototypeOf()

•••• warn
{{proto_depricated}}
••••

{{example}}

~~~demo
> const proto = Object.create(null)
< undefined
> const user = Object.create(null)
< undefined
> Object.setPrototypeOf(user, proto)
< ► {}
> proto.role = 'user'
< 'user'
> user
< ▼ {}
<    ▼ [[Prototype]]: Object
<        role: "user"
> user.__proto__
< undefined
> Object.getPrototypeOf(user)
< ► {role: 'user'}
> proto.__proto__
< undefined
> Object.getPrototypeOf(proto)
< null
~~~

^^{{oloo_5}}^^

~~~console
    ▼ [[Prototype]]: Object
~~~

^^{{oloo_6}}^^

^^{{oloo_7}}^^

___

^^{{add_name}}^^

~~~demo
> user.name = 'Piter'
< 'Piter'
> user.name
< 'Piter'
> user.role
< 'user'
> user
< ▼ {name: 'Piter'}
<      name: "Piter"
<    ▼ [[Prototype]]: Object
<        role: "user"
~~~

{{oloo_8}}

•••• warn
{{oloo_9}}
{{oloo_10}}
••••

{{oloo_11}}

~~~demo
> user.role = 'admin'
< 'admin'
> proto.role
< 'user'
> delete user.role
< true
> user.role
< 'user'
~~~

{{oloo_12}}

___

### ![ico-25 warn] {{anti_pattern}}

{{anti_pattern_0}}

◘◘![ico-25 cap] **7**◘◘

~~~js
function Sigma () {}

Sigma.prototype.say = function () {
  console.log('I\'m the instance of Sigma: ', this instanceof Sigma)
}
var obj = {}
obj.__proto__ = Sigma.prototype
obj.say()
~~~

{{anti_pattern_1}}

•••• error
{{anti_pattern_2}}
{{anti_pattern_3}}
{{anti_pattern_4}}
{{anti_pattern_5}}
••••

___

## ![ico-25 icon] this

☼☼☼ {{call_context}} ☼☼☼

![](illustrations/call-context.svg)

{{call_context_1}}

{{call_context_2}}

{{call_context_3}}

{{call_context_4}}

{{call_context_5}}

{{call_context_6}}

◘◘![ico-25 cap] **8**◘◘

~~~js
function Post (author) {
  this.published = Date.now()
  this.author = author
  this.title = prompt('Enter the title:')
  this.text = prompt('Enter the text:')
}

Post.prototype.getAuthor = function () {
  return `Post author: ${this.author}`
}
~~~

~~~demo
> var post1 = new Post('Piter')
< undefined
> var post2 = new Post('Helen')
< undefined
> post1.getAuthor()
< 'Post author: Piter'
> post2.getAuthor()
< 'Post author: Helen'
~~~

{{call_context_7}}

{{call_context_8}}

{{call_context_9}}

{{call_context_10}}

~~~js
Post.prototype.setPublisher = function (name) {
  var ref = Object.getPrototypeOf(this)
  ref.publisher = name
}
~~~

{{call_context_11}}
{{call_context_12}}

~~~demo
> post1.setPublisher('Google')
< undefined
> post1.publisher
< 'Google'
> post2.publisher
< 'Google'
> post2.setPublisher('Youtube')
< undefined
> post1.publisher
< 'Youtube'
> post2.publisher
< 'Youtube'
~~~

___

## ![ico-25 icon] {{prototype_chain}}

{{prototype_chain_1}}

~~~console
▼ Post {published: 1796284775075, author: 'Helen', title: 'Hi!', text: "I'm Helen!"}
    author: "Helen"
    published: 1796284775075
    text: "I'm Helen!"
    title: "Hi!"
  ▼ [[Prototype]]: Object
      ► getAuthor: ƒ ()
        publisher: "Youtube"
      ► setPublisher: ƒ (name)
      ► constructor: ƒ Post(author)
      ► [[Prototype]]: Object
        ► constructor: ƒ Object()
        ► hasOwnProperty: ƒ hasOwnProperty()
        ► isPrototypeOf: ƒ isPrototypeOf()
        ► propertyIsEnumerable: ƒ propertyIsEnumerable()
        ► toLocaleString: ƒ toLocaleString()
        ► toString: ƒ toString()
        ► valueOf: ƒ valueOf()
        ► __defineGetter__: ƒ __defineGetter__()
        ► __defineSetter__: ƒ __defineSetter__()
        ► __lookupGetter__: ƒ __lookupGetter__()
        ► __lookupSetter__: ƒ __lookupSetter__()
        ► __proto__: (...)
        ► get __proto__: ƒ __proto__()
        ► set __proto__: ƒ __proto__()
~~~

{{prototype_chain_2}}

{{prototype_chain_3}}

^^{{prototype_chain_4}}^^

{{prototype_chain_5}}
{{prototype_chain_6}}

~~~demo
> post2.hasOwnProperty('author')
< true
> post2.propertyIsEnumerable('author')
< true
> post2.hasOwnProperty('constructor')
< false
> Object.getPrototypeOf(post2).hasOwnProperty('constructor')
< true
> Object.getPrototypeOf(post2).propertyIsEnumerable('constructor')
< false
~~~

{{prototype_chain_7}}

{{prototype_chain_8}}

•••• warn
{{prototype_chain_9}}
{{prototype_chain_10}}
••••

^^{{prototype_chain_11}}^^

[%%%{{prototype_chain_12}}%%%](page/super-in-object-literals)

___

## ![ico-25 icon] {{new}}

{{new_intro}}

{{new_slot}}

•••• none
{{new_methods}}

{{new_call}}
{{new_construct}}
••••

{{new_constructor}}

{{built_in_funcs}}

~~~demo
> new parseInt('5')
! Uncaught TypeError: parseInt is not a constructor
~~~

{{constructExpression}}

{{constructScheme}}

•••• none
{{step_1}}
{{step_2}}
{{step_3}}
{{step_4}}
{{step_5}}
{{step_6}}
••••

{{constructWhoWorks}}

{{new_by_hand}}

◘◘![ico-25 cap] **9**◘◘

~~~js
function User (name) {
  this.name = name
}

User.prototype.hello = function () {
  return 'Hi, ' + this.name
}

var byHand = Object.create(User.prototype)   // 4

byHand.init = User                           // 5
byHand.init('Ann')                           // 5
delete byHand.init
~~~

{{new_alternative}}

~~~js
var byNew = new User('Ann')                  // 1–6
~~~

~~~demo
> byHand
< ► User {name: 'Ann'}
> byNew
< ► User {name: 'Ann'}
> byHand.hello()
< 'Hi, Ann'
> byNew.hello()
< 'Hi, Ann'
> byHand instanceof User
< true
> byNew instanceof User
< true
~~~

{{constructHandNote}}

___

{{constructReturn}}

◘◘![ico-25 cap] **10**◘◘

~~~js
function Strange () {
  this.name = 'lost'
  return { name: 'returned' }
}

function Plain () {
  this.name = 'kept'
  return 42
}
~~~

~~~demo
> new Strange()
< ► {name: 'returned'}
> new Plain()
< ► Plain {name: 'kept'}
~~~

{{constructReturnNote}}

___

{{constructNotPrototype}}

◘◘![ico-25 cap] **11**◘◘

~~~js
function Delta () {
  this.ok = true
}

Delta.prototype = 42
~~~

~~~demo
> var delta = new Delta()
< undefined
> delta
< ► {ok: true}
> delta.__proto__ === Object.prototype
< true
~~~

___

{{constructWithoutNew}}

~~~demo
> var ann = User('Ann')
< undefined
> ann
< undefined
> window.name
< 'Ann'
~~~

{{see_later}}

___

## ![ico-25 icon] {{constructors}}

### ![ico-20 icon] {{build_in_constructor}}

{{build_in_constructor_0}}
{{build_in_constructor_1}}
{{build_in_constructor_2}}
{{build_in_constructor_3}}

~~~demo
> var fake = Object.create(Date.prototype)
< undefined
> fake.getFullYear()
! Uncaught TypeError: this is not a Date object.
> fake.toISOString()
! Uncaught TypeError: Method Date.prototype.toISOString called on incompatible receiver [object Object]
> fake.setFullYear(2026)
! Uncaught TypeError: Method Date.prototype.setFullYear called on incompatible receiver [object Object]
> fake.valueOf()
! Uncaught TypeError: this is not a Date object.
~~~

{{build_in_constructor_4}}

~~~demo
> var fakeError = Object.create(Error.prototype)
< undefined
> throw fakeError
! Uncaught Error {}
> fakeError.stack
< undefined
> throw new Error('Bug')
! Uncaught Error: Bug
~~~

{{errorNote}}

{{built_in_objects}}

___

☼☼☼ {{Object}} ☼☼☼

@@@@
<img src="/images/slogans/object-adam-en.svg" width=340 height=340/>
{{Object_1}}
@@@@

{{Object_2}}

{{Object_3}}

~~~js
var orphan = Object.create(null)
~~~

{{Object_4}}

{{Object_5}}

{{Object_6}}

~~~js
var user = {
  name: 'Piter'
}
user.hasOwnProperty('name')
~~~

{{Object_7}}

~~~js
var user = {
  name: 'Piter'
}
Object.hasOwn(user, 'name')
~~~

{{Object_static_1}}

~~~js
var orphan = Object.create(null)
orphan.name = 'Piter'
~~~

~~~demo
> Object.keys(orphan)
< ► ['name']
> Object.getOwnPropertyDescriptor(orphan, 'name')
< ► {value: 'Piter', writable: true, enumerable: true, configurable: true}
~~~

{{Object_8}}
{{Object_9}}

{{Object_10}}

~~~js
var user = Object.create(null)
user.name = 'Piter'
~~~

~~~demo
> user.hasOwnProperty('name')
! Uncaught TypeError: user.hasOwnProperty is not a function
> Object.hasOwn(user, 'name')
< true
~~~

{{Object_11}}

~~~js
var user = {
  name: 'Piter',
  hasOwnProperty: 'Nothing here...'
}
~~~

~~~demo
> user.hasOwnProperty('name')
! Uncaught TypeError: user.hasOwnProperty is not a function
> Object.hasOwn(user, 'name')
< true
~~~

{{Object_12}}

~~~demo
> const payload = JSON.parse('{"hasOwnProperty": null, "isAdmin": true}')
< undefined
> payload.hasOwnProperty('isAdmin')
! Uncaught TypeError: payload.hasOwnProperty is not a function
> Object.hasOwn(payload, 'isAdmin')
< true
~~~

___

### ![ico-20 icon] {{host_constructor}}

{{host_constructor_description}}

{{host_constructor_prototype}}

{{console_1}}

~~~console
▼ console
  ► assert: ƒ assert()
  ► clear: ƒ clear()
  ► context: ƒ context()
  ► count: ƒ count()
  ► countReset: ƒ countReset()
  ► createTask: ƒ createTask()
  ► debug: ƒ debug()
  ► dir: ƒ dir()
  ► dirxml: ƒ dirxml()
  ► error: ƒ error()
  ► group: ƒ group()
  ► groupCollapsed: ƒ groupCollapsed()
  ► groupEnd: ƒ groupEnd()
  ► info: ƒ info()
  ► log: ƒ log()
  ► memory: MemoryInfo {totalJSHeapSize: 10000000, usedJSHeapSize: 10000000, jsHeapSizeLimit: 3760000000}
  ► profile: ƒ profile()
  ► profileEnd: ƒ profileEnd()
  ► table: ƒ table()
  ► time: ƒ time()
  ► timeEnd: ƒ timeEnd()
  ► timeLog: ƒ timeLog()
  ► timeStamp: ƒ timeStamp()
  ► trace: ƒ trace()
  ► warn: ƒ warn()
    Symbol(Symbol.toStringTag): "console"
  ► [[Prototype]]: Object
~~~

{{console_2}}

~~~js
for (var prop in console) {
  console.log(typeof console[prop], console[prop])
}
~~~

~~~console
function ƒ debug() { [native code] }
function ƒ error() { [native code] }
function ƒ info() { [native code] }
function ƒ log() { [native code] }
function ƒ warn() { [native code] }
function ƒ dir() { [native code] }
function ƒ dirxml() { [native code] }
function ƒ table() { [native code] }
function ƒ group() { [native code] }
function ƒ groupCollapsed() { [native code] }
function ƒ groupEnd() { [native code] }
function ƒ clear() { [native code] }
function ƒ count() { [native code] }
function ƒ countReset() { [native code] }
function ƒ assert() { [native code] }
function ƒ profile() { [native code] }
function ƒ profileEnd() { [native code] }
function ƒ time() { [native code] }
function ƒ timeLog() { [native code] }
function ƒ timeEnd() { [native code] }
function ƒ timeStamp() { [native code] }
function ƒ context() { [native code] }
function ƒ createTask() { [native code] }
~~~

{{console_3}}

~~~js
console['info']('Hi!')
console['error']('Hi!')
~~~

{{console_4}}

◘◘![ico-25 cap] **12**◘◘

~~~js
var services = {
  auth: true,
  payments: true,
  search: false,
  mail: true,
  storage: false
}

for (var service in services) {
  console[services[service] ? 'info' : 'error'](service)
}
~~~

{{console_5}}

___

### ![ico-20 icon] {{object_and_function}}

{{object_and_function_1}}

~~~demo
> function sigma () {}
< undefined
> sigma instanceof Function
< true
> sigma instanceof Object
< true
~~~

{{object_and_function_2}}
{{object_and_function_3}}

◘◘![ico-25 cap] **_getPrototypeChain()_**◘◘

~~~js
function getPrototypeChain (obj) {
  var chain = []
  var proto = Object.getPrototypeOf(obj)
  while (proto !== null) {
    chain.push(Object.hasOwn(proto, 'constructor')
      ? proto.constructor.name + '.prototype'
      : '{ … }')
    proto = Object.getPrototypeOf(proto)
  }
  chain.push('null')
  return chain.join(' → ')
}
~~~

~~~demo
> getPrototypeChain(Object)
< 'Function.prototype → Object.prototype → null'
> getPrototypeChain(Function)
< 'Function.prototype → Object.prototype → null'
~~~

{{object_and_function_4}}
{{object_and_function_5}}

•••• none
{{object_and_function_6}}

{{object_and_function_7}}
{{object_and_function_8}}
{{object_and_function_9}}
{{object_and_function_10}}
••••

{{intrinsicsScheme}}

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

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
function Cup () {}
Cup.prototype.color = 'white'

var a = new Cup()
var b = new Cup()
a.color = 'red'
~~~

- {{test02Variant1}}
= {{test02Variant1Answer}}

+ {{test02Variant2}}
= {{test02Variant2Answer}}

- {{test02Variant3}}
= {{test02Variant3Answer}}

- {{test02Variant4}}
= {{test02Variant4Answer}}

? {{test03Question}}

- {{test03Variant1}}
= {{test03Variant1Answer}}

- {{test03Variant2}}
= {{test03Variant2Answer}}

+ {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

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
Object.getPrototypeOf(Object) === Function.prototype
~~~

- {{test05Variant1}}
= {{test05Variant1Answer}}

+ {{test05Variant2}}
= {{test05Variant2Answer}}

- {{test05Variant3}}
= {{test05Variant3Answer}}

- {{test05Variant4}}
= {{test05Variant4Answer}}

? {{test06Question}}

~~~js
var proto = Object.create(null)
var dev = Object.create(proto)

dev.__proto__
~~~

- {{test06Variant1}}
= {{test06Variant1Answer}}

+ {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

~~~js
function Strange () {
  this.name = 'lost'
  return { name: 'returned' }
}

new Strange()
~~~

- {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

- {{test07Variant3}}
= {{test07Variant3Answer}}

+ {{test07Variant4}}
= {{test07Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
function User (name) {
  this.name = name
  this.say = function () {
    return 'Hi, I am ' + this.name
  }
}

var ann = new User('Ann')
var bob = new User('Bob')
???
? 2 | {{quest01Check1}}
ann.say() === 'Hi, I am Ann' && bob.say() === 'Hi, I am Bob'

? 4 | {{quest01Check2}}
ann.say === bob.say

? 4 | {{quest01Check3}}
Object.hasOwn(User.prototype, 'say') && !Object.hasOwn(ann, 'say')
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function Basket () {}

Basket.prototype.items = []

Basket.prototype.add = function (item) {
  this.items.push(item)
}

var mine = new Basket()
var yours = new Basket()

mine.add('apple')
console.log(yours.items)
???
? 3 | {{quest02Check1}}
yours.items.length === 0

? 3 | {{quest02Check2}}
mine.items.length === 1 && mine.items[0] === 'apple'

? 2 | {{quest02Check3}}
Object.hasOwn(mine, 'items') && Object.hasOwn(yours, 'items')

? 2 | {{quest02Check4}}
Object.hasOwn(Basket.prototype, 'add') && !Object.hasOwn(mine, 'add')
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function Point (x, y) {
  this.x = x
  this.y = y
}

var p = Point(1, 2)
console.log(p)
???
? 3 | {{quest03Check1}}
const a = Point(1, 2)
a instanceof Point && a.x === 1 && a.y === 2

? 3 | {{quest03Check2}}
const b = new Point(3, 4)
b instanceof Point && b.x === 3 && b.y === 4

? 2 | {{quest03Check3}}
Point(7, 8)
window.x !== 7 && window.y !== 8
♠♠♠♠

♠♠♠♠ {{quest04Task}}
var services = { auth: true, search: false, mail: true }

var journal = [
  { service: 'auth', history: [] },
  { service: 'search', history: [] },
  { service: 'mail', history: [] }
]

var today = new Date().toLocaleDateString()

for (var record in journal) {
  record.history.push({ date: today, online: services[record.service] })
}

console.log(journal)
???
? 3 | {{quest04Check1}}
journal.every((r) => r.history.length === 1)

? 3 | {{quest04Check2}}
journal.every((r) => r.history[0].online === services[r.service])

? 2 | {{quest04Check3}}
journal.every((r) => r.history[0].date === today)
♠♠♠♠

___

[![ico-20 link] ^^Global_Objects^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
[![ico-20 link] ^^Object-Oriented JavaScript^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Introduction_to_Object-Oriented_JavaScript)
