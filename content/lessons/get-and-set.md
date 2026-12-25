# ![ico-30 study] {{p1}}

•••• none
{{intro_1}}
••••

{{intro_2}}

___

{{p2}}

{{p3}}

♦♦♦1♦♦♦

~~~js
var sample = {
  birth: 2004,
  get years () {
    return new Date().getFullYear() - this.birth
  },
  set years (newVal) {
    this.birth = new Date().getFullYear() - newVal
  }
}
~~~

{{in_console}}

~~~demo
> sample
< ▼ {birth: 2004}
<     birth: 2004
<     years: (...)
<   ► get years: ƒ years()
<   ► set years: ƒ years(newVal)
<   ► [[Prototype]]: Object
~~~

{{p4}}

~~~demo
> sample.years
< 22
~~~

^^{{year_note}}^^

{{p5}}

~~~demo
> sample.years = 20
< 20
> sample.birth
< 2006
~~~

{{pic_1}}

{{gs_pic}}

§§{{rule}}§§

___

{{p7}}

{{p8}}

{{p9}}

{{p10}}

{{p11}}

{{p12}}

{{p13}}

♦♦♦2♦♦♦

~~~js
var course = 28

var commodity = {
  name: 'Iron',
  mark: 'Tefal',
  priceUSD: 20,

  get priceUAH () {
    return this.priceUSD * course
  },
  set priceUAH (newPriceUAH) {
    this.priceUSD = newPriceUAH / course
  }
}
~~~

{{p14}}

{{p15}}

{{p16}}

{{p15b}}

{{p17}}

~~~demo
> commodity.priceUAH
< 560
~~~

{{p18}}

~~~demo
> commodity.priceUAH = 250
< 250
> commodity.priceUSD
< 8.928571428571429
~~~

{{course_1}}

~~~demo
> course = 40
< 40
> commodity.priceUAH
< 357.14285714285717
~~~

{{{get-and-set-price.js}}}

___

{{p19}}

{{p20}}

![ico-25 err]

~~~js
var commodity = {
  name: 'Iron',
  mark: 'Tefal',
  priceUSD: 20,

  get priceUAH () {
    return this.priceUSD * course
  },
  set priceUAH (newPriceUAH) {
    this.priceUAH = newPriceUAH
  }
}
~~~

{{p21}}

~~~demo
> commodity.priceUAH = 250
! Uncaught RangeError: Maximum call stack size exceeded
~~~

___

## ![ico-25 icon] {{ro_title}}

{{ro_1}}

♦♦♦3♦♦♦

~~~js
var circle = {
  radius: 2,
  get diameter () {
    return this.radius * 2
  }
}
~~~

~~~demo
> circle.diameter = 10
< 10
> circle.diameter
< 4
~~~

{{ro_2}}

___

## ![ico-25 cap] Calculator

{{p22}}

♦♦♦4♦♦♦

~~~js
var calculator = {
  firstValue: 0,
  secondValue: 0,
  operations: ['+', '-', '*', '/', '%'],
  operation: '+',

  get result () {
    switch (this.operation) {
      case '+': return this.firstValue + this.secondValue
      case '-': return this.firstValue - this.secondValue
      case '*': return this.firstValue * this.secondValue
      case '/': return this.firstValue / this.secondValue
      case '%': return this.firstValue % this.secondValue
    }
  },

  set result (newValue) {
    for (var x of this.operations) {
      var operands = newValue.split(x)
      if (operands.length === 1) continue
      this.operation = x
      this.firstValue = Number(operands[0])
      this.secondValue = Number(operands[1])
      break
    }
  }
}
~~~

{{p23}}

{{p24}}

~~~demo
> calculator.result
< 0
~~~

{{p25}}

~~~demo
> calculator.result = '5 - 8'
< '5 - 8'
> calculator.operation
< '-'
> calculator.firstValue
< 5
> calculator.secondValue
< 8
> calculator.result
< -3
~~~

{{{get-and-set-calculator.js}}}

___

## ![ico-25 cap] Human states

{{p27}}

♦♦♦5♦♦♦

~~~js
var human = {
  name: 'Piter',
  states: ['work', 'relax', 'enjoy'],
  currentState: 0,

  addState: function (state) {
    this.states.push(state)
  },

  get state () {
    return this.states[this.currentState]
  },

  set state (newState) {
    if (!this.states.includes(newState)) this.addState(newState)
    this.currentState = this.states.indexOf(newState)
  },

  showState: function () {
    console.log(`Current state: ${this.currentState} (${this.state})`)
  }
}
~~~

~~~demo
> human.showState()
< Current state: 0 (work)
~~~

{{p28}}

{{p29}}

{{p30}}

~~~demo
> human.state = 'swim'
< 'swim'
> human.showState()
< Current state: 3 (swim)
~~~

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var obj = {
  a: 2,
  get double () {
    return this.a * 2
  }
}

obj.a = 5
console.log(obj.double)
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
var box = {
  get x () {
    console.log('get')
    return 1
  }
}

box.x
box.x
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
var user = {
  first: 'Ann',
  set name (value) {
    this.first = value
  }
}

user.name = 'Kate'
console.log(user.first, user.name)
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
var square = {
  side: 1,
  get perimeter () {
    return this.side * 4
  }
}

square.perimeter = 100
console.log(square.perimeter)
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

~~~js
var product = {
  set price (value) {
    this.price = value
  }
}

product.price = 10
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

+ {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

~~~js
var rate = 2

var item = {
  usd: 10,
  get uah () {
    return this.usd * rate
  }
}

var before = item.uah
rate = 3
console.log(before, item.uah)
~~~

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
var weather = {
  celsius: 20
}

console.log(weather.fahrenheit)
???
? 3 | {{quest01Check1}}
weather.celsius = 20
weather.fahrenheit === 68

? 3 | {{quest01Check2}}
weather.fahrenheit = 212
weather.celsius === 100

? 2 | {{quest01Check3}}
weather.celsius = 0
weather.fahrenheit === 32

? 2 | {{quest01Check4}}
/get\s+fahrenheit/.test(SOURCE) && /set\s+fahrenheit/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest02Task}}
var account = {
  balance: 100,

  get money () {
    return this.balance + ' UAH'
  },

  set money (value) {
    this.money = value
  }
}

account.money = 250
console.log(account.money)
???
? 4 | {{quest02Check1}}
OUTPUT[0] === '250 UAH'

? 2 | {{quest02Check2}}
account.money = 70
account.balance === 70 && account.money === '70 UAH'

? 2 | {{quest02Check3}}
/get\s+money/.test(SOURCE) && /set\s+money/.test(SOURCE)
♠♠♠♠
