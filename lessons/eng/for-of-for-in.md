# ![ico-30 study] Iteration⟪Iteration⟫

•••• none
![ico-20 pin] **Iteration** is the sequential traversal of the elements of a set (for example, an array).
![ico-20 pin] The order of traversal, formulated as a clear rule, is called an **iteration protocol**.
••••

If you enjoy picking mushrooms, then you’ll be familiar with the process of cleaning them: you take one mushroom from the pile, clean it and place it in a container, then you take the next one, and so on until you’ve cleaned all the mushrooms you’ve picked.
As you go through the pile of mushrooms, you decide for yourself which mushroom to pick next. As a rule, you pick one of the mushrooms that happen to be on top. In other words, your **^^iteration protocol^^** is determined by a random factor – which mushrooms happen to be on top of the pile – and by you, when you choose one of those mushrooms.
However, software (an application) cannot determine the order of traversal on its own. It requires an **^^iteration protocol^^** that clearly and unambiguously specifies which element to take first, which second, and so on.

For arrays and strings, this poses no problem, as the elements of an array are ordered and numbered, and the sequence in which they are iterated over is obvious (At each iteration of the loop, the next element in the array will be taken, i.e. the iteration number will correspond to the index of the array element).
The characters in a string are also arranged sequentially; in other words, each character, just like an array element, has a sequence number (index).
This means that arrays and strings have a built-in iteration protocol that determines the order in which elements are traversed, from the smallest index to the largest.
However, not all data structures are ordered in the same way as arrays and strings. Elements of a set do not always have sequence numbers.

![](illustrations/iteration.svg)

___

## ![ico-25 icon] Iterable data structures⟪Iterable_data_structures⟫

If a data structure can be iterated over, it is called **iterable**.

For a data structure to be iterable, it must define:

•••• none
• an **iteration protocol**, specifying the rule for selecting the next element from the set;
• a built-in **iterator** that implements this rule.
••••

^^The **iterator** will return the next element of the iterated set at each iteration, in accordance with the **_iteration protocol_** established for that set^^

How an iterator works and how to write one of your own is the subject of the lesson [“Generators and iterators”](page/generators).

___

## ![ico-25 icon] for...of⟪for...of⟫

The loop statement **~for ... of~** iterates over the specified **_iterable_** data structure, performing the sequence of actions defined in the body of the statement on each element of the iterated collection.

Ordinary JS objects are not _iterable_, so the **~for ... of~** loop cannot be applied to an object.

For example, the code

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

will result in an exception

~~~console
! Uncaught TypeError: begemot is not iterable
~~~

However, there are also iterable objects.

An example of an iterable (array-like) object is the object ~_arguments_~ (running ahead here: it is covered in detail in the lesson [“Function as an object”](page/function-object)).

___

### ![ico-25 cap] Array⟪Array⟫

◘◘ ![ico-25 cap] **2** ◘◘

~~~js
var iteratedArray = [10, 20, 30]

for (var num of iteratedArray) {
  num /= 10
  console.log(num)
}
~~~

^^At each iteration, the value of the next element in the array ~iteratedArray~, divided by 10, is printed to the console.^^
^^The array itself does not change: the engine puts the value of the element into the variable ~num~, and it is that value we divide.^^

~~~console
1
2
3
~~~

___

### ![ico-25 cap] String⟪String⟫

◘◘ ![ico-25 cap] **3** ◘◘

~~~js
var iteratedString = 'ABCDEF'

for (var char of iteratedString) {
  console.log(char)
}
~~~

^^At each iteration, the next character of the string *~iteratedString~* is printed to the console.^^

~~~console
A
B
C
D
E
F
~~~

___

Task: check that the brackets in a string are paired and placed correctly
^^(To simplify the task, we will assume that the string under test contains only brackets)
The method **~push~** adds an element to the end of an array, and **~pop~** takes the last element out of the array and returns it; if the array is empty, **~pop~** returns ~_undefined_~. More on them in the lesson [“Methods of arrays”](page/Array-methods).^^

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

