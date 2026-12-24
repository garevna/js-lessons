# ![ico-30 study] {{title}}

•••• none
{{pre_1}}

{{pre_2}}

••••

☼☼☼ {{slogan_1}} ☼☼☼

•••• none

{{pre_3}}

{{pre_4}}
••••

☼☼☼ {{slogan_2}} ☼☼☼

{{pre_5}}
{{pre_6}}
___

## ![ico-25 icon] {{func_obj}}

{{intro}}

~~~js
console.log(function sample () {})
~~~

~~~console
ƒ sample () {}
~~~

~~~js
console.dir(function sample () {})
~~~

~~~console
▼ ƒ sample()
    arguments: null
    caller: null
    length: 0
    name: "sample"
  ▼ prototype:
      ► constructor: ƒ sample()
      ► [[Prototype]]: Object
  ► [[Prototype]]: ƒ ()
~~~

### ![ico-20 icon] {{props}}

{{obj}}

{{obj_1}}
{{obj_2}}

◘◘![ico-25 cap] **1**◘◘

~~~js
function calc (num1, num2, num3) {
  return (num1 + num2) / num3
}
~~~

~~~demo
> calc.name
< 'calc'
> calc.length
< 3
> typeof calc
< 'function'
~~~

{{typeof}}

___

### ![ico-20 icon] {{own_title}}

{{own_1}}

◘◘![ico-25 cap] **2**◘◘

~~~js
function calc (num) {
  if (!calc.history) calc.history = []
  if (!calc.sum) calc.sum = 0
  if (typeof num === 'number') {
    calc.history.push(num)
    calc.sum += num
  }
  return calc.sum
}
~~~

~~~demo
> calc(5)
< 5
> calc(2)
< 7
> calc(8)
< 15
> calc(4)
< 19
~~~

~~~js
console.dir(calc)
~~~

~~~console
ƒ calc(num)
  ► history: (4) [5, 2, 8, 4]
    sum: 19
    length: 1
    name: "calc"
  ► prototype: {}
    arguments: null
    caller: null
  ► [[Prototype]]: ƒ ()
~~~

{{own_2}}

{{own_3}}

◘◘![ico-25 cap] **3**◘◘

~~~js
function logging (message) {
  if (!logging.log) logging.log = {}
  var timestamp = Date.now()
  logging.log[timestamp] = message
  return logging.log
}
~~~

{{own_4}}

~~~demo
> logging('Server error')
< ► {1797933410698: 'Server error'}
> logging('Data not saved')
< ► {1797933410698: 'Server error', 1797933429379: 'Data not saved'}
> logging('Failed to load data')
< ► {1797933410698: 'Server error', 1797933429379: 'Data not saved', 1797933454978: 'Failed to load data'}
~~~

___

### ![ico-20 icon] prototype

@@@@

{{dir_4}}

![](slogans/function-balls.svg)

@@@@

{{dir_4a}}

~~~demo
> logging.prototype
< ► {constructor: ƒ}
> logging.prototype.constructor === logging
< true
~~~

{{dir_4b}}

{{dir_4c}}

@@@@

![](slogans/reference-is-a-lockpick.svg)
{{dir_5}}

@@@@

___

### ![ico-20 icon] {{first_class_object}}

••••
{{first_class_object_1}}
{{first_class_object_2}}
{{first_class_object_3}}
{{first_class_object_4}}
••••

{{first_class_object_5}}
{{first_class_object_6}}
{{first_class_object_7}}

{{first_class_object_8}}

◘◘![ico-25 cap] **4**◘◘

~~~js
var funcs = [
  function (title, message) {
    console.log(`${title}: ${message}`)
  },
  function (dozens) {
    if (typeof dozens !== 'number') return 0
    return Math.round(Math.random() * dozens)
  },
  function (num) {
    if (typeof num !== 'number') return 0
    var result = 1
    for (var n = 1; n <= num; n++) {
      result *= n
    }
    return result
  }
]
~~~

~~~demo
> funcs[0].name
< ''
> funcs[0].length
< 2
> funcs[2](5)
< 120
> funcs[2](7)
< 5040
> funcs[0]('Error', 'Access denied.')
< Error: Access denied.
~~~

