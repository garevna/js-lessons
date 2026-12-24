# ![ico-30 study] {{title}}

___

## ![ico-25 icon] {{nh_title}}

{{nh_1}}

{{nh_2}}

^^^[{{nh_native_list}}]
**{{common.objects}}**
     ~Math~
     ~JSON~
{{nh_ctors}}
     ~Object~
     ~Function~
     ~Array~
     ~String~
     ~Number~
     ~Boolean~
     ~Date~
     ~RegExp~
     ~Error~
     ~Map~
     ~Set~
     ~Promise~
     ~Proxy~
     ...
^^^

{{nh_3}}

^^^[{{nh_host_list}}]
**{{common.objects}}**
     ~window~
     ~document~
     ~history~
     ~location~
     ~console~
     ...
{{nh_ctors}}
     ~Event~
     ~HTMLElement~
     ~XMLHttpRequest~
     ~FormData~
     ...
^^^

{{nh_pic}}

~~~demo
> typeof Math
< 'object'
> typeof window
< 'object'
~~~

{{nh_4}}

{{nh_dir}}

~~~js
console.dir(Promise)
console.dir(XMLHttpRequest)
~~~

{{nh_ways}}

{{nh_way_1}}
{{nh_way_2}}

___

## ![ico-25 icon] {{lit_title}}

{{lit_1}}

◘◘![ico-25 cap] **1**◘◘

~~~js
var figure = {
  type: 'circle',
  radius: 100,
  color: 'red'
}
~~~

~~~demo
> figure.type
< 'circle'
> figure.color = 'blue'
< 'blue'
> figure.color
< 'blue'
~~~

{{lit_2}}

{{lit_public}}

___

### ![ico-20 icon] {{own_title}}

{{own_1}}

◘◘![ico-25 cap] **2**◘◘

~~~js
var figure2 = {
  type: 'circle',
  radius: 50,
  color: 'green'
}
~~~

~~~demo
> figure.radius
< 100
> figure2.radius
< 50
~~~

{{own_2}}

___

### ![ico-20 icon] {{inh_title}}

{{inh_1}}

~~~demo
> figure.toString()
< '[object Object]'
~~~

{{inh_2}}

~~~console
▼ {type: 'circle', radius: 100, color: 'blue'}
    color: "blue"
    radius: 100
    type: "circle"
  ► [[Prototype]]: Object
~~~

{{inh_3}}

~~~demo
> var empty = {}
< undefined
> empty.toString()
< '[object Object]'
~~~

{{inh_4}}

{{inh_5}}

~~~demo
> figure.hasOwnProperty('radius')
< true
> figure.hasOwnProperty('toString')
< false
> figure.hasOwnProperty('hasOwnProperty')
< false
~~~

{{inh_6}}

___

### ![ico-20 icon] {{enum_title}}

{{enum_1}}

~~~demo
> for (var key in figure) console.log(key)
< type
< radius
< color
~~~

{{enum_2}}

{{enum_3}}

{{traits_1}}

{{traits_pic}}

___

## ![ico-25 icon] {{common._constructor}}

{{ctor_1}}

{{ctor_name}}

◘◘![ico-25 cap] **3**◘◘

~~~js
function Figure (type, radius, color) {
  this.type = type
  this.radius = radius
  this.color = color
}

var circle = new Figure('circle', 100, 'red')
var dot = new Figure('circle', 2, 'black')
~~~

~~~demo
> circle.radius
< 100
> dot.radius
< 2
> dot.hasOwnProperty('color')
< true
~~~

{{ctor_2}}

§§{{ctor_rule}}§§

^^^[{{ctor_fn_title}}]

{{ctor_fn_1}}

◘◘![ico-25 cap] **4**◘◘

~~~js
var hello = new Function('name', "return 'Hello, ' + name")
~~~

~~~demo
> hello('baby')
< 'Hello, baby'
~~~

{{ctor_fn_2}}

^^^

___

## ![ico-25 icon] {{priv_title}}

{{priv_1}}

◘◘![ico-25 cap] **5**◘◘

~~~js
var Girl = function (name = 'Jane', age = 25) {
  this.name = name
  this.age = age

  function showName (name) {
    console.log(`My name is ${name}`)
  }

  this.changeName = function (newName) {
    this.name = newName
    showName(this.name)
  }
}

var lena = new Girl('Helen', 18)
~~~

~~~demo
> lena.name
< 'Helen'
> lena.showName
< undefined
> lena.changeName('Mary')
< My name is Mary
< undefined
> lena.name
< 'Mary'
~~~

{{priv_2}}

{{priv_3}}

{{priv_4}}

§§{{priv_rule}}§§

{{priv_this}}

___

{{bag_1}}

◘◘![ico-25 cap] **6**◘◘

