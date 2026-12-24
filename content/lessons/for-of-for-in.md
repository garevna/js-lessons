# ![ico-30 study] {{iteration}}

•••• none
{{definition_1}}
{{definition_2}}
••••

{{example_1}}
{{example_2}}
{{example_3}}

{{p1}} {{p2}}
{{p3}}
{{p4}}
{{p5}}

![](illustrations/iteration.svg)

___

## ![ico-25 icon] {{iterable}}

{{p7}}

{{p9}}

•••• none
{{p10}}
{{p11}}
••••

{{p12}}

{{p12_more}}

___

## ![ico-25 icon] for...of

{{p13}}

{{p14}}

{{p15}}

◘◘ ![ico-25 cap] **1** ◘◘

~~~js
var begemot = {
  name: 'Begemot',
  animal: true,
  age: 3
}

for (var item of begemot) {
  console.log(item)
}
~~~

{{p16}}

~~~console
! Uncaught TypeError: begemot is not iterable
~~~

{{p17}}

{{p18}}

___

### ![ico-25 cap] Array

◘◘ ![ico-25 cap] **2** ◘◘

~~~js
var iteratedArray = [10, 20, 30]

for (var num of iteratedArray) {
  num /= 10
  console.log(num)
}
~~~

{{p19}}

~~~console
1
2
3
~~~

___

### ![ico-25 cap] String

◘◘ ![ico-25 cap] **3** ◘◘

~~~js
var iteratedString = 'ABCDEF'

for (var char of iteratedString) {
  console.log(char)
}
~~~

{{p20}}

~~~console
A
B
C
D
E
F
~~~

___

{{p21}}
^^{{p22}}^^
{{p22_2}}

◘◘ ![ico-25 cap] **4** ◘◘

~~~js
function testBrackets (string) {
  var brackets = {
    '[': ']',
    '{': '}',
    '(': ')'
  }

  var stack = []

  for (var symbol of string) {
    if (brackets[symbol]) {
      stack.push(symbol)
    } else {
      var last = stack.pop()
      if (brackets[last] !== symbol) return false
    }
  }

  return stack.length === 0
}
~~~

~~~demo
> testBrackets('[()]{}')
< true
> testBrackets('[({)}]{}')
< false
~~~

{{brackets_idea}}

{{brackets_steps}}

| {{bt_symbol}} | {{bt_action}} | {{bt_stack}} |
| ~'['~ | {{bt_1}} | ~['[']~ |
| ~'('~ | {{bt_2}} | ~['[', '(']~ |
| ~')'~ | {{bt_3}} | ~['[']~ |
| ~']'~ | {{bt_4}} | ~[]~ |

{{brackets_after}}

{{brackets_wrong}}

___

### ![ico-25 cap] arguments

◘◘ ![ico-25 cap] **5** ◘◘

~~~js
function showArguments () {
  for (var arg of arguments) {
    console.log(arg)
  }
}
~~~

~~~demo
> showArguments('begemot', false, 3)
< begemot
< false
< 3
~~~

{{p23}}

___

### ![ico-25 icon] {{interruption}}

{{break}}
{{break_1}}

◘◘ ![ico-25 cap] **6** ◘◘

~~~js
var numbers = [Math.random()]

for (var number of numbers) {
  var newNumber = Math.random()
  if (newNumber > .5) break
  numbers.push(newNumber)
}
~~~

{{break_2}}

___

{{continue}}

◘◘ ![ico-25 cap] **7** ◘◘

~~~js
var cities = [
  { name: '{{city_01}}', country: '{{country_01}}'},
  { name: '{{city_02}}', country: '{{country_02}}'},
  { name: '{{city_03}}', country: '{{country_03}}'},
  { name: '{{city_04}}', country: '{{country_04}}'},
  { name: '{{city_05}}', country: '{{country_05}}'},
  { name: '{{city_06}}', country: '{{country_06}}'},
  { name: '{{city_07}}', country: '{{country_07}}'},
  { name: '{{city_08}}', country: '{{country_08}}'}
]