The idea is this: the engine puts every opening bracket into the array **~stack~**. Every closing bracket must close the bracket opened last, that is, the last element of **~stack~**. The object **~brackets~** tells which closing bracket each opening one needs.

Let’s go through the string **~'[()]'~** together with the engine:

| **~symbol~** | **what the engine does** | **~stack~** after the step |
| ~'['~ | **~brackets~** has the key **~'['~**, so the bracket is an opening one: it goes into **~stack~** | ~['[']~ |
| ~'('~ | an opening one too: into **~stack~** | ~['[', '(']~ |
| ~')'~ | **~brackets~** has no key **~')'~**, so it is a closing one. **~pop~** takes out **~'('~**; **~brackets['(']~** is **~')'~** — a match | ~['[']~ |
| ~']'~ | a closing one. **~pop~** takes out **~'['~**; **~brackets['[']~** is **~']'~** — a match | ~[]~ |

The string is over and **~stack~** is empty: every opened bracket has been closed, so the function returns **~_true_~**.

In the string **~'[(])'~**, at the third step **~pop~** takes out **~'('~**, but **~']'~** has arrived — no match, and the function returns **~_false_~** at once. If a closing bracket arrives while **~stack~** is empty, **~pop~** returns ~_undefined_~, **~brackets[undefined]~** is ~_undefined_~ too, and the result is **~_false_~** again. And if something is left in **~stack~** after the loop, some bracket was never closed.

___

### ![ico-25 cap] arguments⟪arguments⟫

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

^^At each iteration, the next element of the iterable object _arguments_ is printed to the console^^

___

### ![ico-25 icon] Interrupting a loop⟪Interrupting_a_loop⟫

You can interrupt the execution of a loop before it finishes. To do this, you can use the **~_break_~** statement.
In the following example, we show how an infinite loop is terminated from within by the **~_break_~** statement. Without the **~_break_~** statement, this loop would be infinite, as a new element is added to the array on every iteration. The **~_break_~** statement terminates the loop when the condition is met that the pseudo-random number generated by the **~_Math.random()_~** function is greater than 0.5.

◘◘ ![ico-25 cap] **6** ◘◘

~~~js
var numbers = [Math.random()]

for (var number of numbers) {
  var newNumber = Math.random()
  if (newNumber > .5) break
  numbers.push(newNumber)
}
~~~

^^Note that **~for...of~** also sees the elements added to the array while it is being iterated. Each time the engine takes the next element, it checks the current length of the array. That is why without **_break_** the loop would never end. And how many iterations there will actually be cannot be told in advance: **Math.random()** decides that.^^

___

To avoid interrupting the loop whilst skipping the current iteration, you can use the **~_continue_~** statement. More precisely, all the lines in the loop body following the **~_continue_~** statement will not be executed, and the loop will proceed to the next iteration.

◘◘ ![ico-25 cap] **7** ◘◘

~~~js
var cities = [
  { name: 'Kyiv', country: 'Ukraine'},
  { name: 'Lviv', country: 'Ukraine'},
  { name: 'Kharkiv', country: 'Ukraine'},
  { name: 'Odesa', country: 'Ukraine'},
  { name: 'Montréal', country: 'Canada'},
  { name: 'Copenhagen', country: 'Denmark'},
  { name: 'Vienna', country: 'Austria'},
  { name: 'London', country: 'United Kingdom'}
]

for (var city of cities) {
  if (city.country !== 'Ukraine') continue
  console.log(city.name)
}
~~~

the following elements will be printed to the console

~~~console
Kyiv
Lviv
Kharkiv
Odesa
~~~

___

The same trick comes in handy for collecting the elements you need into a new array. After running the code

◘◘ ![ico-25 cap] **8** ◘◘

~~~js
var ukrainian = []

for (var city of cities) {
  if (city.country !== 'Ukraine') continue
  ukrainian.push(city.name)
}
~~~

the array **~ukrainian~** holds only the cities of Ukraine:

