# ![ico-30 study] {{title}}

{{intro_1}}

{{intro_pic}}

___

## ![ico-25 icon] {{g_stage}}

{{stage_1}}

{{stage_2}}

◘◘![ico-25 cap] **1**◘◘

~~~js
function greet (name) {
  return 'Hi, ' + name + '!'
}

function welcome (name) {
  var line = greet(name)
  return line + ' Come in.'
}
~~~

~~~demo
> welcome('Ann')
< 'Hi, Ann! Come in.'
~~~

{{stage_3}}

| **1** | {{stage_s1}} |
| **2** | {{stage_s2}} |
| **3** | {{stage_s3}} |
| **4** | {{stage_s4}} |

### ![ico-20 icon] {{g_overflow}}

{{over_1}}

◘◘![ico-25 cap] **2**◘◘

~~~js
function echo () {
  return echo()
}
~~~

~~~demo
> echo()
! RangeError: Maximum call stack size exceeded
~~~

{{over_2}}

___

## ![ico-25 icon] {{g_heap}}

{{heap_1}}

{{heap_2}}

{{heap_3}}

{{heap_4}}

___

## ![ico-25 icon] {{g_ref}}

{{ref_1}}

◘◘![ico-25 cap] **3**◘◘

~~~js
var price = 100
var copy = price
~~~

~~~demo
> copy = 200
< 200
> price
< 100
~~~

{{ref_2}}

◘◘![ico-25 cap] **4**◘◘

~~~js
var group = ['Ann', 'Bob']
var sameGroup = group
~~~

~~~demo
> sameGroup.push('Kate')
< 3
> group
< (3) ['Ann', 'Bob', 'Kate']
> group === sameGroup
< true
> [1, 2] === [1, 2]
< false
~~~

{{ref_3}}

{{ref_4}}

◘◘![ico-25 cap] **5**◘◘

~~~js
function addStudent (list) {
  list.push('Max')
}

function addOne (number) {
  number = number + 1
}

var group = ['Ann', 'Bob']
var count = 5
~~~

~~~demo
> addStudent(group)
< undefined
> group
< (3) ['Ann', 'Bob', 'Max']
> addOne(count)
< undefined
> count
< 5
~~~

{{ref_5}}

___

## ![ico-25 icon] {{g_gc}}

{{gc_1}}

◘◘![ico-25 cap] **6**◘◘

~~~js
var group = ['Ann', 'Bob']
~~~

~~~demo
> group = null
< null
~~~

{{gc_2}}

§§{{gc_rule}}§§

___

## ![ico-25 icon] {{sheet}}

| {{sh_1_k}} | {{sh_1_v}} |
| {{sh_2_k}} | {{sh_2_v}} |
| {{sh_3_k}} | {{sh_3_v}} |
| {{sh_4_k}} | {{sh_4_v}} |
| {{sh_5_k}} | {{sh_5_v}} |
| {{sh_6_k}} | {{sh_6_v}} |
| {{sh_7_k}} | {{sh_7_v}} |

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
var a = [1, 2]
var b = a
b.push(3)
console.log(a.length)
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
var x = 10
var y = x
y = 20
console.log(x)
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
console.log([] === [])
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

- {{test05Variant1}}
= {{test05Variant1Answer}}

+ {{test05Variant2}}
= {{test05Variant2Answer}}

- {{test05Variant3}}
= {{test05Variant3Answer}}

- {{test05Variant4}}
= {{test05Variant4Answer}}

♣♣♣♣

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
function withVip (guests) {
  var list = guests
  list.push('VIP')
  return list
}

var guests = ['Ann', 'Bob']
var party = withVip(guests)
console.log(guests)
???
? 3 | {{quest01Check1}}
(function () { var g = ['A']; withVip(g); return g.length === 1 })()

? 3 | {{quest01Check2}}
withVip(['A', 'B']).join() === 'A,B,VIP'

? 2 | {{quest01Check3}}
(function () { var g = ['A']; return withVip(g) !== g })()
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function sameOrder (a, b) {
  return a === b
}

console.log(sameOrder(['tea', 'cake'], ['tea', 'cake']))
???
? 3 | {{quest02Check1}}
sameOrder(['tea', 'cake'], ['tea', 'cake']) === true

? 3 | {{quest02Check2}}
sameOrder(['tea'], ['cake']) === false

? 2 | {{quest02Check3}}
sameOrder(['tea', 'cake'], ['cake', 'tea']) === false
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function addPoints (points) {
  points = points + 10
}

var score = 5
addPoints(score)
console.log(score)
???
? 4 | {{quest03Check1}}
addPoints(5) === 15 && addPoints(0) === 10

? 4 | {{quest03Check2}}
score === 15
♠♠♠♠