for (var city of cities) {
  if (city.country !== '{{country_01}}') continue
  console.log(city.name)
}
~~~

{{p26}}

~~~console
{{city_01}}
{{city_02}}
{{city_03}}
{{city_04}}
~~~

___

{{p27}}

◘◘ ![ico-25 cap] **8** ◘◘

~~~js
var ukrainian = []

for (var city of cities) {
  if (city.country !== '{{country_01}}') continue
  ukrainian.push(city.name)
}
~~~

{{p28}}

~~~demo
> console.log(ukrainian)
< ► (4) ['{{city_01}}', '{{city_02}}', '{{city_03}}', '{{city_04}}']
~~~

{{p29}}

___

## ![ico-25 icon] for...in

{{p31}}

{{p32}}

{{inherited_note}}

{{p33}}

___

◘◘ ![ico-25 cap] **9** ◘◘

~~~js
var begemot = {
  name: 'Begemot',
  animal: true,
  age: 3
}

for (var propName in begemot) {
  console.log(propName)
}
~~~

{{p34}}

~~~console
name
animal
age
~~~

{{p35}}

~~~js
for (var propName in begemot) {
  console.log(begemot[propName])
}
~~~

{{p36}}

~~~console
Begemot
true
3
~~~

{{p37}}

~~~js
for (var propName in begemot) {
  console.log(propName, ':', begemot[propName])
}
~~~

{{p38}}

~~~console
name : Begemot
animal : true
age : 3
~~~

___

### ![ico-20 icon] {{p39}}

{{p40}}

{{p41}}

◘◘ ![ico-25 cap] **10** ◘◘

~~~js
var iterated = [7, 8, 9]

for (var index in iterated) {
  console.log(index, ':', iterated[index])
}
~~~

{{topic.t10}}

~~~console
0 : 7
1 : 8
2 : 9
~~~

~~~js
var iterated = [7, 8, 9]

for (var index in iterated) {
  console.log(typeof index, ':', typeof iterated[index])
}
~~~

~~~console
<span style="font-size: 20px; font-weight: bold; vertical-align: middle">❸</span> string : number
~~~

___

### ![ico-20 icon] {{p42}}

◘◘ ![ico-25 cap] **11** ◘◘

~~~js
var city = '{{letter_0}}{{letter_1}}{{letter_2}}{{letter_3}}'
for (var index in city) {
  console.log(index, ' : ', city[index])
}
~~~

{{topic.t10}}

~~~console
0  :  {{letter_0}}
1  :  {{letter_1}}
2  :  {{letter_2}}
3  :  {{letter_3}}
~~~

___

### ![ico-20 icon] {{key_order}}

•••• warn
{{key_order_1}}
••••

| {{key_order_21}} | {{key_order_22}} |
| {{key_order_31}} | {{key_order_32}} |

◘◘ ![ico-25 cap] **12** ◘◘

~~~js
var codes = {
  380: '{{country_01}}',
  44: '{{country_08}}',
  1: '{{country_05}}',
  45: '{{country_06}}',
  43: '{{country_07}}'
}

for (var code in codes) {
  console.log(code, codes[code])
}
~~~

~~~console
1 {{country_05}}
43 {{country_07}}
44 {{country_08}}
45 {{country_06}}
380 {{country_01}}
~~~

◘◘ ![ico-25 cap] **13** ◘◘

~~~js
var sample = {
  '-5': 'Negative',
  4.8: 'Decimal',
  1: 'One',
  '08': true,
  memo: false,
  history: true,
  4: 'Four'
}

for (var key in sample) {
  console.log(key, sample[key])
}
~~~

~~~console
1 One
4 Four
-5 Negative
4.8 Decimal
08 true
memo false
history true
~~~

___