~~~js
console.log(funcs)
~~~

~~~console
▼ (3) [ƒ, ƒ, ƒ]
  ► 0: ƒ (title, message)
  ► 1: ƒ (dozens)
  ► 2: ƒ (num)
    length: 3
  ► [[Prototype]]: Array(0)
~~~

~~~demo
> funcs.pop()(5)
< 120
~~~

~~~js
var factorial = funcs[2]
~~~

~~~demo
> factorial(5)
< 120
~~~

___

{{first_class_object_9}}

◘◘![ico-25 cap] **5**◘◘

~~~js
var funcs = [
  function showMessage (title, message) {
    console.log(`${title}: ${message}`)
  },
  function getRandom (dozens) {
    if (typeof dozens !== 'number') return 0
    return Math.round(Math.random() * dozens)
  },
  function factorial (num) {
    if (typeof num !== 'number') return 0
    var result = 1
    for (var n = 1; n <= num; n++) {
      result *= n
    }
    return result
  }
]

function select (name) {
  for (var func of funcs) {
    if (func.name === name) return func
  }
  return function () {}
}
~~~

~~~demo
> select('sum')
< ƒ () {}
> select('factorial')(5)
< 120
> select('showMessage')('System', 'Success!')
< System: Success!
~~~

___

{{first_class_object_10}}

◘◘![ico-25 cap] **6**◘◘

~~~js
function execute (func, arg1, arg2, arg3) {
  if (typeof func !== 'function') return null
  if (!func.calls) func.calls = 0
  func.calls++
  return func(arg1, arg2, arg3)
}
~~~

~~~demo
> execute(funcs[2], 5)
< 120
> execute(funcs[2], 4)
< 24
> funcs[2].calls
< 2
~~~

___

## ![ico-25 icon] {{g_args}}

{{args_1}}

{{args_1a}}

{{args_1b}}

◘◘![ico-25 cap] **7**◘◘

~~~js
function betta (arg) {
  console.log(arg)
}
~~~

~~~demo
> betta(5, 4, 9, 7)
< 5
< undefined
~~~

{{args_1c}}

{{args_1d}}

{{args_1e}}

◘◘![ico-25 cap] **8**◘◘

~~~js
function sum () {
  var total = 0
  for (var i = 0; i < arguments.length; i++) {
    total += arguments[i]
  }
  return total
}
~~~

~~~demo
> sum(1, 2, 3, 4)
< 10
> sum()
< 0
~~~

{{args_2}}

◘◘![ico-25 cap] **9**◘◘

~~~js
function pair (a, b) {
  return arguments.length
}
~~~

~~~demo
> pair.length
< 2
> pair(1, 2, 3)
< 3
> pair(1)
< 1
~~~

{{args_3}}

◘◘![ico-25 cap] **10**◘◘

~~~js
function last () {
  return arguments.pop()
}
~~~

~~~demo
> last(1, 2, 3)
! TypeError: arguments.pop is not a function
~~~

{{args_4}}

◘◘![ico-25 cap] **11**◘◘

~~~js
function last () {
  return Array.from(arguments).pop()
}
~~~

~~~demo
> last(1, 2, 3)
< 3
~~~

{{args_5}}

___

## ![ico-25 icon] {{g_call}}

{{call_1}}

{{call_2}}

{{call_ref}}

{{call_3}}

![](illustrations/ambulance.svg)

{{call_4}}

◘◘![ico-25 cap] **12**◘◘

~~~js
var flat = {
  address: 'Khreshchatyk, 1',
  floor: 5,
  emergency: function () {
    return 'Going to ' + this.address + ', floor ' + this.floor
  }
}
~~~

~~~demo
> flat.emergency()
< 'Going to Khreshchatyk, 1, floor 5'
~~~

{{call_5}}

{{call_6}}

{{call_7}}

◘◘![ico-25 cap] **13**◘◘

~~~js
function whoIsThis () {
  return this
}
~~~

