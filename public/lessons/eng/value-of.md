# ![ico-30 study] valueOf⟪valueOf⟫

•••• none
Many people are shocked when they study type coercion in JS. Yet there is a logic in how the engine thinks when it evaluates expressions. And we can change the engine’s default behaviour when it evaluates expressions with data of different types, that is, control implicit type coercion. True, this applies only to data of a reference type — objects, arrays, functions — because in these cases the engine has to compute a primitive value for the object, while a primitive needs no computing.
••••

The need to compute the primitive value of an object arises in comparisons and in arithmetic operations.

We remember that the default primitive value of any ordinary object is the string **~'[object Object]'~**. For arrays, we looked at coercion to a primitive value [earlier](page/Implicit-type-conversion#An_array_as_an_operand_in_an_arithmetic_expression). For functions it goes like this: a function is coerced to a string:

~~~js
function alpha () {}
~~~

~~~demo
> alpha + 5
< 'function alpha () {}5'
~~~

So when a function is compared with a string, the function is coerced to a string, and then the strings are compared.

Two functions, however, the engine does not coerce to strings: when two objects are compared, the engine compares the references. Even if the functions have the same text:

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

Here is how it works. First the engine calls the object’s (the function’s) method **~valueOf~**. The inherited **~valueOf~** returns the object itself, and that is not a primitive. Then the engine calls the method **~toString()~** and gets a string. Hence the ‘string by default’.

But the default coercion of objects to a string can be changed, and the method **~valueOf()~**, inherited by all objects, gives us this opportunity. It is this method from the prototype of the **~Object~** constructor that defines the default behaviour when the primitive value of objects is obtained.

That is, when any object takes part as an operand in arithmetic operations or comparisons, the engine looks for the method **~valueOf()~** along the inheritance chain and, when it finds it, applies it to this object to get the primitive value.

This means we can rewrite the method **~valueOf()~** and thereby change the default behaviour.

But it would be extremely irresponsible of us to change the method **~valueOf()~** in the prototype of the **~Object~** constructor, since it is the ‘forefather’ of our whole universe, and such a rough intervention could easily bring down the ‘foundations of our world’.

However, let’s recall [the property shadowing effect](page/inheritance-model#OLOO): if a method **~valueOf()~** appears in the inheritance chain earlier, before the prototype method of the **~Object~** constructor, it ‘shadows’ the latter, and it is this method the engine calls when it needs the primitive value of the object. That is, if we add our own method **~valueOf()~** to our object, that is the one that will be called.

![ico-25 warn] The own **~valueOf()~** must return a primitive. If it returns an object, the engine, as before, calls **~toString()~** and gets a string.

For example, let’s add our own method **~valueOf~** to an object:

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

If we now perform the comparison:

~~~demo
> obj == 4
< true
~~~

When the comparison is performed, the primitive value of the object will be computed, i.e. the method **~valueOf()~** will be called

![](illustrations/valueof-path-eng.svg)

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

Of course, you shouldn’t do this, but it’s still interesting ![ico-20 smile]

As a result of executing the following code:


♦♦♦2♦♦♦


~~~js
Object.prototype.valueOf = function () {
  return 'It is an object, darn it, not a toy!'
}
~~~

all native JS objects will answer with this phrase when you try to get their primitive value. The engine reports no error: the method simply changes for everyone.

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

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? In which expression will the engine need to compute the primitive value of an object? **~user~** is an object.

- **~'5' + 3~**
= Incorrect. Both operands are primitives: there is nothing to compute.

- **~typeof user~**
= Incorrect. **~typeof~** only reports the type: it does not need the primitive value of the object.

+ **~user + 1~**
= Correct! The object takes part in an arithmetic operation: the engine needs its primitive value.

- **~true + 1~**
= Incorrect. **~true~** and **~1~** are primitives.

? What will this code print to the console?

~~~js
var box = {}
console.log(box + 1)
~~~

- **~1~**
= Incorrect. An empty object does not turn into 0: the inherited **~valueOf~** returns the object itself, and the engine calls **~toString~**.

- **~NaN~**
= Incorrect. It never gets to numbers: **~toString~** gives a string, and **~+~** joins strings.

+ **~[object Object]1~**
= Correct! **~valueOf~** returned the object itself, **~toString~** gave **~'[object Object]'~**, and **~+~** with a string joins.

- **~TypeError~**
= Incorrect. The engine does not report an error: it can always get a string through **~toString~**.

? What will this code print to the console?

~~~js
var price = {
  amount: 100,
  valueOf: function () {
    return this.amount
  }
}

console.log(price + 20)
~~~

+ **~120~**
= Correct! The own **~valueOf~** shadows the inherited one and returns the number 100.

- **~[object Object]20~**
= Incorrect. That would happen without an own **~valueOf~**. Here the engine finds it in the object itself.

- **~10020~**
= Incorrect. **~valueOf~** returns the number 100, not a string: 100 + 20 is addition of numbers.

- **~NaN~**
= Incorrect. **~valueOf~** returns 100, an ordinary number.

? What will this code print to the console?

~~~js
function hello () {}
console.log(hello + '!')
~~~

+ **~function hello () {}!~**
= Correct! The function is coerced to a string, its own text.

- **~hello!~**
= Incorrect. The engine takes not the function’s name but its whole text.

- **~[object Function]!~**
= Incorrect. Functions have their own **~toString~**: it returns the text of the function.

- **~NaN~**
= Incorrect. **~+~** with the string **~'!'~** joins strings.

? Why does the engine call the object’s own **~valueOf~** and not the **~valueOf~** from **~Object.prototype~**?

+ The own method comes earlier in the chain and shadows the inherited one
= Correct! The engine searches along the chain and stops at the first **~valueOf~** it finds.

- The engine calls both methods and takes the last result
= Incorrect. The engine stops at the first method it finds.

- The own **~valueOf~** deletes the method from **~Object.prototype~**
= Incorrect. The method in **~Object.prototype~** stays in place: all the other objects use it.

- The **~valueOf~** from **~Object.prototype~** cannot be called on an ordinary object
= Incorrect. It can: without an own **~valueOf~** the engine calls exactly this one.

? What will this code print to the console?

~~~js
var thing = {
  valueOf: function () {
    return {}
  }
}

console.log(thing + 1)
~~~

- **~1~**
= Incorrect. **~{}~** is not a primitive, it cannot be added to 1 as a number.

- **~NaN~**
= Incorrect. The engine does not turn the object into a number: it keeps looking for a primitive.

+ **~[object Object]1~**
= Correct! The own **~valueOf~** returned an object, not a primitive. Then the engine called **~toString~** and got **~'[object Object]'~**.

- **~TypeError~**
= Incorrect. The engine does not report an error: if **~valueOf~** gave no primitive, it calls **~toString~**.

? Why shouldn’t you rewrite **~valueOf~** in **~Object.prototype~**?

+ The behaviour of almost all objects in the program will change
= Correct! **~Object.prototype~** is the ‘forefather’ of our universe: almost all objects inherit its **~valueOf~**.

- The engine won’t allow it and will report an error
= Incorrect. The engine reports no error, and that is the danger: the method quietly changes for everyone.

- Only one object will change
= Incorrect. Almost all objects inherit the method from **~Object.prototype~**.

- Only addition will stop working
= Incorrect. Getting the primitive value will change in all operations, both arithmetic and comparisons.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The **~basket~** keeps apples, but in arithmetic the engine turns it into a string: **~basket + 3~** gives **~'[object Object]3'~**. Teach the basket to give the engine the number of apples.
var basket = {
  fruit: 'apple',
  count: 10
}

console.log(basket + 3)
???
? 3 | **~basket + 3~** gives 13
basket + 3 === 13

? 2 | the basket can be compared with a number
basket > 5

? 3 | the basket counts the apples that are in it now
(function () { var c = basket.count; basket.count = 2; var r = basket * 5 === 10; basket.count = c; return r })()
♠♠♠♠

♠♠♠♠ The **~Score~** points should add up: **~a + b~** is 15. But the engine gets **~NaN~**. Find the bug in **~valueOf~**.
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
? 3 | **~a + b~** gives 15
new Score(10) + new Score(5) === 15

? 2 | points can be compared
new Score(7) > new Score(3)

? 2 | points can be multiplied
new Score(4) * 2 === 8
♠♠♠♠

___

※※※tests https://garevna.github.io/js-quiz/#valueOf※※※
