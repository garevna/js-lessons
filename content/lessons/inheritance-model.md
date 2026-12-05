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

{{constructor_7}}:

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
^^{{setPrototypeOf_5}}^^

~~~demo
> dev.__proto__.constructor
! Uncaught TypeError: Cannot read properties of undefined (reading 'constructor')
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
< 'Piter'
> post2.getAuthor()
< 'Helen'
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

{{built_in_objects}}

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

◘◘![ico-25 cap] **3**◘◘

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

◘◘![ico-25 cap] **4**◘◘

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

◘◘![ico-25 cap] **5**◘◘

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
! TypeError: this is not a Date object.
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
> throw new Error('Bug')
! Uncaught Error: Bug
~~~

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

{{Object_static_2}}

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

___

### ![ico-20 icon] {{object_and_function}}

{{object_and_function_1}}

~~~demo
> function sigma () {}
< undefined
> sigma instanceof Function
< true
> Sigma instanceof Object
< true
~~~

{{object_and_function_2}}
{{object_and_function_3}}

◘◘![ico-25 cap] **_getPrototypeChain()_**◘◘

~~~js
function getPrototypeChain (obj) {
  var chain = []
  var proto = obj
  while (proto !== null) {
    proto = Object.getPrototypeOf(proto)
    chain.push(proto?.constructor.name || 'null')
  }
  return chain.join(' → ')
}
~~~

~~~demo
> getPrototypeChain(Object)
< 'Function → Object → null'
> getPrototypeChain(Function)
< 'Function → Object → null'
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

## ![ico-25 cap] {{common.example}}

{{p143}}

{{p144}}

~~~js
for (var prop in console) console.log(prop)
~~~

{{p145}}

~~~js
console['log']
console['dir']
console['info']
console['warn']
console['error']
~~~

{{p146}}

{{p147}}

{{p148}}

{{p149}}

~~~js
console['log']('Привет!')
~~~

{{p150}}

{{p151}}

~~~~js
var presence = {
  'Артюх Илья' : true,
  'Боднарь Михаил' : true,
  'Гончар Виктор' : true,
  'Дмитренко Пётр' : true,
  'Дорошенко Дмитрий' : true,
  'Калашников Григорий' : true,
  'Кержакова Марина' : true,
  'Москаленко Андрей' : true,
  'Ничипоренко Иван' : true,
  'Опрышкин Дмитрий' : true,
  'Подобреева Юлия' : true,
  'Саратова Ольга' : false,
  'Алескерова Евгения' : false
}
~~~~

{{p152}}

{{p153}}

{{p154}}

{{p155}}

~~~js
presence[student] ? 'info' : 'error'
~~~

{{p156}}

~~~js
for (var student in presence) {
  console[presence[student] ? 'info' : 'error'](student)
}
~~~

{{p157}}

~~~~js
var group = [
  {
    name: 'Артюх Илья',
    present: []
  },
  {
    name: 'Боднарь Михаил',
    present: []
  },
  {
    name: 'Гончар Виктор',
    present: []
  },
  {
    name: 'Дмитренко Пётр',
    present: []
  },
  {
    name: 'Дорошенко Дмитрий',
    present: []
  },
  {
    name: 'Калашников Григорий',
    present: []
  },
  {
    name: 'Кержакова Марина',
    present: []
  },
  {
    name: 'Москаленко Андрей',
    present: []
  },
  {
    name: 'Ничипоренко Иван',
    present: []
  },
  {
    name: 'Опрышкин Дмитрий',
    present: []
  },
  {
    name: 'Подобреева Юлия',
    present: []
  },
  {
    name: 'Саратова Ольга',
    present: []
  },
  {
    name: 'Алескерова Евгения',
    present: []
  }
]
~~~~

{{p158}}

~~~js
var lessonDate = new Date().toLocaleString().split(', ')[0]

for (var student of group) {
  student.present.push({
    data: lessonDate,
    name: presence[student.name]
  })
}
~~~

{{p159}}

___

※※※exercises ⟦f39⟧※※※

___

[![ico-20 link] ^^Global_Objects^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
[![ico-20 link] ^^Object-Oriented JavaScript^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Introduction_to_Object-Oriented_JavaScript)