~~~demo
> whoIsThis() === window
< true
> var cat = { name: 'Tom', whoIsThis: whoIsThis }
< undefined
> cat.whoIsThis() === cat
< true
> function dog () {}
< undefined
> dog.whoIsThis = whoIsThis; dog.whoIsThis() === dog
< true
~~~

{{call_8}}

◘◘![ico-25 cap] **14**◘◘

~~~js
var human = {
  name: 'Ivan',
  say: function () {
    function inner () {
      return this
    }
    return inner()
  }
}
~~~

~~~demo
> human.say() === window
< true
~~~

{{call_9}}

___

## ![ico-25 icon] {{g_scope}}

{{scope_1}}

{{scope_2}}

![](illustrations/alex-rooms.svg)

{{scope_3}}

◘◘![ico-25 cap] **15**◘◘

~~~js
function roomA () {
  var alex = 'boy'
  return alex
}
function roomB () {
  var alex = 'girl'
  return alex
}
function getAlex (room) {
  if (room === 'A') return roomA()
  if (room === 'B') return roomB()
}
~~~

~~~demo
> getAlex('A')
< 'boy'
> getAlex('B')
< 'girl'
> alex
! ReferenceError: alex is not defined
~~~

{{scope_4}}

{{scope_5}}

{{{scope-rooms.js}}}

___

### ![ico-20 icon] {{scope_chain}}

{{scope_8}}

••••
{{scope_7}}
••••

![](illustrations/scope-nested.svg)

{{scope_9}}

◘◘![ico-25 cap] **16**◘◘

~~~js
var apple = 'apple'

function blueRoom (arg) {
  var pear = 'pear'
  return arg === 'fruits' ? [apple, pear] : yellowRoom

  function yellowRoom (arg) {
    var orange = 'orange'
    return arg === 'fruits' ? [apple, pear, orange] : pinkRoom

    function pinkRoom () {
      var grapes = 'grapes'
      return [apple, pear, orange, grapes]
    }
  }
}
~~~

~~~demo
> blueRoom('fruits')
< (2) ['apple', 'pear']
> var yellow = blueRoom()
< undefined
> yellow('fruits')
< (3) ['apple', 'pear', 'orange']
> var pink = yellow()
< undefined
> pink()
< (4) ['apple', 'pear', 'orange', 'grapes']
> grapes
! ReferenceError: grapes is not defined
~~~

{{scope_10}}

{{scope_12}}

{{assign_1}}

◘◘![ico-25 cap] **17**◘◘

~~~js
var sample = 1
function changeSample () {
  sample = 10
}
~~~

~~~demo
> changeSample()
< undefined
> sample
< 10
~~~

{{assign_2}}

{{assign_3}}

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/js/js_scope.asp)

___

### ![ico-20 icon] {{encapsulation}}

•••• none
{{encapsulation_1}}
••••

☼☼☼ {{slogan_1}} ☼☼☼

{{encapsulation_2}}

◘◘![ico-25 cap] **18**◘◘

~~~js
function card (pincode) {
  var pin = '5555'
  var sum = 10000
  return pincode === pin ? sum : 'Invalid pin'
}
~~~

~~~demo
> card('4444')
< 'Invalid pin'
> card('5555')
< 10000
~~~

^^{{encapsulation_3}}^^

___

{{encapsulation_4}}

◘◘![ico-25 cap] **19**◘◘

~~~js
function askAlex () {
  return alex
}
function roomA () {
  var alex = 'boy'
  return askAlex()
}
~~~

~~~demo
> roomA()
! ReferenceError: alex is not defined
~~~

{{encapsulation_5}}

~~~js
function roomA () {
  var alex = 'boy'
  return askAlex()

  function askAlex () {
    return alex
  }
}
~~~

~~~demo
> roomA()
< 'boy'
~~~

{{lex_4}}

{{lex_3}}

___

### ![ico-20 icon] {{le_title}}

{{le_description}}

{{le_parts_pic}}

{{le_2}}

^^^[Environment Record]
• {{le_rec_1}}
• {{le_rec_2}}
• {{le_rec_3}}
• {{le_rec_4}}
• {{le_rec_5}}
^^^

