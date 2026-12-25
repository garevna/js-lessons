# ![ico-30 study] The in operator⟪The_in_operator⟫

•••• none
Remember the ‘family tree’ of objects? Every object has its own personal properties, and it has an inheritance: what it got from its ancestors, all the way up to the first ancestor **Object.prototype**. Sometimes we don’t need the value of a property, we only need to know whether it is there at all. That is what the **_in_** operator is for. It asks the engine one question: ‘Does the object have a property with this name, either its own or one of its ancestors’?’ And the engine answers briefly: **_true_** or **_false_**.
••••

You already know how to ask about own properties only: **~hasOwnProperty~** looks into the object itself and goes no further. The **~in~** operator goes further: up the whole prototype chain, link by link, until it finds the property or the chain ends.

Where is this useful? For example, when you need to tell ‘there is no such property’ from ‘the property is there, but it holds ~_undefined_~’. Simply reading the property can’t do that, but **~in~** can. More on this below.

___

The first operand of the **~in~** operator is the _property name_ (a string)

The second operand is the _object_ checked for such a property

The **~in~** operator returns a boolean value

• **~_true_~** if the object has such a property
• **~_false_~** if there is no such property

The property named by the first operand is looked for along the whole prototype chain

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

In this example the **_~valueOf~_** method is inherited, yet the **~in~** operator returns **~_true_~**

But **~hasOwnProperty~** says **~_false_~** about the inherited **~valueOf~**: it is not in the object itself.

~~~demo
> sample.hasOwnProperty('type')
< true
> sample.hasOwnProperty('valueOf')
< false
~~~

Here is how the engine looks for the answer in each case:

![](illustrations/in-path-eng.svg)

And what does an ‘orphan’ with no ancestors answer? We already created such objects in the lesson [The JS inheritance model](page/inheritance-model):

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

The ‘orphan’ has no family tree: the chain ends with the object itself. An inherited **~valueOf~** simply has nowhere to come from.

___

## ![ico-25 icon] The property is there, the value is not⟪The_property_is_there,_the_value_is_not⟫

Reading a property that doesn’t exist is not an error: the engine simply returns ~_undefined_~. But you can also write ~_undefined_~ into a property yourself. How do you tell one from the other then?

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

Reading the property answers the same in both cases: ~_undefined_~. But **~in~** tells them apart: the guest does have a **~phone~** property, the number just hasn’t been written yet. And there is no **~email~** property at all.

![ico-25 warn] To ask ‘is the property missing?’, put the expression with **~in~** in parentheses:

~~~demo
> !('email' in guest)
< true
> !'email' in guest
< false
~~~

Without parentheses the engine first computes **~!'email'~**: a non-empty string turns into **~_true_~**, and **~!~** gives **~_false_~**. Then the engine asks whether the guest has a property named **~'false'~**. There is none, hence **~_false_~**.

___

## ![ico-25 icon] Arrays⟪Arrays⟫

An array is an object too, so the **~in~** operator works with it as well:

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

In an array the property names are the indexes. So **~in~** checks _indexes_, not values: **~0 in arr~** asks ‘is there an element with index 0?’. The engine turns the number into a string: **~0 in arr~** is the same as **~'0' in arr~**.

~~~demo
> 3 in arr
< false
> 2 in arr
< true
> 'length' in arr
< true
~~~

The array **~[1, 2, 3]~** has the value 3 but no index 3: the indexes are 0, 1 and 2. And **~length~** is a property of the array too.

Remember the [‘sparse’ array](page/for-of-for-in)? Here too **~in~** answers honestly:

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

The array’s length is 3, but at index 1 there is a ‘hole’: there is no element there at all. Reading **~holes[1]~** gives ~_undefined_~, while **~in~** answers: there is no such element.

___

## ![ico-25 icon] Strings, numbers and booleans⟪Strings,_numbers_and_booleans⟫

A string, a number and a boolean are primitives, not objects. And the **~in~** operator needs an object.

So they have to be ‘wrapped’ in an object like this:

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

or like this:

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

![ico-20 warn] If you don’t ‘wrap’ a string, a number or a boolean in an object, the engine reports an error when you try to use the **~in~** operator ![ico-20 err] **^^_TypeError_^^**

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

## ![ico-25 icon] null | undefined⟪null___undefined⟫

You can also ‘wrap’ ~_null_~ and ~_undefined_~ in an object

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

What we get are ordinary empty objects: they inherited **~valueOf~** from **~Object.prototype~**. Without the ‘wrapping’ the engine reports an error:

~~~demo
> 'valueOf' in null
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in null
~~~

___

## ![ico-25 icon] in and for...in⟪in_and_for...in⟫

You have already met the word **~in~** in the **~for...in~** loop. The loop goes over [enumerable](page/native-and-host-objects) properties only, while the **~in~** operator sees them all, enumerable and non-enumerable.

~~~js
var cat = { name: 'Tom' }
~~~

~~~demo
> for (var key in cat) console.log(key)
< name
> 'toString' in cat
< true
~~~

The loop showed only **~name~**: the built-in **~toString~** is non-enumerable, and the loop skipped it. But **~in~** found it in **~Object.prototype~**.

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will this code print to the console?

~~~js
console.log('toString' in {})
~~~

+ **~true~**
= Correct! The empty object has no **~toString~**, but the engine finds it in its ancestor, **~Object.prototype~**.

