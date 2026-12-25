# ![ico-30 study] {{p1}}

•••• none
{{intro_1}}
••••

{{intro_2}}

{{intro_3}}

___

{{p2}}

{{p3}}

{{p4}}

{{p5}}
{{p6}}

{{p7}}

♦♦♦1♦♦♦

~~~js
var sample = {
  type: 'figure',
  class: 'circle',
  color: 'red'
}
~~~

~~~demo
> 'type' in sample
< true
> 'valueOf' in sample
< true
~~~

{{p8}}

{{own_1}}

~~~demo
> sample.hasOwnProperty('type')
< true
> sample.hasOwnProperty('valueOf')
< false
~~~

{{pic_1}}

{{in_pic}}

{{orphan_1}}

♦♦♦2♦♦♦

~~~js
var orphan = Object.create(null)
orphan.name = 'Piter'
~~~

~~~demo
> 'name' in orphan
< true
> 'valueOf' in orphan
< false
~~~

{{orphan_2}}

___

## ![ico-25 icon] {{und_title}}

{{und_1}}

♦♦♦3♦♦♦

~~~js
var guest = {
  name: 'Ivan',
  phone: undefined
}
~~~

~~~demo
> guest.phone
< undefined
> guest.email
< undefined
> 'phone' in guest
< true
> 'email' in guest
< false
~~~

{{und_2}}

{{und_3}}

~~~demo
> !('email' in guest)
< true
> !'email' in guest
< false
~~~

{{und_4}}

___

## ![ico-25 icon] {{common.arrays}}

{{arr_1}}

♦♦♦4♦♦♦

~~~js
var arr = [1, 2, 3]
~~~

~~~demo
> 'valueOf' in arr
< true
> 'valueOf' in [1, 2, 3]
< true
> 0 in [1, 2, 3]
< true
> 5 in [1, 2, 3]
< false
~~~

{{arr_2}}

~~~demo
> 3 in arr
< false
> 2 in arr
< true
> 'length' in arr
< true
~~~

{{arr_3}}

{{arr_4}}

♦♦♦5♦♦♦

~~~js
var holes = [1, , 3]
~~~

~~~demo
> holes.length
< 3
> holes[1]
< undefined
> 1 in holes
< false
~~~

{{arr_5}}

___

## ![ico-25 icon] {{p9}}

{{prim_1}}

{{p10}}

♦♦♦6♦♦♦

~~~js
var sample = new String('Welcome to the hell')
var number = new Number(5)
var bool = new Boolean('5')
~~~

~~~demo
> 'length' in sample
< true
> 'valueOf' in number
< true
> 'valueOf' in bool
< true
~~~

{{common.or_this}}

~~~js
var sample = Object('Welcome to the hell')
var number = Object(5)
var bool = Object(false)
~~~

~~~demo
> 'length' in sample
< true
> 'valueOf' in number
< true
> 'valueOf' in bool
< true
~~~

{{p11}}

~~~js
var sample = 'Welcome to the hell'
var number = 5
var bool = true
~~~

~~~demo
> 'length' in sample
! Uncaught TypeError: Cannot use 'in' operator to search for 'length' in Welcome to the hell
> 'valueOf' in number
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in 5
> 'valueOf' in bool
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in true
~~~

___

## ![ico-25 icon] null | undefined

{{p12}}

~~~js
var fromNull = Object(null)
var fromUndefined = Object(undefined)
~~~

~~~demo
> 'valueOf' in fromNull
< true
> 'valueOf' in fromUndefined
< true
~~~

{{p12_2}}

~~~demo
> 'valueOf' in null
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in null
~~~

___

## ![ico-25 icon] {{forin_title}}

{{forin_1}}

~~~js
var cat = { name: 'Tom' }
~~~

~~~demo
> for (var key in cat) console.log(key)
< name
> 'toString' in cat
< true
~~~

{{forin_2}}

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
console.log('toString' in {})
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
var colors = ['red', 'green', 'blue']
console.log('red' in colors)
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
var user = { age: undefined }
console.log('age' in user, user.age)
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
console.log('length' in 'hello')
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
var orphan = Object.create(null)
console.log('toString' in orphan)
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
var guest = { name: 'Ivan' }
console.log(!'email' in guest)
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
function getVolume (settings) {
  if (settings.volume) return settings.volume
  return 50
}

console.log(getVolume({ volume: 0 }))
???
? 4 | {{quest01Check1}}
getVolume({ volume: 0 }) === 0

? 2 | {{quest01Check2}}
getVolume({}) === 50

? 1 | {{quest01Check3}}
getVolume({ volume: 80 }) === 80

? 2 | {{quest01Check4}}
/\bin\s+settings\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest02Task}}
var shelf = ['milk', 'bread', 'cheese']

function hasItem (list, item) {
  return item in list
}

console.log(hasItem(shelf, 'bread'))
???
? 3 | {{quest02Check1}}
hasItem(shelf, 'bread') === true

? 2 | {{quest02Check2}}
hasItem(shelf, 'eggs') === false

? 3 | {{quest02Check3}}
hasItem(shelf, 1) === false && hasItem(shelf, 'length') === false
♠♠♠♠