{{le_3}}

^^^[[[OuterEnv]]]

{{le_4}}

{{le_5}}

^^^

{{le_6}}

{{le_chain_pic}}

{{le_7}}

{{le_d_0}}

| {{le_d_1_k}} | {{le_d_1_v}} |
| {{le_d_2_k}} | {{le_d_2_v}} |
| {{le_d_3_k}} | {{le_d_3_v}} |
| {{le_d_4_k}} | {{le_d_4_v}} |

{{le_scope_pic}}

{{le_shadow_1}}

◘◘![ico-25 cap] **20**◘◘

~~~js
var apple = 'red apple'

function blueRoom () {
  var pear = 'pear'
  return yellowRoom

  function yellowRoom () {
    var orange = 'orange'
    var apple = 'green apple'
    return pinkRoom

    function pinkRoom () {
      var grapes = 'grapes'
      return [apple, pear, orange, grapes]
    }
  }
}
~~~

~~~demo
> var yellow = blueRoom()
< undefined
> var pink = yellow()
< undefined
> pink()
< (4) ['green apple', 'pear', 'orange', 'grapes']
> apple
< 'red apple'
~~~

{{le_shadow_pic}}

{{le_shadow_2}}

{{le_8}}

___

### ![ico-20 icon] {{closure_title}}

•••• warn
{{closure_1}}
••••

{{closure_2}}
{{closure_3}}
{{closure_4}}
{{closure_5}}
{{closure_6}}

{{closure_pic}}

^^^[Closure]
{{closure_7}}
^^^

{{closure_8}}

◘◘![ico-25 cap] **21**◘◘

~~~js
function initCard () {
  var pin = '0000'
  var sum = 0

  function setPin () {
    pin = prompt('Set pincode for card:')
  }

  function showSum () {
    return testPin() ? sum : 0
  }

  function addMoney (cash) {
    sum += cash > 0 ? cash : 0
  }

  function testPin () {
    var test = prompt('Enter pincode:') === pin
    if (!test) console.error('Invalid pin')

    return test
  }

  function getMoney (cash) {
    if (!testPin()) return 0
    if (cash > sum || cash < 0) {
      console.error('Invalid sum')
      return 0
    }
    sum -= cash
    return cash
  }

  return {
    setPin: setPin,
    showSum: showSum,
    addMoney: addMoney,
    getMoney: getMoney
  }
}
~~~

~~~demo
> var card = initCard()
< undefined
> card.setPin()
< undefined
> card.showSum()
< 0
> card.addMoney(10000)
< undefined
> card.showSum()
< 10000
> card.getMoney(2000)
< 2000
> card.showSum()
< 8000
~~~

{{closure_9}}

{{closure_10}}

~~~console
▼ {setPin: ƒ, showSum: ƒ, addMoney: ƒ, getMoney: ƒ}
  ► addMoney: ƒ addMoney(cash)
  ► getMoney: ƒ getMoney(cash)
  ► setPin: ƒ setPin()
  ► showSum: ƒ showSum()
  ► [[Prototype]]: Object
~~~

{{closure_11}}

{{closure_12}}

___

## ![ico-25 icon] {{g_exec}}

{{exec_1}}

{{exec_2}}

{{exec_pic}}

{{exec_3}}

{{exec_4}}
{{exec_locker}}
{{exec_6}}
{{exec_5}}
{{exec_this}}

{{exec_ready}}

{{exec_borrow}}

{{exec_back}}

{{exec_heap}}

{{exec_log}}

{{exec_7}}

{{exec_8}}

| **1** | {{exec_9}} |
| **2** | {{exec_10}} |

___

### ![ico-20 icon] hoisting

{{hoist_1}}

◘◘![ico-25 cap] **22**◘◘

~~~js
function snack () {
  console.log('Before assignment: ', fruit)
  var fruit = 'apple'
  console.log('After assignment: ', fruit)
}
~~~

~~~demo
> snack()
< Before assignment:  undefined
< After assignment:  apple
< undefined
~~~

{{hoist_2}}

•••• none