- **~false~**
= Incorrect. The object is empty, but **~in~** also looks at the ancestors: **~toString~** is in **~Object.prototype~**.

- **~undefined~**
= Incorrect. **~in~** always answers **~true~** or **~false~**.

- **~TypeError~**
= Incorrect. **~{}~** is an object, and **~in~** works with objects without errors.

? What will this code print to the console?

~~~js
var colors = ['red', 'green', 'blue']
console.log('red' in colors)
~~~

- **~true~**
= Incorrect. **~'red'~** is a value, while **~in~** checks property names, that is, the indexes 0, 1, 2.

+ **~false~**
= Correct! The array has no property named **~'red'~**: its properties are the indexes 0, 1, 2 and **~length~**.

- **~0~**
= Incorrect. **~in~** doesn’t look for the position of a value, it only answers **~true~** or **~false~**.

- **~TypeError~**
= Incorrect. An array is an object, there will be no error.

? What will this code print to the console?

~~~js
var user = { age: undefined }
console.log('age' in user, user.age)
~~~

- **~false undefined~**
= Incorrect. The **~age~** property exists, it just holds **~undefined~**. **~in~** sees that.

+ **~true undefined~**
= Correct! The property is there, the value is not: **~in~** gives **~true~**, reading gives **~undefined~**.

- **~true true~**
= Incorrect. **~user.age~** reads the value of the property, and it is **~undefined~**.

- **~false false~**
= Incorrect. The **~age~** property is written in the object, so **~in~** gives **~true~**. And reading returns **~undefined~**, not **~false~**.

? What will this code print to the console?

~~~js
console.log('length' in 'hello')
~~~

- **~true~**
= Incorrect. Strings do have **~length~**, but **~'hello'~** is a primitive, and the **~in~** operator needs an object.

- **~5~**
= Incorrect. **~in~** doesn’t read the property, it answers whether it exists. But here it won’t answer at all: **~'hello'~** is a primitive.

+ **~TypeError~**
= Correct! **~'hello'~** is a primitive. To ask about its properties, you have to ‘wrap’ it: **~'length' in new String('hello')~**.

- **~false~**
= Incorrect. The engine won’t answer **~false~**: for a primitive it reports an error.

? Which expression gives **~true~** only for the own property **~name~** of **~obj~**?

- **~'name' in obj~**
= Incorrect. **~in~** also looks at the ancestors: an inherited property gives **~true~** as well.

+ **~obj.hasOwnProperty('name')~**
= Correct! **~hasOwnProperty~** looks only into the object itself.

- **~obj.name !== undefined~**
= Incorrect. Reading also goes along the prototype chain. And if an own property holds **~undefined~**, the expression gives **~false~**.

- **~'name' in Object.prototype~**
= Incorrect. That is a question to **~Object.prototype~**, not to **~obj~**.

? What will this code print to the console?

~~~js
var orphan = Object.create(null)
console.log('toString' in orphan)
~~~

- **~true~**
= Incorrect. The ‘orphan’ has no ancestors, so it has no inherited **~toString~** either.

+ **~false~**
= Correct! **~Object.create(null)~** creates an object with no prototype: the chain ends with the object itself.

- **~TypeError~**
= Incorrect. The ‘orphan’ is still an object, and **~in~** works with it.

- **~undefined~**
= Incorrect. **~in~** always answers **~true~** or **~false~**.

? What will this code print to the console?

~~~js
var guest = { name: 'Ivan' }
console.log(!'email' in guest)
~~~

- **~true~**
= Incorrect. That would be the result with parentheses: **~!('email' in guest)~**. Without them the engine first computes **~!'email'~**.

+ **~false~**
= Correct! **~!'email'~** gives **~false~**, and the engine asks whether the guest has a property **~'false'~**. It doesn’t.

- **~TypeError~**
= Incorrect. There is no error: **~guest~** is an object.

- **~'email'~**
= Incorrect. Both **~!~** and **~in~** give a boolean value.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The **~getVolume~** function takes the volume from the settings and uses 50 when it is not there. But the setting **~{ volume: 0 }~**, ‘silence’, also turns into 50: the number 0 in a condition turns into **~false~**. Make the function ask _whether_ the **~volume~** property is there, not what value it holds.
function getVolume (settings) {
  if (settings.volume) return settings.volume
  return 50
}

console.log(getVolume({ volume: 0 }))
???
? 4 | silence stays silence: **~{ volume: 0 }~** gives 0
getVolume({ volume: 0 }) === 0

? 2 | with no setting the volume is 50
getVolume({}) === 50

? 1 | volume 80 stays 80
getVolume({ volume: 80 }) === 80

? 2 | the function asks with **~in~**
/\bin\s+settings\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ The **~hasItem~** function should answer whether an item is on the shelf. But **~hasItem(shelf, 'bread')~** gives **~false~**, although the bread is on the shelf. Find the bug.
var shelf = ['milk', 'bread', 'cheese']

function hasItem (list, item) {
  return item in list
}

console.log(hasItem(shelf, 'bread'))
???
? 3 | the bread is found on the shelf
hasItem(shelf, 'bread') === true

? 2 | there are no eggs on the shelf
hasItem(shelf, 'eggs') === false

? 3 | indexes and **~length~** are not items
hasItem(shelf, 1) === false && hasItem(shelf, 'length') === false
♠♠♠♠