~~~demo
> console.log(ukrainian)
< ► (4) ['Kyiv', 'Lviv', 'Kharkiv', 'Odesa']
~~~

Thus, using the **~_continue_~** operator, we terminate the current iteration of the loop, whilst using the **~_break_~** operator, we terminate the execution of the loop.

___

## ![ico-25 icon] for...in⟪for...in⟫

This statement, however, does precisely what the **~for...of~** statement does not do

It iterates over objects (_more precisely, the enumerable properties of objects_)

^^![ico-20 warn] Besides the object’s own properties, **~for...in~** also goes through the enumerable properties inherited from its prototype. What that means is covered in the lesson [“JS inheritance model”](page/inheritance-model).^^

Let’s return to the example that ended in an error, but this time, instead of the **~for...of~** operator, we’ll use the **~for...in~** operator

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

The console will display the names of the object’s properties: _~name~_, _~animal~_ and _~age~_

~~~console
name
animal
age
~~~

If we tweak the code inside the loop slightly:

~~~js
for (var propName in begemot) {
  console.log(begemot[propName])
}
~~~

then we’ll see the values of the **_~begemot~_**’s properties in the console:

~~~console
Begemot
true
3
~~~

Let’s print both the property name and its value to the console:

~~~js
for (var propName in begemot) {
  console.log(propName, ':', begemot[propName])
}
~~~

Now the console will show:

~~~console
name : Begemot
animal : true
age : 3
~~~

___

### ![ico-20 icon] for...in with arrays⟪for...in_with_arrays⟫

Array elements are simply enumerable properties whose names are integers; otherwise, they are identical to object properties.

^^![ico-25 warn] However, it is not recommended to iterate over arrays using the ~for...in~ operator: it returns indices as strings (**~'0'~**, rather than **~0~**), and in addition to the elements, it also iterates over all other enumerable properties of the array (see the example at the end of the lesson)^^

◘◘ ![ico-25 cap] **10** ◘◘

~~~js
var iterated = [7, 8, 9]

for (var index in iterated) {
  console.log(index, ':', iterated[index])
}
~~~

We'll see in the console:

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

### ![ico-20 icon] for...in with strings⟪for...in_with_strings⟫

◘◘ ![ico-25 cap] **11** ◘◘

~~~js
var city = 'Kyiv'
for (var index in city) {
  console.log(index, ' : ', city[index])
}
~~~

We'll see in the console:

~~~console
0  :  K
1  :  y
2  :  i
3  :  v
~~~

___

### ![ico-20 icon] Order of output for object keys⟪Order_of_output_for_object_keys⟫

•••• warn
The **_for...in_** loop does not iterate over an object’s keys in exactly the order in which you wrote them. In the _ECMAScript_ standard (from **ES6/ES2015** onwards, and for **_for...in_** strictly defined in **ES2020**), a strict key sorting algorithm called _OrdinaryOwnPropertyKeys_ applies.
••••

| Integer keys (Array Indexes) — strings which, when converted to a non-negative integer and back to a string, produce the exact same string (~'0'~, ~'1'~, ~'42'~, ~'100'~). | they always appear at the very top and are sorted in ascending order, regardless of where you’ve entered them |
| All other string keys are ordinary names (~'name'~, ~'age'~), negative numbers (~'-1'~), decimal numbers (~'1.5'~) and numbers with leading zeros (~'01'~) | strictly in the order in which they are added to the object |

◘◘ ![ico-25 cap] **12** ◘◘

~~~js
var codes = {
  380: 'Ukraine',
  44: 'United Kingdom',
  1: 'Canada',
  45: 'Denmark',
  43: 'Austria'
}

for (var code in codes) {
  console.log(code, codes[code])
}
~~~

~~~console
1 Canada
43 Austria
44 United Kingdom
45 Denmark
380 Ukraine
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

### ![ico-25 cap] continue⟪continue⟫

Let’s see how the **~_continue_~** statement works with the ~for...in~ loop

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