### ![ico-25 cap] continue

{{p50}}

◘◘ ![ico-25 cap] **14** ◘◘

~~~js
var article = {
  title: 'Canvas',
  draft: true,
  text: 'How to save images from your canvas',
  likes: 0
}

for (var prop in article) {
  if (prop === 'draft') continue
  console.log(prop)
}
~~~

{{at_console}}

~~~console
title
text
likes
~~~

{{p52}}

___

### ![ico-25 cap] break

{{p53}}

◘◘ ![ico-25 cap] **15** ◘◘

~~~js
for (var prop in article) {
  if (prop === 'draft') break
  console.log(prop)
}
~~~

{{p54}}

{{p55}}

___

## ![ico-25 icon] {{sparse_array}}

{{sparse_array_1}}

◘◘ ![ico-25 cap] **16** ◘◘

~~~js
var arr = ['first']
arr[3] = 'last'

console.group('for...of')
for (var item of arr) {
  console.log(item)
}
console.groupEnd('for...of')

console.group('for...in')
for (var index in arr) {
  console.log(index)
}
console.groupEnd('for...in')
~~~

~~~console
▼ <b>for...of</b>
    first
  <span style="font-size: 20px; font-weight: bold; vertical-align: middle">❷</span> undefined
    last
▼ <b>for...in</b>
    0
    3
~~~

{{sparse_array_2}}

~~~demo
> console.log(arr)
< (4) ['first', empty × 2, 'last']
~~~

___

## ![ico-25 icon] for...of vs for...in

{{p56}}

◘◘ ![ico-25 cap] **17** ◘◘

~~~js
var cities = [
  '{{city_01}}',
  '{{city_02}}',
  '{{city_03}}',
  '{{city_04}}',
  '{{city_05}}',
  '{{city_06}}',
  '{{city_07}}',
  '{{city_08}}'
]
~~~

{{p57}}

{{p58}}

{{p59}}

{{p60}}

{{p61}}

{{p62}}

~~~js
cities.whereYouLive = '{{where_you_live}}'
~~~

{{p63}}

~~~js
console.log(cities)
~~~

{{p64}}

~~~console
▼ (8) [{{cities}}]
    0: "{{city_01}}"
    1: "{{city_02}}"
    2: "{{city_03}}"
    3: "{{city_04}}"
    4: "{{city_05}}"
    5: "{{city_06}}"
    6: "{{city_07}}"
    7: "{{city_08}}"
    whereYouLive: "{{where_you_live}}"
    length: 8
  ► [[Prototype]]: Array(0)
~~~

{{p65}}

{{p66}}

~~~js
for (var city of cities) {
  console.log(city)
}
~~~

{{topic.t10}}

~~~console
{{city_01}}
{{city_02}}
{{city_03}}
{{city_04}}
{{city_05}}
{{city_06}}
{{city_07}}
{{city_08}}
~~~

{{p67}}

~~~js
for (var key in cities) {
  console.log(cities[key])
}
~~~

{{topic.t10}}

~~~console
{{city_01}}
{{city_02}}
{{city_03}}
{{city_04}}
{{city_05}}
{{city_06}}
{{city_07}}
{{city_08}}
{{where_you_live}}
~~~

{{p68}}

{{p69}}

~~~demo
> cities['whereYouLive']
< '{{where_you_live}}'
~~~

___

## ![ico-25 icon] {{summary}}

| {{sum_head_0}} | **~for...of~** | **~for...in~** | **~for (;;)~** |
| {{sum_row_var}} | {{sum_of_var}} | {{sum_in_var}} | {{sum_for_var}} |
| {{sum_row_arr}} | ✓ | {{sum_in_arr}} | {{sum_for_arr}} |
| {{sum_row_str}} | ✓ | {{sum_in_str}} | ✓ |
| {{sum_row_obj}} | TypeError | ✓ | — |
| {{sum_row_extra}} | {{sum_no}} | {{sum_yes}} | {{sum_no}} |

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var prices = [10, 20, 30]