~~~js
var Bag = function (keyword) {
  var money = 3000

  var documents = [
    'Passport',
    'Driver license',
    'University Diploma'
  ]

  var accessories = [
    'Keys',
    'Movie tickets',
    'Medicine'
  ]

  this.content = null

  function getMoney (sum) {
    money -= sum
  }

  this.payment = function (sum, password) {
    if (password !== keyword) return '⛔️'
    getMoney(sum)
    return `Paid: ${sum} uah. Left: ${money} uah`
  }

  this.rummage = function () {
    this.content = [documents, accessories, money]
    return this.content
  }
}

var myCase = new Bag("it's me, your mistress")
~~~

{{bag_2}}

~~~demo
> myCase.money
< undefined
> myCase.content
< null
> myCase.payment(2000, 'open, please')
< '⛔️'
> myCase.payment(2000, "it's me, your mistress")
< 'Paid: 2000 uah. Left: 1000 uah'
> myCase.rummage()
< (3) [Array(3), Array(3), 1000]
~~~

{{bag_3}}

{{bag_pic}}

{{bag_4}}

___

{{enc_1}}

{{enc_2}}

___

## ![ico-25 icon] {{sheet}}

| {{gl_1_k}} | {{gl_1_v}} | {{gl_1_s}} |
| {{gl_2_k}} | {{gl_2_v}} | {{gl_2_s}} |
| {{gl_3_k}} | {{gl_3_v}} | {{gl_3_s}} |
| {{gl_4_k}} | {{gl_4_v}} | {{gl_4_s}} |
| {{gl_5_k}} | {{gl_5_v}} | {{gl_5_s}} |
| {{gl_6_k}} | {{gl_6_v}} | {{gl_6_s}} |
| {{gl_7_k}} | {{gl_7_v}} | {{gl_7_s}} |
| {{gl_8_k}} | {{gl_8_v}} | {{gl_8_s}} |
| {{gl_9_k}} | {{gl_9_v}} | {{gl_9_s}} |
| {{gl_10_k}} | {{gl_10_v}} | {{gl_10_s}} |
| {{gl_11_k}} | {{gl_11_v}} | {{gl_11_s}} |
| {{gl_12_k}} | {{gl_12_v}} | {{gl_12_s}} |
| {{gl_13_k}} | {{gl_13_v}} | {{gl_13_s}} |

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

- {{test01Variant1}}
= {{test01Variant1Answer}}

- {{test01Variant2}}
= {{test01Variant2Answer}}

+ {{test01Variant3}}
= {{test01Variant3Answer}}

- {{test01Variant4}}
= {{test01Variant4Answer}}

? {{test02Question}}

~~~js
var a = { x: 1 }
var b = { x: 1 }
b.x = 2

console.log(a.x)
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
var cat = { name: 'Tom' }

console.log(typeof cat.toString, cat.hasOwnProperty('toString'))
~~~

- {{test03Variant1}}
= {{test03Variant1Answer}}

+ {{test03Variant2}}
= {{test03Variant2Answer}}

- {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

~~~js
var cat = { name: 'Tom', age: 3 }

for (var key in cat) console.log(key)
~~~

- {{test04Variant1}}
= {{test04Variant1Answer}}

- {{test04Variant2}}
= {{test04Variant2Answer}}

+ {{test04Variant3}}
= {{test04Variant3Answer}}

- {{test04Variant4}}
= {{test04Variant4Answer}}

? {{test05Question}}

~~~js
function Cup (color) {
  this.color = color
  var size = 'big'
}

var cup = new Cup('red')

console.log(cup.color, cup.size)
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
function Counter () {
  var count = 0
  this.next = function () {
    count = count + 1
    return count
  }
}

var counter = new Counter()
counter.next()

console.log(counter.next(), counter.count)
~~~

- {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

+ {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

- {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

+ {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
function PiggyBank () {
  this.coins = 0

  this.put = function (count) {
    this.coins = this.coins + count
  }

  this.total = function () {
    return this.coins
  }
}

var pig = new PiggyBank()
pig.put(5)
pig.coins = 1000
console.log(pig.total())
???
? 3 | {{quest01Check1}}
new PiggyBank().coins === undefined

? 3 | {{quest01Check2}}
(function () { var p = new PiggyBank(); p.put(2); p.put(3); return p.total() === 5 })()

? 2 | {{quest01Check3}}
(function () { var a = new PiggyBank(); var b = new PiggyBank(); a.put(4); return b.total() === 0 })()
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function Pet (name, sound) {
  this.name = name
  sound = sound

  this.speak = function () {
    return name + ': ' + this.sound
  }
}

var cat = new Pet('Tom', 'meow')
console.log(cat.speak())
???
? 3 | {{quest02Check1}}
new Pet('Tom', 'meow').speak() === 'Tom: meow'

? 2 | {{quest02Check2}}
new Pet('Rex', 'woof').sound === 'woof'

? 2 | {{quest02Check3}}
(function () { var p = new Pet('Tom', 'meow'); p.name = 'Kitty'; return p.speak() === 'Kitty: meow' })()
♠♠♠♠