The following will be displayed in the console:

~~~console
title
text
likes
~~~

**~_continue_~** skipped only the property **~draft~**, and the iteration went on

___

### ![ico-25 cap] break⟪break⟫

When using the **~_break_~** operator, however,

◘◘ ![ico-25 cap] **15** ◘◘

~~~js
for (var prop in article) {
  if (prop === 'draft') break
  console.log(prop)
}
~~~

only **~title~** will appear in the console,

i.e. **~_break_~** ends the loop as soon as the engine reaches the property **~draft~**

___

## ![ico-25 icon] The ‘sparse array’ paradox⟪The_‘sparse_array’_paradox⟫

Let’s create an array of length 4, containing only two elements: the first and the last, and see how the **~for...of~** and **~for...in~** loops behave when iterating over such an array.
^^(**console.group** and **console.groupEnd** simply gather the output lines into a named group, so that the console shows which loop printed what.)^^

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

The **~for...of~** loop faithfully iterates through the entire length of the array (~_length_ === 4~), returning ~_undefined_~ at empty positions, whilst the **~for...in~** operator treats the array as a normal object and sees only the keys that actually exist (~'0'~ and ~'3'~).

~~~demo
> console.log(arr)
< (4) ['first', empty × 2, 'last']
~~~

___

## ![ico-25 icon] for...of vs for...in⟪for...of_vs_for...in⟫

Let’s have a bit more fun with the array

◘◘ ![ico-25 cap] **17** ◘◘

~~~js
var cities = [
  'Kyiv',
  'Lviv',
  'Kharkiv',
  'Odesa',
  'Montréal',
  'Copenhagen',
  'Vienna',
  'London'
]
~~~

This is an array; it’s iterable, and we can iterate through it using the ~for...of~ operator (elements) just as successfully as using the ~for...in~ operator (indices)

So what’s the difference?

Let’s remember that every array has a property ~length~...

And since it has a property, does that mean it’s sort of… an object?

Let’s try this little trick: let’s add a property called **_whereYouLive_** to the **cities** array

Adding a property couldn’t be simpler – we’ll use the standard assignment operator:

~~~js
cities.whereYouLive = 'Paris'
~~~

Let’s print the **~cities~** array to the console

~~~js
console.log(cities)
~~~

and we’ll see:

~~~console
▼ (8) ["Kyiv", "Lviv", "Kharkiv", "Odesa", "Montréal", "Copenhagen", "Vienna", "London"...]
    0: "Kyiv"
    1: "Lviv"
    2: "Kharkiv"
    3: "Odesa"
    4: "Montréal"
    5: "Copenhagen"
    6: "Vienna"
    7: "London"
    whereYouLive: "Paris"
    length: 8
  ► [[Prototype]]: Array(0)
~~~

Now let’s see how the ~for...of~ and ~for...in~ operators behave

Let’s start with the **~for...of~** operator

~~~js
for (var city of cities) {
  console.log(city)
}
~~~

We'll see in the console:

~~~console
Kyiv
Lviv
Kharkiv
Odesa
Montréal
Copenhagen
Vienna
London
~~~

Now let’s use the **~for ... in~** operator

~~~js
for (var key in cities) {
  console.log(cities[key])
}
~~~

We'll see in the console:

~~~console
Kyiv
Lviv
Kharkiv
Odesa
Montréal
Copenhagen
Vienna
London
Paris
~~~

The property _~cities.length~_ still returns **~8~**, but in the list of cities obtained using the operator **~for ... in~**, we see nine cities.

Using the element’s index, we can only retrieve one of the eight elements in the array; however, to retrieve the value of the **~whereYouLive~** property, we need to pass the key’s value (the string '~whereYouLive~') in square brackets:

~~~demo
> cities['whereYouLive']
< 'Paris'
~~~

___

## ![ico-25 icon] Which one to choose⟪Which_one_to_choose⟫