1. {{snack_step_1}}
2. {{snack_step_2}}
3. {{snack_step_3}}
4. {{snack_step_4}}
••••

{{hoist_3}}

{{hoist_4}}

◘◘![ico-25 cap] **23**◘◘

~~~js
function delegate () {
  console.log('x:', x)
  y = x + 5
  console.log('y:', y)
  x = 5
  y = 10
  return x * 4 + y / 2

  var x = 1, y = 1
}
~~~

~~~demo
> delegate()
< x: undefined
< y: NaN
< 25
~~~

![](illustrations/hoisting-delegate.svg)

•••• none
{{hoist_5}}
••••

~~~demo
> hello(); function hello () { return 'Hello!' }
< 'Hello!'
> bye(); var bye = function () { return 'Bye!' }
! TypeError: bye is not a function
~~~

{{hoist_6}}

___

## ![ico-25 icon] {{g_stack}}

{{stack_1}}

{{stack_2}}

{{stack_3}}

![](illustrations/call-stack.svg)

{{stack_4}}

{{stack_5}}

{{{call-stack.js}}}

{{stack_6}}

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
| {{gl_14_k}} | {{gl_14_v}} | {{gl_14_s}} |
| {{gl_15_k}} | {{gl_15_v}} | {{gl_15_s}} |
| {{gl_16_k}} | {{gl_16_v}} | {{gl_16_s}} |

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
function pair (a, b) {
  return arguments.length
}

console.log(pair.length, pair(1, 2, 3))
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
var cat = {
  nick: 'Tom',
  hi: function () {
    return this.nick
  }
}
var hi = cat.hi

console.log(cat.hi(), hi())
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

~~~js
console.log(x)
var x = 5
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
sayHi()

var sayHi = function () {
  console.log('Hi')
}
~~~

- {{test04Variant1}}
= {{test04Variant1Answer}}

+ {{test04Variant2}}
= {{test04Variant2Answer}}

- {{test04Variant3}}
= {{test04Variant3Answer}}

- {{test04Variant4}}
= {{test04Variant4Answer}}

? {{test05Question}}

~~~js
var size = 5

function resize () {
  size = 10
  return
  function size () {}
}

resize()
console.log(size)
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
var color = 'red'

function paint () {
  return color
}

function room () {
  var color = 'blue'
  return paint()
}

console.log(room())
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

- {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

+ {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}

? {{test08Question}}

- {{test08Variant1}}
= {{test08Variant1Answer}}

+ {{test08Variant2}}
= {{test08Variant2Answer}}

- {{test08Variant3}}
= {{test08Variant3Answer}}

- {{test08Variant4}}
= {{test08Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
function order (dish) {
  var count = 0
  count++
  return 'Order #' + count + ': ' + dish
}

order('soup')
order('salad')
console.log(order('pizza'))
???
? 3 | {{quest01Check1}}
parseInt(order('tea').split('#')[1]) + 1 === parseInt(order('cake').split('#')[1])

? 3 | {{quest01Check2}}
typeof order.count === 'number' && order('pie') === 'Order #' + order.count + ': pie'

? 2 | {{quest01Check3}}
/^Order #\d+: juice$/.test(order('juice'))
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function maxOf (a, b) {
  return a > b ? a : b
}

console.log(maxOf(3, 9, 4, 12))
???
? 3 | {{quest02Check1}}
maxOf(3, 9, 4, 12, 7) === 12

? 2 | {{quest02Check2}}
maxOf(-5) === -5

? 2 | {{quest02Check3}}
maxOf(-8, -3, -10) === -3

? 1 | {{quest02Check4}}
maxOf() === undefined
♠♠♠♠

♠♠♠♠ {{quest03Task}}
var user = {
  name: 'Ann',
  greet: function () {
    return 'Hi, ' + name + '!'
  }
}

console.log(user.greet())
???
? 4 | {{quest03Check1}}
user.greet() === 'Hi, Ann!'

? 4 | {{quest03Check2}}
({ name: 'Bob', greet: user.greet }).greet() === 'Hi, Bob!'
♠♠♠♠
