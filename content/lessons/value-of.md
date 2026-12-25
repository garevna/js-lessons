# ![ico-30 study] valueOf

•••• none
{{intro_1}}
••••

{{intro_2}}

{{intro_3}}

~~~js
function alpha () {}
~~~

~~~demo
> alpha + 5
< 'function alpha () {}5'
~~~

{{intro_4}}

{{intro_4b}}

~~~js
var a = function () {}
var b = function () {}
~~~

~~~demo
> a == b
< false
> a == a
< true
~~~

{{intro_5}}

{{intro_6}}

{{intro_7}}

{{intro_8}}

{{intro_9}}

{{intro_10}}

{{intro_11}}

{{p3}}

~~~js
var obj = {
  num: 5,
  val: 10,
  x: 11,
  valueOf: function () {
    return this.num + this.val - this.x
  }
}
~~~

{{p4}}

~~~demo
> obj == 4
< true
~~~

{{p6}}

{{vo_pic}}

♦♦♦1♦♦♦

~~~js
var human = {
  name: 'Ivan',
  age: 25,
  valueOf: function () {
    return this.name + ': ' + this.age
  }
}
~~~

~~~demo
> human + '!'
< 'Ivan: 25!'
~~~

___

{{p10}}

{{p11}}


♦♦♦2♦♦♦


~~~js
Object.prototype.valueOf = function () {
  return 'It is an object, darn it, not a toy!'
}
~~~

{{p12}}

~~~demo
> Number + ''
< 'It is an object, darn it, not a toy!'
~~~

___

♦♦♦3♦♦♦

~~~js
var test = {
  num: 0,
  valueOf: function () {
    return this.num += 1
  }
}
~~~

~~~demo
> test == 1 && test == 2 && test == 3
< true
~~~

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
var box = {}
console.log(box + 1)
~~~

- {{test02Variant1}}
= {{test02Variant1Answer}}

- {{test02Variant2}}
= {{test02Variant2Answer}}

+ {{test02Variant3}}
= {{test02Variant3Answer}}

- {{test02Variant4}}
= {{test02Variant4Answer}}

? {{test03Question}}

~~~js
var price = {
  amount: 100,
  valueOf: function () {
    return this.amount
  }
}

console.log(price + 20)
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
function hello () {}
console.log(hello + '!')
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
var thing = {
  valueOf: function () {
    return {}
  }
}

console.log(thing + 1)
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

+ {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

- {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
var basket = {
  fruit: 'apple',
  count: 10
}

console.log(basket + 3)
???
? 3 | {{quest01Check1}}
basket + 3 === 13

? 2 | {{quest01Check2}}
basket > 5

? 3 | {{quest01Check3}}
(function () { var c = basket.count; basket.count = 2; var r = basket * 5 === 10; basket.count = c; return r })()
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function Score (points) {
  this.points = points

  this.valueOf = function () {
    console.log(this.points)
  }
}

var a = new Score(10)
var b = new Score(5)
console.log(a + b)
???
? 3 | {{quest02Check1}}
new Score(10) + new Score(5) === 15

? 2 | {{quest02Check2}}
new Score(7) > new Score(3)

? 2 | {{quest02Check3}}
new Score(4) * 2 === 8
♠♠♠♠

___

※※※tests ⟦f4⟧※※※