|   | **~for...of~** | **~for...in~** | **~for (;;)~** |
| what goes into the variable | the value of an element | a property name (a string) | a counter we control ourselves |
| array | ✓ | not recommended | ✓ when the index is needed |
| string | ✓ | indexes of the characters | ✓ |
| ordinary object | **^^_TypeError_^^** | ✓ | — |
| properties added to an array | does not see them | sees them | does not see them |

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
var prices = [10, 20, 30]

for (var price of prices) {
  price = price * 2
}

console.log(prices)
~~~

- [20, 40, 60]
= Incorrect. At each iteration the engine puts the value of the next element into the variable **price**. It is the value in the variable that gets doubled; the array itself stays as it was.

+ [10, 20, 30]
= That’s right! The variable **price** receives the value of an element, not the element itself. The engine writes the new value into **price**, and the array **prices** does not change.

- [10, 20, 30, 20, 40, 60]
= Incorrect. The assignment **price = price * 2** adds nothing to the array: it changes only the variable **price**.

- TypeError
= Incorrect. An array is iterable, so **for...of** goes through it without errors.

? What will the console print?

~~~js
var letters = ['a', 'b', 'c']

for (var i in letters) {
  console.log(i + 1)
}
~~~

- 1 2 3
= Incorrect. That would be so if **i** held a number. But **for...in** goes through property names, and a property name is always a string.

+ 01 11 21
= That’s right! The engine puts the property names of the array into **i** — the strings **'0'**, **'1'**, **'2'**. A string plus a number is concatenation: **'0' + 1** gives **'01'**.

- a1 b1 c1
= Incorrect. It is **for...of** that goes through the values of the elements. **for...in** gives the property names, that is, the indexes.

- 0 1 2
= Incorrect. The 1 has not gone anywhere: the engine has glued it to the index string.

? What will the console print?

~~~js
var user = { name: 'Ann', age: 20 }

for (var value of user) {
  console.log(value)
}
~~~

- Ann 20
= Incorrect. **for...of** would go through the values if the object were iterable. But an ordinary object is not.

- name age
= Incorrect. Property names are what **for...in** goes through, and here we have **for...of**.

+ TypeError: user is not iterable
= That’s right! An ordinary object has no iterator, so the engine has nobody to ask for “the next element”, and it throws a **TypeError**.

- nothing, and no error either
= Incorrect. The engine does not skip such a loop silently: it stops with an error.

? What will the console print?

~~~js
var marks = { b: 1, 10: 2, a: 3, 2: 4 }
var keys = ''

for (var key in marks) {
  keys += key + ' '
}

console.log(keys)
~~~

- b 10 a 2
= Incorrect. That would be so if the engine went through the properties strictly in the order they were created. But it puts the properties named with numbers first.

+ 2 10 b a
= That’s right! First the engine goes through the properties whose names are whole numbers, in ascending order: **2**, **10**. Then the rest, in the order they were created: **b**, **a**.

- 10 2 b a
= Incorrect. The number names do come first, but in ascending numeric order: **2** is less than **10**.

- a b 2 10
= Incorrect. The engine does not sort string names alphabetically: they come in the order of creation, and after the numbers.

? What will the console print?

~~~js
var total = 0

for (var n of [3, -1, 4, 0, 5]) {
  if (n < 0) continue
  if (n === 0) break
  total += n
}

console.log(total)
~~~

- 12
= Incorrect. 12 is the sum of all the positive numbers. But **break** fires on the zero, and the loop never gets to **5**.

+ 7
= That’s right! **3** is added. On **-1**, **continue** fires and the engine takes the next element at once. **4** is added. On **0**, **break** fires and the loop ends: 3 + 4 = 7.

- 2
= Incorrect. **continue** does not subtract **-1**, it skips it: on that iteration the engine never reaches the line **total += n**.

- 3
= Incorrect. **continue** does not stop the loop: it ends only the current iteration.

? Which of these can a **for...of** loop go through without an error: the array **[1, 2, 3]**, the string **'abc'**, the object **{ a: 1, b: 2 }**, the number **123**?

