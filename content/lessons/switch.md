# ![ico-30 study] switch

{{p1}}

~~~js
switch ({{common.expression}})
~~~

![ico-25 cap]

~~~js
var words

switch (season) {
  case '{{winter}}':
    words = [{{winter_words}}]
    break
  case '{{spring}}':
    words = [{{spring_words}}]
    break
  case '{{summer}}':
    words = [{{summer_words}}]
    break
  case '{{autumn}}':
    words = [{{autumn_words}}]
    break
  default:
    break
}
~~~

______________

## ![ico-25 icon] {{howTitle}}

{{howIntro}}

•••• none
{{how1}}
{{how2}}
{{how3}}
{{how4}}
{{how5}}
••••

{{strict}}

~~~demo
> var x = '2'
< undefined
> switch (x) {
>   case 2:
>     console.log('number')
>     break
>   case '2':
>     console.log('string')
>     break
>   default:
>     console.log('default')
> }
< string
< undefined
~~~

______________

## ![ico-25 icon] {{groupTitle}}

{{group}}

~~~js
var season

switch (month) {
  case 12:
  case 1:
  case 2:
    season = '{{winter}}'
    break
  case 3:
  case 4:
  case 5:
    season = '{{spring}}'
    break
  case 6:
  case 7:
  case 8:
    season = '{{summer}}'
    break
  case 9:
  case 10:
  case 11:
    season = '{{autumn}}'
    break
  default:
    season = '???'
}
~~~

{{groupNote}}

______________

## ![ico-25 icon] {{breakTitle}}

{{break1}}

{{break2}}

~~~js
switch (drink) {
  case 'cappuccino':
    foam = true
    break
  case 'latte':
    milk = true
    break
  case 'espresso':
    coffee = true
    break
  default:
    sorry = true
}
~~~

{{break3}}

{{{switch-coffee-machine.js}}}

{{break4}}

______________

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var x = '5'

switch (x) {
  case 5:
    console.log('A')
    break
  case '5':
    console.log('B')
    break
  default:
    console.log('C')
}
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
switch (2) {
  case 1:
    console.log('A')
  case 2:
    console.log('B')
  case 3:
    console.log('C')
    break
  default:
    console.log('D')
}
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
switch ('tea') {
  default:
    console.log('A')
  case 'coffee':
    console.log('B')
    break
  case 'milk':
    console.log('C')
}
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
var mark = NaN

switch (mark) {
  case NaN:
    console.log('A')
    break
  default:
    console.log('B')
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
var age = 15

switch (true) {
  case age:
    console.log('A')
    break
  case age < 18:
    console.log('B')
    break
  default:
    console.log('C')
}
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
var price

switch ('kiwi') {
  case 'apple':
    price = 10
    break
  case 'orange':
    price = 20
}

console.log(price)
~~~

- {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

+ {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

♣♣♣♣

______________

[![ico-30 hw] **Quiz**](quiz/switch)
[![ico-20 link] w3schools](https://www.w3schools.com/js/js_switch.asp)