for (var price of prices) {
  price = price * 2
}

console.log(prices)
~~~

- {{test01Variant1}}
= {{test01Variant1Answer}}

+ {{test01Variant2}}
= {{test01Variant2Answer}}

- {{test01Variant3}}
= {{test01Variant3Answer}}

- {{test01Variant4}}
= {{test01Variant4Answer}}

? {{test02Question}}

~~~js
var letters = ['a', 'b', 'c']

for (var i in letters) {
  console.log(i + 1)
}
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
var user = { name: 'Ann', age: 20 }

for (var value of user) {
  console.log(value)
}
~~~

- {{test03Variant1}}
= {{test03Variant1Answer}}

- {{test03Variant2}}
= {{test03Variant2Answer}}

+ {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

~~~js
var marks = { b: 1, 10: 2, a: 3, 2: 4 }
var keys = ''

for (var key in marks) {
  keys += key + ' '
}

console.log(keys)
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
var total = 0

for (var n of [3, -1, 4, 0, 5]) {
  if (n < 0) continue
  if (n === 0) break
  total += n
}

console.log(total)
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
var nums = [1, 2]
nums.extra = 3

var a = 0, b = 0

for (var x of nums) a++
for (var k in nums) b++

console.log(a, b, nums.length)
~~~

- {{test07Variant1}}
= {{test07Variant1Answer}}

+ {{test07Variant2}}
= {{test07Variant2Answer}}

- {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
var cart = { apples: 3, pears: 5, plums: 2 }
var total = 0

for (var item of cart) {
  total += item
}

console.log(total)
???
? 4 | {{quest01Check1}}
OUTPUT[0] === '10'

? 2 | {{quest01Check2}}
/for\s*\(\s*(var|let|const)\s+\w+\s+in\s+cart\b/.test(SOURCE)

? 2 | {{quest01Check3}}
!/\b10\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest02Task}}
var temperatures = [3, 5, -2, 4, -7, 1]
var firstFrost

for (var t of temperatures) {
  if (t < 0) firstFrost = t
}

console.log(firstFrost)
???
? 4 | {{quest02Check1}}
OUTPUT[0] === '-2' && !/log\(\s*-\s*2\s*\)/.test(SOURCE)

? 3 | {{quest02Check2}}
/\bbreak\b/.test(SOURCE)

? 1 | {{quest02Check3}}
/for\s*\(\s*(var|let|const)\s+\w+\s+of\s+temperatures\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function isBalanced (text) {
  var depth = 0

  for (var symbol of text) {
    if (symbol === '(') depth++
    if (symbol === ')') depth--
  }

  return depth === 0
}

console.log(isBalanced('(()())'))
console.log(isBalanced('())('))
console.log(isBalanced('(()'))
???
? 2 | {{quest03Check1}}
isBalanced('(()())') === true && isBalanced('') === true && isBalanced('(a(b)c)') === true

? 4 | {{quest03Check2}}
isBalanced('())(') === false && isBalanced(')(') === false && isBalanced('())') === false

? 2 | {{quest03Check3}}
isBalanced('(()') === false && isBalanced('(') === false

? 1 | {{quest03Check4}}
/for\s*\(\s*(var|let|const)\s+\w+\s+of\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest04Task}}
var skills = { html: true, css: true, react: false, node: false, git: true }
var list = ''

for (var skill in skills) {
  list += skill + ' '
}

console.log(list)
???
? 4 | {{quest04Check1}}
OUTPUT[0] === 'html, css, git'

? 2 | {{quest04Check2}}
/\bin\s+skills\b/.test(SOURCE)

? 2 | {{quest04Check3}}
!/['"`]html, css, git['"`]/.test(SOURCE)
♠♠♠♠

___

[![ico-30 hw] Quiz](quiz/for-in-for-of)
