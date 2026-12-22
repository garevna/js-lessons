# ![ico-30 study] {{title}}

•••• none
{{pre_1}}

{{intro_1}}
{{intro_3}}
••••

{{intro_2}}

___

## ![ico-25 icon] {{g_obj}}

### ![ico-20 icon] name • length

{{obj_1}}

◘◘![ico-25 cap] **1**◘◘

~~~js
function greet (name, greeting) {
  return greeting + ', ' + name + '!'
}
~~~

~~~demo
> greet.name
< 'greet'
> greet.length
< 2
> typeof greet
< 'function'
~~~

{{obj_2}}

___

### ![ico-20 icon] {{own_title}}

{{obj_3}}

◘◘![ico-25 cap] **2**◘◘

~~~js
function greet (name) {
  if (!greet.calls) greet.calls = 0
  greet.calls++
  return 'Hi, ' + name + '!'
}
~~~

~~~demo
> greet('Ann')
< 'Hi, Ann!'
> greet('Bob')
< 'Hi, Bob!'
> greet.calls
< 2
~~~

{{obj_4}}

{{obj_5}}

◘◘![ico-25 cap] **3**◘◘

~~~js
function factorial (num) {
  var result = 1
  for (var n = 2; n <= num; n++) result *= n
  if (!factorial.history) factorial.history = []
  factorial.history.push(num + '! = ' + result)
  return result
}
~~~

~~~demo
> factorial(5)
< 120
> factorial(10)
< 3628800
> factorial.history
< (2) ['5! = 120', '10! = 3628800']
~~~

{{obj_6}}

{{dir_1}}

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
    [[FunctionLocation]]: VM476:1
  ▼ [[Scopes]]: Scopes[1]
      ► 0: Global {type: "global", name: "", object: Window}
~~~

{{dir_2}}
{{dir_3}}

@@@@

{{dir_4}}

![](slogans/function-balls.svg)

@@@@

@@@@

![](slogans/reference-is-a-lockpick.svg)
{{dir_5}} <br /><br />{{dir_6}}

@@@@

{{dir_7}}

___

## ![ico-25 icon] {{g_args}}

{{args_1}}

◘◘![ico-25 cap] **4**◘◘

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

◘◘![ico-25 cap] **5**◘◘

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

◘◘![ico-25 cap] **6**◘◘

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

◘◘![ico-25 cap] **7**◘◘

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

## ![ico-25 icon] {{g_scope}}

{{scope_1}}

{{scope_2}}

{{scope_see}}

![](illustrations/alex-rooms.svg)

{{scope_3}}

◘◘![ico-25 cap] **8**◘◘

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

{{scope_call}}
{{scope_5}}
{{scope_7}}

{{scope_8}}

{{{scope-rooms.js}}}

••••
{{scope_9}}
••••

{{scope_10}}

![](illustrations/scope-nested.svg)

{{scope_eyes}}

{{scope_ask}}

◘◘![ico-25 cap] **9**◘◘

~~~js
var apple = 'apple'

function blueRoom (arg) {
  var pear = 'pear'
  // {{scope_hoist}}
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

{{scope_11}}

{{scope_closure}}

{{closure_2}}

{{closure_3}}

{{closure_4}}

{{scope_12}}

___

### ![ico-20 icon] {{lex_title}}

{{lex_1}}

◘◘![ico-25 cap] **10**◘◘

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

{{lex_2}}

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

### ![ico-20 icon] {{assign_title}}

{{assign_1}}

◘◘![ico-25 cap] **11**◘◘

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

◘◘![ico-25 cap] **15**◘◘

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

◘◘![ico-25 cap] **16**◘◘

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

| {{sh_1_k}} | {{sh_1_v}} |
| {{sh_2_k}} | {{sh_2_v}} |
| {{sh_7_k}} | {{sh_7_v}} |
| {{sh_9_k}} | {{sh_9_v}} |
| {{sh_3_k}} | {{sh_3_v}} |
| {{sh_4_k}} | {{sh_4_v}} |
| {{sh_5_k}} | {{sh_5_v}} |
| {{sh_6_k}} | {{sh_6_v}} |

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
