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
_dev_ → **_Developer_** → **_Employee_** → **_Object.prototype_**
••••

___

### ![ico-20 icon] Object.getPrototypeOf()

•••• warn
{{oloo_8}}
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

Добавим объекту **~user~** из предыдущего примера свойство **~_name_~**:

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

Свойство **~_name_~** объекта **~user~** является _собственным_ свойством, а свойство **~_role_~** - _унаследованным_, поскольку это свойство принадлежит объекту **~[[Prototype]]~**, однако мы получаем доступ к этому свойству так же, как и к свойству **~_name_~**.

•••• warn
{{p59}}
{{p60}}
{{p61}}
••••

{{p62}}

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

{{prototype_chain_9}}

{{prototype_chain_10}}

{{prototype_chain_11}}

{{prototype_chain_12}}

^^![ico-25 pin] Из метода объекта до его прототипа можно дотянуться и напрямую —
ключевым словом **~super~**, без всяких классов:^^

[%%%super в литералах объектов%%%](page/super-in-object-literals)

___

## ![ico-25 icon] {{constructHead}}

{{constructIntro}}

{{constructSlot}}

•••• none
{{constructTwo}}

{{constructCall}}
{{constructConstruct}}
••••

{{constructIsWhat}}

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

{{constructByHand}}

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

{{constructCompare}}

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

◘◘![ico-25 cap] **6**◘◘

~~~js
var ann = User('Ann')
~~~

~~~demo
> ann
< undefined
> window.name
< 'Ann'
~~~

___

{{constructWhoElse}}

{{constructBuiltin}}

◘◘![ico-25 cap] **7**◘◘

~~~js
var date = new Date(2020, 0, 1)

var fake = Object.create(Date.prototype)
~~~

~~~demo
> date.getFullYear()
< 2020
> fake.getFullYear()
! TypeError: this is not a Date object.
~~~

{{constructBuiltinNote}}

{{constructHost}}

{{constructBuiltinMethods}}

~~~demo
> new parseInt('5')
! TypeError: parseInt is not a constructor
~~~

{{constructLater}}

___

## ![ico-25 icon] {{p113}}

{{p114}}

{{p115}}

{{p116}}

{{p117}}

{{p118}}

~~~js
var obj = Object.create(null)
~~~

{{p119}}

{{common.or_this}}

~~~js
var obj = {}
obj.__proto__ = null
~~~

___

### ![ico-20 icon] {{p120}}

{{p121}}

{{p122}}

~~~~console
▼ Object()
    arguments: (...)
  ► assign: ƒ assign()
    caller: (...)
  ► create: ƒ create()
  ► defineProperties: ƒ defineProperties()
  ► defineProperty: ƒ defineProperty()
  ► entries: ƒ entries()
  ► freeze: ƒ freeze()
  ► fromEntries: ƒ fromEntries()
  ► getOwnPropertyDescriptor: ƒ getOwnPropertyDescriptor()
  ► getOwnPropertyDescriptors: ƒ getOwnPropertyDescriptors()
  ► getOwnPropertyNames: ƒ getOwnPropertyNames()
  ► getOwnPropertySymbols: ƒ getOwnPropertySymbols()
  ► getPrototypeOf: ƒ getPrototypeOf()
  ► is: ƒ is()
  ► isExtensible: ƒ isExtensible()
  ► isFrozen: ƒ isFrozen()
  ► isSealed: ƒ isSealed()
  ► keys: ƒ keys()
    length: 1
    name: "Object"
  ► preventExtensions: ƒ preventExtensions()
  ► prototype: {constructor: ƒ, __defineGetter__: ƒ, __defineSetter__: ƒ, hasOwnProperty: ƒ, __lookupGetter__: ƒ, …}
  ► seal: ƒ seal()
  ► setPrototypeOf: ƒ setPrototypeOf()
  ► values: ƒ values()
  ► [[Prototype]]: ƒ ()
~~~~

{{p123}}

___

{{p124}}

◘◘![ico-25 cap] **8**◘◘

~~~js
var sample = Object.create({ type: 'figure' })
sample.name = 'circle'
~~~

{{p125}}

~~~console
▼ { name: "circle" }
    name: "circle"
  ▼ [[Prototype]]:
        type: "figure"
      ► [[Prototype]]: Object
~~~

{{p126}}
{{p127}}
{{p128}}
{{p129}}

___

{{p130}}

◘◘![ico-25 cap] **9**◘◘

~~~js
var sample = {
  name: 'circle'
}
var sample = Object.setPrototypeOf(sample, { type: 'figure' })
~~~

{{p131}}

{{p132}}

~~~js
var test = Object.create(sample)
test.draw = function () {
  console.log(this.name)
}
~~~

{{p133}}

~~~console
▼ { draw: ƒ }
    draw: ƒ ()
  ▼ [[Prototype]]:
        name: "circle"
      ► [[Prototype]]:
            type: "figure"
          ► [[Prototype]]: Object
~~~

{{p134}}

{{p135}}

___

### ![ico-20 icon] Object.&#95;&#95;proto&#95;&#95;

{{p136}}

~~~~console
▼ [[Prototype]]: ƒ ()
    ► apply: ƒ ()
      arguments: (...)
    ► bind: ƒ ()
    ► call: ƒ ()
      caller: (...)
    ► constructor: ƒ ()
      length: 0
      name: ""
    ► toString: ƒ ()
    ► Symbol(Symbol.hasInstance): ƒ ()
    ► get arguments: ƒ ()
    ► set arguments: ƒ ()
    ► get caller: ƒ ()
    ► set caller: ƒ ()
    ► [[Prototype]]: Object
~~~~

{{p137}}

~~~~console
▼ prototype: ƒ ()
    ► apply: ƒ ()
      arguments: (...)
    ► bind: ƒ ()
    ► call: ƒ ()
      caller: (...)
    ► constructor: ƒ ()
      length: 0
      name: ""
    ► toString: ƒ ()
    ► Symbol(Symbol.hasInstance): ƒ ()
    ► get arguments: ƒ ()
    ► set arguments: ƒ ()
    ► get caller: ƒ ()
    ► set caller: ƒ ()
    ► [[Prototype]]: Object
~~~~

{{p138}}

~~~js
console.dir( Object.__proto__.constructor.name)
// Function
~~~

{{p139}}

{{p140}}

{{p141}}

{{p142}}
| ~Object.&#95;&#95;proto&#95;&#95;~ | ~Function.prototype~ |
| ~Function.prototype.&#95;&#95;proto&#95;&#95;~ | ~Object.prototype~ |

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
