# ![ico-30 study] Computed properties⟪Computed_properties⟫

•••• none
Picture a currency exchange. You ask: ‘How much is this in hryvnias?’, and the cashier doesn’t look up an old note but works it out again every time at today’s rate. Some object properties are like that: their value is not stored anywhere ready-made, the engine computes it the moment we access the property. A **_getter_** function does that. And when we assign something to such a property, the engine calls a **_setter_** function, which decides what to do with the new value.
••••

From the outside such a property looks just like an ordinary one: we read it with a dot and assign to it with **~=~**. But behind each of these operations there is a function call.

___

An object can have properties whose values are computed from the values of other properties

Such properties are declared with the **~get~** (getter) and **~set~** (setter) functions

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

This is how such an object looks in the console. The **~years~** property has no ready value: **~(...)~** stands in its place. The getter computes the value when the property is accessed, and in the console, when we click the dots. Below them you can see the functions themselves: **~get years~** and **~set years~**:

~~~demo
> sample
< ▼ {birth: 2004}
<     birth: 2004
<     years: (...)
<   ► get years: ƒ years()
<   ► set years: ƒ years(newVal)
<   ► [[Prototype]]: Object
~~~

When we ask for the value of a computed property, the engine calls the property’s getter:

~~~demo
> sample.years
< 22
~~~

^^The answer depends on the current year: the one shown here is 2026.^^

And when we assign a new value to the computed property, the engine calls the property’s setter, and it changes the value of the ~birth~ property:

~~~demo
> sample.years = 20
< 20
> sample.birth
< 2006
~~~

Here is what the engine does in each of these cases:

![](illustrations/get-set-path-eng.svg)

§§**Getter and setter**: the engine replaces reading the property with a call to the getter, and assigning to it with a call to the setter, passing it the assigned value.§§

___

Suppose there is an object **~commodity~** describing a product. The price of the product **_~priceUSD~_** is set in dollars.

Suppose the dollar rate is set by the value of the variable **~course~**.

To get the price in hryvnias, multiply the price in dollars by the dollar rate. But doing this every time we need the price in hryvnias is very inconvenient.

Let’s create a computed property **_~priceUAH~_**. To do this, we declare a getter and a setter for the property.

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

The **getter** is a function that computes the current price of the product in hryvnias and returns the result as the value of the **~commodity.priceUAH~** property.

![ico-20 warn] A getter cannot have parameters

The **setter** is a function that receives the new price in hryvnias (**_~newPriceUAH~_**) and recalculates the price in dollars (**~commodity.priceUSD~**) at the current rate (**_~course~_**).

![ico-20 warn] A setter has exactly one parameter: the engine passes the assigned value into it

Every time we access the **~commodity.priceUAH~** property, the engine calls the getter:

~~~demo
> commodity.priceUAH
< 560
~~~

And every time we assign a new value to **~commodity.priceUAH~**, the engine calls the setter function, and it changes the value of **~commodity.priceUSD~**:

~~~demo
> commodity.priceUAH = 250
< 250
> commodity.priceUSD
< 8.928571428571429
~~~

And now the reason for all this. Change the dollar rate in the demo below: the getter immediately counts the prices in hryvnias at the new rate, nothing has to be recalculated by hand. And if you change a price in hryvnias, the setter recalculates the price in dollars.

{{{get-and-set-price.js}}}

___

For computed properties, ‘under the hood’ the engine replaces the assignment with a call to the setter function.

![ico-20 warn] That is why you must never assign a value to the same property inside its setter:

♦♦♦3♦♦♦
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

The setter assigns a value to the same property, so the engine calls the same setter again, and it assigns again… Every call puts a new record on the [call stack](page/stack-and-heap), the stack overflows, and the engine reports an error:

~~~demo
> commodity.priceUAH = 250
! Uncaught RangeError: Maximum call stack size exceeded
~~~

___

## ![ico-25 icon] A read-only property⟪A_read-only_property⟫

You don’t have to declare a setter. If a property has only a getter, you can’t assign a new value to it:

♦♦♦4♦♦♦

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

The engine reported no error, but it changed nothing either: there is no setter, so the assigned value has nowhere to go. The diameter is still computed from the radius.

___

## ![ico-25 cap] Calculator⟪Calculator⟫

Let’s create a simple calculator object:

♦♦♦5♦♦♦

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

The computed property **~result~** of this object has a getter and a setter

When we access **~result~** to get its value, the engine calls the getter:

~~~demo
> calculator.result
< 0
~~~

And if we assign a new value to **~result~**, the engine calls the property’s setter, and it changes the values of the **_~firstValue~_**, **_~secondValue~_** and **_~operation~_** properties of **~calculator~**:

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

Now try the calculator in the demo below. Type an expression, for example 4/2, and press Enter: the setter splits it into two numbers and an operation sign. And if you change a number or the sign, the expression is put together again.

{{{get-and-set-calculator.js}}}

___

## ![ico-25 cap] Human states⟪Human_states⟫

Let’s create a computed property **_~state~_** of the **~human~** object

♦♦♦6♦♦♦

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

If the computed property **_~state~_** stands on the left of the assignment operator, the engine calls the property’s setter.

The setter checks whether the array **~human~**.**_~states~_** has such a value, and if not, adds it.