- the array only
= Incorrect. A string is iterable too: the engine hands out its characters one after another.

+ the array and the string
= That’s right! An array and a string are iterable: the engine hands out the elements of the array in the order of their indexes and the characters of the string one after another. An ordinary object and a number are not iterable: on them the engine throws a **TypeError**.

- the array, the string and the object
= Incorrect. An ordinary object is not iterable. Its properties are what **for...in** goes through.

- all four
= Incorrect. Neither the object nor the number is iterable. On the number, for example, the engine throws **TypeError: 123 is not iterable**.

? What will the console print?

~~~js
var nums = [1, 2]
nums.extra = 3

var a = 0, b = 0

for (var x of nums) a++
for (var k in nums) b++

console.log(a, b, nums.length)
~~~

- 3 3 3
= Incorrect. The property **extra** is not an element of the array: **length** does not count it, and **for...of** does not see it.

+ 2 3 2
= That’s right! **for...of** goes through the elements only — there are two. **for...in** goes through all enumerable properties, **extra** included — there are three. And **length** counts the elements only: 2.

- 2 2 2
= Incorrect. **for...in** also sees the added property **extra**, so **b** is 3.

- 3 3 2
= Incorrect. **for...of** goes through the elements of the array only; it does not see the property **extra**.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The script should print how many pieces of fruit there are in the basket, but the engine stops with an error. Repair the loop.
var cart = { apples: 3, pears: 5, plums: 2 }
var total = 0

for (var item of cart) {
  total += item
}

console.log(total)
???
? 4 | the console shows the total: 10
OUTPUT[0] === '10'

? 2 | the properties are gone through with for...in
/for\s*\(\s*(var|let|const)\s+\w+\s+in\s+cart\b/.test(SOURCE)

? 2 | the total is counted by the loop, not typed in
!/\b10\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ We need the first frosty temperature in the list — the first negative number. Right now the script prints the wrong one. Repair it so that it prints the first one and stops going through the list as soon as it has found it.
var temperatures = [3, 5, -2, 4, -7, 1]
var firstFrost

for (var t of temperatures) {
  if (t < 0) firstFrost = t
}

console.log(firstFrost)
???
? 4 | the first negative temperature is printed: -2
OUTPUT[0] === '-2' && !/log\(\s*-\s*2\s*\)/.test(SOURCE)

? 3 | the loop stops at the find
/\bbreak\b/.test(SOURCE)

? 1 | the list is still gone through with for...of
/for\s*\(\s*(var|let|const)\s+\w+\s+of\s+temperatures\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ The function **~isBalanced~** checks whether the round brackets are placed correctly. The counter **~depth~** shows how many brackets are open and not yet closed. But the function takes the string **~'())('~** for a correct one, although a closing bracket there comes before its opening one. Repair it.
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
? 2 | correct strings still pass
isBalanced('(()())') === true && isBalanced('') === true && isBalanced('(a(b)c)') === true

? 4 | a closing bracket with no pair gives false at once
isBalanced('())(') === false && isBalanced(')(') === false && isBalanced('())') === false

? 2 | an unclosed bracket gives false too
isBalanced('(()') === false && isBalanced('(') === false

? 1 | the string is gone through with for...of
/for\s*\(\s*(var|let|const)\s+\w+\s+of\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ Print, separated by commas, only the skills set to **_~true~_**: **~html, css, git~**. Right now all of them are printed, with a stray space at the end.
var skills = { html: true, css: true, react: false, node: false, git: true }
var list = ''

for (var skill in skills) {
  list += skill + ' '
}

console.log(list)
???
? 4 | exactly html, css, git is printed
OUTPUT[0] === 'html, css, git'

? 2 | the skills are gone through with for...in
/\bin\s+skills\b/.test(SOURCE)

? 2 | the line is built by the loop, not typed in
!/['"`]html, css, git['"`]/.test(SOURCE)
♠♠♠♠

___

[![ico-30 hw] Quiz](quiz/for-in-for-of)