Then the setter of **_~state~_** sets **~human~**.**_~currentState~_** to the index of that element of **~human~**.**_~states~_**, and it is this element the getter of **_~state~_** will show.

~~~demo
> human.state = 'swim'
< 'swim'
> human.showState()
< Current state: 3 (swim)
~~~

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will this code print to the console?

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

- **~4~**
= Incorrect. The getter doesn’t remember an old result: it computes the value again on every access, and **~a~** is already 5.

+ **~10~**
= Correct! The getter computes the value at the moment of access, from the current value of **~a~**.

- **~undefined~**
= Incorrect. **~double~** is a computed property: the engine calls the getter and gets a number.

- **~NaN~**
= Incorrect. **~this.a~** is the number 5, and 5 * 2 is ordinary multiplication.

? How many times will **~get~** appear in the console?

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

- not once
= Incorrect. **~box.x~** is an access to the property: the engine calls the getter even if the result is not stored anywhere.

+ twice
= Correct! Every access to **~box.x~** is a new call to the getter.

- once
= Incorrect. The engine doesn’t remember the getter’s result: every access calls it again.

- **~TypeError~**
= Incorrect. Accessing a property with a getter is ordinary reading, there is no error.

? What will this code print to the console?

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

- **~Ann Kate~**
= Incorrect. The setter wrote the new name into **~first~**, and **~name~** can’t be read: it has no getter.

- **~Kate Kate~**
= Incorrect. The setter worked, but **~name~** has no getter, so when reading it the engine has nothing to call.

+ **~Kate undefined~**
= Correct! The assignment called the setter, and it changed **~first~**. But **~name~** has no getter, so reading it gives **~undefined~**.

- **~Ann undefined~**
= Incorrect. The assignment **~user.name = 'Kate'~** called the setter, and it changed **~first~**.

? What will this code print to the console?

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

+ **~4~**
= Correct! There is no setter, so the engine has nowhere to pass the assigned value. The perimeter is still computed from the side.

- **~100~**
= Incorrect. The assigned value has nowhere to go: **~perimeter~** has no setter.

- **~TypeError~**
= Incorrect. The engine reports no error: the assignment simply changes nothing.

- **~undefined~**
= Incorrect. The getter is in place and computes the perimeter: 1 * 4.

? What happens when this code runs?

~~~js
var product = {
  set price (value) {
    this.price = value
  }
}

product.price = 10
~~~

- 10 is written into **~price~**
= Incorrect. Assigning **~this.price~** inside the setter calls the same setter again.

+ the engine reports a **~RangeError~**
= Correct! The setter assigns a value to its own property and so calls itself again. The calls pile up on the stack until it overflows.

- nothing happens
= Incorrect. The assignment called the setter, and it calls itself again and again.

- **~price~** becomes **~undefined~**
= Incorrect. It never gets to writing the value: the call stack overflows first.

? How many parameters does a setter have?

+ exactly one
= Correct! The engine passes the assigned value into it.

- none
= Incorrect. It is the getter that has no parameters; the setter needs somewhere to receive the new value.

- any number
= Incorrect. An assignment passes one value, and a setter has exactly one parameter.

- two: the old value and the new one
= Incorrect. The engine passes the setter only the new value. The setter can read the old one itself if it is stored somewhere.

? What will this code print to the console?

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

- **~20 20~**
= Incorrect. The second time the getter is called after the rate has changed, and it counts at the new one: 10 * 3.

- **~30 30~**
= Incorrect. **~before~** holds the number the getter returned back then, at rate 2. It is not recalculated.

+ **~20 30~**
= Correct! **~before~** keeps the ready number 20. And **~item.uah~** is a new call to the getter, now at rate 3.

- **~NaN NaN~**
= Incorrect. **~this.usd~** and **~rate~** are numbers, and multiplying them gives numbers.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ Add a computed property **~fahrenheit~** to the **~weather~** object. The getter converts degrees Celsius into degrees Fahrenheit: C × 9 / 5 + 32. The setter receives degrees Fahrenheit and writes degrees Celsius into **~celsius~**: (F − 32) × 5 / 9.
var weather = {
  celsius: 20
}

console.log(weather.fahrenheit)
???
? 3 | 20 °C is 68 °F
weather.celsius = 20
weather.fahrenheit === 68

? 3 | the setter: 212 °F turn into 100 °C
weather.fahrenheit = 212
weather.celsius === 100

? 2 | the getter counts from the current value of **~celsius~**: 0 °C is 32 °F
weather.celsius = 0
weather.fahrenheit === 32

? 2 | the property has both a getter and a setter
/get\s+fahrenheit/.test(SOURCE) && /set\s+fahrenheit/.test(SOURCE)
♠♠♠♠

♠♠♠♠ The **~money~** setter should change the account balance, but the program crashes with a **~RangeError~**. Find the bug.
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
? 4 | after assigning 250 the account shows **~250 UAH~**
OUTPUT[0] === '250 UAH'

? 2 | the setter writes the number into **~balance~**
account.money = 70
account.balance === 70 && account.money === '70 UAH'

? 2 | the getter and the setter are still in place
/get\s+money/.test(SOURCE) && /set\s+money/.test(SOURCE)
♠♠♠♠
