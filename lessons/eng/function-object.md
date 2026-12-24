# ![ico-30 study] Invocable object⟪Invocable_object⟫

•••• none
If you look at a _function declaration_ or a _function expression_, a function appears, on the surface, to be simply a block of code — a collection of instructions enclosed in curly brackets. It is a sort of ‘sleeping agent’ that bides its time and only becomes active when called.

In many programming languages, functions are structured exactly like this: they are merely passive chunks of instructions in memory that can be accessed by name. However, in JavaScript, things are much more interesting. In JS, functions are not merely executors; the entire universe of the language rests upon them.

••••

☼☼☼ Funcs are our jam! ☼☼☼

•••• none

Therefore, in our case, a function exists as a real entity regardless of whether it has been called or not: for a _function declaration_, the engine creates it even before the first line of code is executed, and for a _function expression_, it creates it the moment it reaches that line. And most importantly, the engine creates it not as a faceless set of instructions, but as a fully-fledged object which, even in its ‘dormant’ state, already has its own properties, methods and even hidden capabilities.

That is why, in the language specification, a function is defined as a **callable object**.
••••

☼☼☼ Function is a superhero ☼☼☼

A function is an object with a superpower: it can be called.
^^![ico-25 warn] Try calling an array — the engine takes offence and says **_TypeError_**.^^
___

## ![ico-25 icon] The function object⟪The_function_object⟫

How can you be sure that a function in JavaScript isn’t just a passive chunk of code enclosed in curly brackets, but a proper object? All you need to do is take a look inside this ‘sleeping agent’ before it is called. To do this, you need to use the **~console.dir~** command, as **~console.log~** will simply output the code snippet itself, rather than the object.

~~~js
console.log(function sample () {})
~~~

~~~console
ƒ sample () {}
~~~

~~~js
console.dir(function sample () {})
~~~

~~~console
▼ ƒ sample()
    arguments: null
    caller: null
    length: 0
    name: "sample"
  ▼ prototype:
      ► constructor: ƒ sample()
      ► [[Prototype]]: Object
  ► [[Prototype]]: ƒ ()
~~~

### ![ico-20 icon] Built-in properties⟪Built-in_properties⟫

As soon as the engine creates a function object, it automatically populates it with utility properties, which can be accessed via the dot notation, just like any ordinary object:

![ico-20 green_ok] **~name~** — the agent’s name. If the function is declared with a name, that name is stored here. Even if you have created an anonymous expression and assigned it to a variable (~var agent = function() {}~), the engine will automatically populate the object’s properties with the variable name '**~_agent_~**'.
![ico-20 green_ok]• **~length~** — the number of parameters. This is the number of expected arguments specified in parentheses when the function is declared.

◘◘![ico-25 cap] **1**◘◘

~~~js
function calc (num1, num2, num3) {
  return (num1 + num2) / num3
}
~~~

~~~demo
> calc.name
< 'calc'
> calc.length
< 3
> typeof calc
< 'function'
~~~

Notice: **~_typeof_~** answers **~'function'~**, not **~'object'~**. The engine puts objects that can be called in a group of their own. But that doesn’t stop a function from being an object.

___

### ![ico-20 icon] Own properties⟪Own_properties⟫

Just like any other object, a function can have properties added to it. Let’s say that function **~calc~** stores all the numbers passed to it when it is called in its own property **~_history_~**, and the sum of all the numbers ever passed to it in the property **~_sum_~**:

◘◘![ico-25 cap] **2**◘◘

~~~js
function calc (num) {
  if (!calc.history) calc.history = []
  if (!calc.sum) calc.sum = 0
  if (typeof num === 'number') {
    calc.history.push(num)
    calc.sum += num
  }
  return calc.sum
}
~~~

~~~demo
> calc(5)
< 5
> calc(2)
< 7
> calc(8)
< 15
> calc(4)
< 19
~~~

~~~js
console.dir(calc)
~~~

~~~console
ƒ calc(num)
  ► history: (4) [5, 2, 8, 4]
    sum: 19
    length: 1
    name: "calc"
  ► prototype: {}
    arguments: null
    caller: null
  ► [[Prototype]]: ƒ ()
~~~

![ico-25 warn] ^^_arguments_ and **~caller~** with the value _null_ are leftovers from old versions of the language; there’s no need to use them.^^

Why not count in a variable inside the function? Because such a variable lives only while the function is running. The next call starts from a clean sheet — the count is lost. A property, though, sits in the function object itself and doesn’t go anywhere. So a function can collect the results of its work in a property:

◘◘![ico-25 cap] **3**◘◘

~~~js
function logging (message) {
  if (!logging.log) logging.log = {}
  var timestamp = Date.now()
  logging.log[timestamp] = message
  return logging.log
}
~~~

^^A function with a diary of its own. Unlike us, it writes down everything and embellishes nothing.^^

~~~demo
> logging('Server error')
< ► {1797933410698: 'Server error'}
> logging('Data not saved')
< ► {1797933410698: 'Server error', 1797933429379: 'Data not saved'}
> logging('Failed to load data')
< ► {1797933410698: 'Server error', 1797933429379: 'Data not saved', 1797933454978: 'Failed to load data'}
~~~

___

### ![ico-20 icon] prototype⟪prototype⟫

@@@@

![ico-20 pin] **~_prototype_~** is an ordinary property of the function object: you can see it in **~console.dir~**, and you can read it with a dot. When the engine creates the object of a function declared with **~_function_~**, it straight away creates one more object and writes a reference to it into **~_prototype_~**. That object has one property, **~_constructor_~**, and it holds a reference back to the function itself.

![](slogans/function-balls.svg)

@@@@

Let’s check it on the **~logging~** function from example 3:

~~~demo
> logging.prototype
< ► {constructor: ƒ}
> logging.prototype.constructor === logging
< true
~~~

For now this object just sits there doing nothing. Why the engine creates it, we’ll learn in the lessons on prototypal inheritance.

![ico-20 warn] Don’t mix up **~_prototype_~** and ~_[[Prototype]]_~. Double square brackets mark hidden properties: the engine keeps them for itself, you can’t read them with a dot, you can only see them in the console. We’ll meet more hidden properties like these in this lesson.

@@@@

![](slogans/reference-is-a-lockpick.svg)
![ico-20 pin] ~_[[Prototype]]_~ is a hidden reference to the object from which a function gets the properties and methods that all functions share. There is one such object for all functions: **~Function.prototype~**, that is, the **~_prototype_~** of the built-in function **~Function~**. More on this in the prototype lessons.

@@@@

___

### ![ico-20 icon] First-class object⟪First-class_object⟫

••••
In any programming language, an entity (a number, a string, an array or a function) is considered a first-class object if it is permitted to perform three basic operations on it:
![ico-20 green-ok] Assign it to a variable and store it in data structures
![ico-20 green-ok] Pass it as an argument to another function
![ico-20 green-ok] Return it as the result of another function
••••

Two facts follow naturally from the fact that a function is an object:
![ico-20 warn] A function is a **^^reference data type^^**, i.e. it is passed by reference.
![ico-20 warn] A function can be used as a data object, just like any other object. For example, it can be passed as an argument to another function, or returned from another function as a result; it can be used in calculations (^^later we shall look at the **~_valueOf()_~** method, which allows us to control the type conversion of any object^^); it can act as the call context for another function (we shall discuss the call context later).

In the following example, we will show that a function can be stored in a data structure (although the built-in **~Math~** object already proves this). Let’s create an array of functions called **~funcs~**:

◘◘![ico-25 cap] **4**◘◘

~~~js
var funcs = [
  function (title, message) {
    console.log(`${title}: ${message}`)
  },
  function (dozens) {
    if (typeof dozens !== 'number') return 0
    return Math.round(Math.random() * dozens)
  },
  function (num) {
    if (typeof num !== 'number') return 0
    var result = 1
    for (var n = 1; n <= num; n++) {
      result *= n
    }
    return result
  }
]
~~~

~~~demo
> funcs[0].name
< ''
> funcs[0].length
< 2
> funcs[2](5)
< 120
> funcs[2](7)
< 5040
> funcs[0]('Error', 'Access denied.')
< Error: Access denied.
~~~

~~~js
console.log(funcs)
~~~

~~~console
▼ (3) [ƒ, ƒ, ƒ]
  ► 0: ƒ (title, message)
  ► 1: ƒ (dozens)
  ► 2: ƒ (num)
    length: 3
  ► [[Prototype]]: Array(0)
~~~

~~~demo
> funcs.pop()(5)
< 120
~~~

~~~js
var factorial = funcs[2]
~~~

~~~demo
> factorial(5)
< 120
~~~

___

Now let’s show that a function can return a function as the result of its operation. To do this, we’ll make some changes to the array of functions **~funcs~**, by giving each function a name, and declare a function **~select~**, which searches the array for a function by the specified name and returns it if found; otherwise, it returns an empty function (we do this deliberately so that the **~select~** function always returns a function):

◘◘![ico-25 cap] **5**◘◘

~~~js
var funcs = [
  function showMessage (title, message) {
    console.log(`${title}: ${message}`)
  },
  function getRandom (dozens) {
    if (typeof dozens !== 'number') return 0
    return Math.round(Math.random() * dozens)
  },
  function factorial (num) {
    if (typeof num !== 'number') return 0
    var result = 1
    for (var n = 1; n <= num; n++) {
      result *= n
    }
    return result
  }
]

function select (name) {
  for (var func of funcs) {
    if (func.name === name) return func
  }
  return function () {}
}
~~~

~~~demo
> select('sum')
< ƒ () {}
> select('factorial')(5)
< 120
> select('showMessage')('System', 'Success!')
< System: Success!
~~~

___

In the following example, we will show that a function can be passed as an argument to another function:

◘◘![ico-25 cap] **6**◘◘

~~~js
function execute (func, arg1, arg2, arg3) {
  if (typeof func !== 'function') return null
  if (!func.calls) func.calls = 0
  func.calls++
  return func(arg1, arg2, arg3)
}
~~~

~~~demo
> execute(funcs[2], 5)
< 120
> execute(funcs[2], 4)
< 24
> funcs[2].calls
< 2
~~~

___

## ![ico-25 icon] The arguments object⟪The_arguments_object⟫

When a function is declared, its signature may list formal parameters, i.e. the names of the variables the function expects to receive at the moment of the call.

When a function is called, it receives arguments, i.e. the values for the formal parameters. However, the number of arguments passed doesn’t have to match the number of formal parameters at all.

For example, this code won’t throw an exception:

◘◘![ico-25 cap] **7**◘◘

~~~js
function betta (arg) {
  console.log(arg)
}
~~~

~~~demo
> betta(5, 4, 9, 7)
< 5
< undefined
~~~

even though the number of arguments clearly exceeds the number of the function’s formal parameters.

What’s more, the engine pays close attention to what a function receives at the moment of the call: it doesn’t throw the “extra” arguments away but keeps everything the function received at the moment of the call in a specially created ~_arguments_~ object.

The ~_arguments_~ object is not an array, but it is an array-like object in which the arguments have ordinal indexes, and their order matches the order in which they were passed:

◘◘![ico-25 cap] **8**◘◘

~~~js
function sum () {
  var total = 0
  for (var i = 0; i < arguments.length; i++) {
    total += arguments[i]
  }
  return total
}
~~~

~~~demo
> sum(1, 2, 3, 4)
< 10
> sum()
< 0
~~~

Don’t mix up the two **~length~**s. **~pair.length~** is how many parameters are written in the function’s declaration. **~arguments.length~** is how many arguments were passed in this call.

◘◘![ico-25 cap] **9**◘◘

~~~js
function pair (a, b) {
  return arguments.length
}
~~~

~~~demo
> pair.length
< 2
> pair(1, 2, 3)
< 3
> pair(1)
< 1
~~~

![ico-20 warn] ~_arguments_~ only looks like an array: it has indexes and **~length~**. But it isn’t an array, and it has no array methods. The engine looks for the method **~pop~** in it, doesn’t find it, gets ~_undefined_~ — and ~_undefined_~ can’t be called:

◘◘![ico-25 cap] **10**◘◘

~~~js
function last () {
  return arguments.pop()
}
~~~

~~~demo
> last(1, 2, 3)
! TypeError: arguments.pop is not a function
~~~

The method **~Array.from~** ◇◇ES6 (2015)◇◇ makes a real array out of it: it takes an array-like object and returns a new array with the same elements.

◘◘![ico-25 cap] **11**◘◘

~~~js
function last () {
  return Array.from(arguments).pop()
}
~~~

~~~demo
> last(1, 2, 3)
< 3
~~~

^^In old code you’ll come across **~arguments.callee~**, a reference to the function that is running right now. Nobody uses it today: a function has a name and refers to itself by it, like **~greet~** and **~factorial~** above.^^

___

## ![ico-25 icon] The call context and this⟪The_call_context_and_this⟫

In the lesson [Methods](page/methods) we found out that if an object and a dot stand before a function’s name in a call, that object is its owner. If they don’t, the owner is the global object **~window~**.

Picture an ambulance ![ico-30 ambulance]. It is called out to one street, then to another. A dispatcher takes the call and always asks: what has happened — a car crash, a heart attack, a high temperature; how old the patient is, whether they have a chronic illness; and, of course, the address. So the crew sets off already knowing where it is going and what is waiting for it there. The object a function was called on is its call address, or **call context**.

Notice: the crew isn’t given the flat itself — you can’t load a flat into a car, it is somewhere else. The crew is given the **address**, that is, a reference to the flat. In the same way a function gets not the call object itself but a **reference** to it.

And everything the crew brings along — the medicine case, the tools, the skills — is the **execution context**. More on it in the next section.

![](illustrations/ambulance.svg)

That reference is the keyword ~_this_~. Inside a function, ~_this_~ is a reference to the object it was called on:

◘◘![ico-25 cap] **12**◘◘

~~~js
var flat = {
  address: 'Khreshchatyk, 1',
  floor: 5,
  emergency: function () {
    return 'Going to ' + this.address + ', floor ' + this.floor
  }
}
~~~

~~~demo
> flat.emergency()
< 'Going to Khreshchatyk, 1, floor 5'
~~~

How the engine reads **~flat.emergency()~**: it finds the variable **~flat~**, the property **~emergency~** in the object, sees a function in it and calls it. **~flat~** stands before the dot — so in this call ~_this_~ is **~flat~**. And when the engine gets to **~this.address~**, it takes the address from **~flat~**.

^^Without _this_, the ambulance would know everything about medicine and nothing about where to go.^^

One ambulance goes to different addresses, and one function can work on different objects. ~_this_~ is each time whoever stands before the dot. Even a function can stand before the dot: it’s an object too, after all.

◘◘![ico-25 cap] **13**◘◘

~~~js
function whoIsThis () {
  return this
}
~~~

~~~demo
> whoIsThis() === window
< true
> var cat = { name: 'Tom', whoIsThis: whoIsThis }
< undefined
> cat.whoIsThis() === cat
< true
> function dog () {}
< undefined
> dog.whoIsThis = whoIsThis; dog.whoIsThis() === dog
< true
~~~

![ico-20 warn] No object and dot before the name — ~_this_~ is **~window~**. Even when the function is called inside a method:

◘◘![ico-25 cap] **14**◘◘

~~~js
var human = {
  name: 'Ivan',
  say: function () {
    function inner () {
      return this
    }
    return inner()
  }
}
~~~

~~~demo
> human.say() === window
< true
~~~

The method **~say~** is called like this: **~human.say()~**. **~human~** is before the dot, and in the call of **~say~**, ~_this_~ is **~human~**. But **~inner~** is called just by name: **~inner()~**. No object and no dot before it — so in the call of **~inner~**, ~_this_~ is **~window~**. Where the call is written doesn’t matter. All that matters is what stands before the dot.

___

## ![ico-25 icon] Scope⟪Scope⟫

Picture a big room. An observer with a phone sits in it. Inside the big room there are two small ones. Alex the boy lives in one, Alex the girl in the other. Each room has a phone of its own, with its own number.

The walls of the small rooms are tinted glass, like car windows: from inside you see everything outside, but from outside you can’t see what is inside. The observer can’t see either Alex. To find out who Alex is, the observer dials a room’s number. And in each room a different Alex answers.

![](illustrations/alex-rooms.svg)

Now the same thing in code. The large ‘room’ is a global object. The small ‘rooms’ are the functions **~roomA~** and **~roomB~**. The observer’s telephone is the function **~getAlex~**, declared in the global object. It is passed the room number, **~“A”~** or **~“B”~**, and it calls the relevant room — invoking its function. The room responds via **~_return_~**: it returns the value of its **~alex~** variable.

◘◘![ico-25 cap] **15**◘◘

~~~js
function roomA () {
  var alex = 'boy'
  return alex
}
function roomB () {
  var alex = 'girl'
  return alex
}
function getAlex (room) {
  if (room === 'A') return roomA()
  if (room === 'B') return roomB()
}
~~~

~~~demo
> getAlex('A')
< 'boy'
> getAlex('B')
< 'girl'
> alex
! ReferenceError: alex is not defined
~~~

![ico-20 warn] When attempting to find the variable **~alex~** in the global object, a **^^_ReferenceError_^^** occurs: it isn’t there, and you can’t look into the small rooms from the outside.

In the demo below, you can follow the entire algorithm step by step. Select what you want to calculate and see where the engine looks for each name:

{{{scope-rooms.js}}}

___

### ![ico-20 icon] Scope chain⟪Scope_chain⟫

Functions can be nested within one another, like matryoshka dolls. Function B is declared within function A, and function C is declared within function B, and so on.

••••
All that is visible from the function’s ‘room’ is its _scope_: this comprises everything passed into the function (arguments), all variables and functions declared within the function, plus everything it can see from outside, right up to the global object. The engine always searches in the same way: first within itself, then in the ‘room’ outside, then further outside — and so on up to the ‘big room’ (the global object). This path from the inside out is called the _scope chain_. If what the engine is looking for is not found in the chain, a **_ReferenceError_** is thrown.
••••

![](illustrations/scope-nested.svg)

Here are four rooms, one inside another. Each has its own colour, its own resident and its own fruit on the shelf. The bubble above a resident shows which fruits they can reach: their own and all the ones outside. Green, in the biggest room, gets only the apple. Pink, in the smallest one, gets all four fruits. Now the same thing in code:

◘◘![ico-25 cap] **16**◘◘

~~~js
var apple = 'apple'

function blueRoom (arg) {
  var pear = 'pear'
  return arg === 'fruits' ? [apple, pear] : yellowRoom

  function yellowRoom (arg) {
    var orange = 'orange'
    return arg === 'fruits' ? [apple, pear, orange] : pinkRoom

    function pinkRoom () {
      var grapes = 'grapes'
      return [apple, pear, orange, grapes]
    }
  }
}
~~~

~~~demo
> blueRoom('fruits')
< (2) ['apple', 'pear']
> var yellow = blueRoom()
< undefined
> yellow('fruits')
< (3) ['apple', 'pear', 'orange']
> var pink = yellow()
< undefined
> pink()
< (4) ['apple', 'pear', 'orange', 'grapes']
> grapes
! ReferenceError: grapes is not defined
~~~

From the **~pinkRoom~** function, all the ‘fruits’ (the variables ~_apple_~, ~_pear_~, ~_orange_~, ~_grapes_~) are accessible via the scope chain. The function finds the variable ~_grapes_~ within itself; the variable ~_orange_~ is found one level out, in the function **~yellowRoom~**; and the variable ~_pear_~ is found another level out, in the function **~blueRoom~**. Finally, the function finds the variable ~_apple_~ in the global object. However, only the variable ~_apple_~ is visible in the global object; the other variables are inaccessible, as they are securely hidden within their respective functions. Any attempt to access one of these internal variables will result in a **^^_ReferenceError_^^** being thrown.

^^The moral: the deeper you sit, the more fruit you get.^^

A function can not only read what is outside but also put a new value there:

◘◘![ico-25 cap] **17**◘◘

~~~js
var sample = 1
function changeSample () {
  sample = 10
}
~~~

~~~demo
> changeSample()
< undefined
> sample
< 10
~~~

The line **~sample = 10~**: the engine looks for **~sample~** in the scope of **~changeSample~** — it isn’t there. It goes out along the chain, finds **~sample~** in the global scope and puts **~10~** there.

![ico-20 warn] And if the variable isn’t anywhere in the chain, the engine doesn’t complain. It quietly creates a new property of the global object **~window~**. One typo in a name — and **~window~** has a new property while your variable stays the same. So always declare your variables.

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/js/js_scope.asp)

___

### ![ico-20 icon] Encapsulation⟪Encapsulation⟫

•••• none
**Encapsulation** is the process of hiding data. In JavaScript, the most reliable mechanism for hiding data and protecting it from external interference is the **_function_**. There is no way to access variables declared within a function from outside unless the function itself provides a way to do so.
••••

☼☼☼ Funcs are our jam! ☼☼☼

The following simple example shows that the variables **~pin~** and **~sum~**, declared within the function **~_card_~**, are not accessible from outside; however, if you know the PIN, you can retrieve the value of the variable **~sum~**. This access is granted by the function itself, and it is read-only; in other words, you can find out the value of the variable **~sum~**, but you cannot change it.

◘◘![ico-25 cap] **18**◘◘

~~~js
function card (pincode) {
  var pin = '5555'
  var sum = 10000
  return pincode === pin ? sum : 'Invalid pin'
}
~~~

~~~demo
> card('4444')
< 'Invalid pin'
> card('5555')
< 10000
~~~

^^![ico-20 warn] In practice, we never assign a value to a variable directly in the code, as this creates a vulnerability: the code can be read, allowing the variable’s value to be discovered. Variable values are set in other ways, which we will look at later.^^

___

In the following example, the two functions: **~_askAlex_~** and **~_roomA_~** can see each other, but neither can see what is inside the other. Encapsulation works: the variable **~alex~** is within the scope of the function **~_roomA_~** and is not accessible from the function **~_askAlex_~**. Consequently, attempting to access the value of the variable from the **~_askAlex_~** function raises a **^^_ReferenceError_^^**, as the engine cannot find such a variable within the scope of the **~_askAlex_~** function.

◘◘![ico-25 cap] **19**◘◘

~~~js
function askAlex () {
  return alex
}
function roomA () {
  var alex = 'boy'
  return askAlex()
}
~~~

~~~demo
> roomA()
! ReferenceError: alex is not defined
~~~

To rectify the situation, we simply need to place the declaration of the **~_askAlex_~** function inside the **~_roomA_~** function. What happens then is that the variables declared inside the **~_roomA_~** function are now included in the scope chain of the **~_askAlex_~** function.

~~~js
function roomA () {
  var alex = 'boy'
  return askAlex()

  function askAlex () {
    return alex
  }
}
~~~

~~~demo
> roomA()
< 'boy'
~~~

Now **~askAlex~** is written inside **~roomA~**, and **~alex~** is outside it. The call works.

That’s why this kind of scope is called **lexical**: you can see it right in the text of the program. Look at which curly braces the function is written inside: it sees everything in those braces and in all the braces around them. But it can’t look into someone else’s braces, inside other functions. The engine remembers this place when it creates the function object.

___

### ![ico-20 icon] Lexical Environment⟪Lexical_Environment⟫

Each time a function is called, before the first line of its code is executed, the engine creates a **^^Lexical Environment^^**. A **^^Lexical Environment^^** consists of two parts.

![](illustrations/lexical-environment-parts-eng.svg)

![ico-25 green-ok] The **^^Environment Record^^** — the store of the names declared in this function and their values.

^^^[Environment Record]
• the function’s parameters (the passed arguments are already in them);
• the ~_arguments_~ object — all the arguments of the call;
• the variables declared inside with **~_var_~**;
• the functions declared inside with **~_function_~** (_function declaration_) — ready at once;
• ~_this_~ — a reference to the call context: the object the function was called on.
^^^

![ico-25 green-ok] ~_[[OuterEnv]]_~ — a hidden reference to the **^^Lexical Environment^^** the function is **declared** in. For a function declared inside another function, it is the **^^Lexical Environment^^** of the call of that outer function. For a function declared outside all functions, it is the global **^^Lexical Environment^^**. Not the one the function was called from.

^^^[[[OuterEnv]]]

Where does the engine get this reference? When it creates a function object, the engine writes into its hidden property ~_[[Environment]]_~ a reference to the **^^Lexical Environment^^** in which it creates the function. On every call of the function the engine creates a new **^^Lexical Environment^^** and writes the value of ~_[[Environment]]_~ into its ~_[[OuterEnv]]_~. Chrome shows the resulting chain in **~console.dir~** as ~_[[Scopes]]_~.

The engine creates a single global **^^Lexical Environment^^**, before the first line of the program runs. Its **^^Environment Record^^** is tied to the global object **~window~**: the **~_var_~** variables and the functions declared outside all functions go there. The ~_[[OuterEnv]]_~ of the global **^^Lexical Environment^^** is ~_null_~.

^^^

The **scope chain** is the sequence of **^^Lexical Environments^^** linked by their ~_[[OuterEnv]]_~ references: the **^^Lexical Environment^^** of the current call → the **^^Lexical Environment^^** of the call of the outer function → … → the global **^^Lexical Environment^^**. The engine looks for a name along this chain: in the **^^Environment Record^^** of the first **^^Lexical Environment^^**, then of the second, and so on. It reaches an ~_[[OuterEnv]]_~ equal to ~_null_~ without finding the name — **^^_ReferenceError_^^**.

![](illustrations/scope-chain-fruits-eng.svg)

The diagram shows the call **~pinkRoom()~** from the fruit example. The engine looks for the variable ~_apple_~. The **^^Environment Record^^** of the call **~pinkRoom()~** holds only ~_grapes_~. Along ~_[[OuterEnv]]_~ the engine moves to the **^^Lexical Environment^^** of the call **~yellowRoom()~**: ~_orange_~ is there. Then, again along ~_[[OuterEnv]]_~, to the **^^Lexical Environment^^** of the call **~blueRoom()~**: ~_pear_~ is there. Once more along ~_[[OuterEnv]]_~, to the global **^^Lexical Environment^^**: ~_apple_~ is found. Had it not been there either, there would be nowhere further to look: the ~_[[OuterEnv]]_~ of the global **^^Lexical Environment^^** is ~_null_~, and the engine would throw a **^^_ReferenceError_^^**.

![ico-20 warn] Four concepts that are easy to mix up:

| **^^Lexical Environment^^** | **^^Environment Record^^** + ~_[[OuterEnv]]_~ _(a structure in memory, one for each call)_ |
| Scope chain | nested **^^Lexical Environments^^** linked by ~_[[OuterEnv]]_~ references from the inside out: from the **^^Lexical Environment^^** of the current call to the global one |
| Scope | all the variables from the **^^Environment Record^^** of every **^^Lexical Environment^^** in the chain |
| Lexical scope | the rule by which the scope chain is built |

![](illustrations/scope-basket-eng.svg)

What if the same name is declared in several **^^Environment Records^^** of the chain? Let’s declare ~_apple_~ in **~yellowRoom~** as well: the global ~_apple_~ is a red apple, and the one in **~yellowRoom~** is green.

◘◘![ico-25 cap] **20**◘◘

~~~js
var apple = 'red apple'

function blueRoom () {
  var pear = 'pear'
  return yellowRoom

  function yellowRoom () {
    var orange = 'orange'
    var apple = 'green apple'
    return pinkRoom

    function pinkRoom () {
      var grapes = 'grapes'
      return [apple, pear, orange, grapes]
    }
  }
}
~~~

~~~demo
> var yellow = blueRoom()
< undefined
> var pink = yellow()
< undefined
> pink()
< (4) ['green apple', 'pear', 'orange', 'grapes']
> apple
< 'red apple'
~~~

![](illustrations/scope-nearest-eng.svg)

The engine looks for ~_apple_~ along the chain and stops at the first name it finds — in the **^^Environment Record^^** of the call **~yellowRoom()~**. It never reaches the global **^^Lexical Environment^^**. This is called **shadowing**: the nearer name hides the farther one. The global ~_apple_~ has not gone anywhere: in global code it is still ~'red apple'~.

![ico-20 warn] Every call of a function creates a new **^^Lexical Environment^^**. That is why the values of the variables of the previous call are not available in the next one. When a call is over, usually nothing references its **^^Lexical Environment^^**, and the garbage collector removes it. What happens when a reference remains is the next section.

___

### ![ico-20 icon] The effect of closure⟪The_effect_of_closure⟫

•••• warn
A closure is not an artificial construct, but a natural side-effect of the way three elements interact in JavaScript: lexical scope, functions as objects, and the garbage collector (memory cleaning).
••••

Normally the **^^Lexical Environment^^** of a function call exists while the call lasts: once the call is over, the garbage collector removes it together with all its variables.
However, in JavaScript, any function can be created in one place but stored or passed to another place to be executed. And this is where a side effect arises:
The call of the outer (parent) function is over, and its **^^Lexical Environment^^** should disappear from memory. But the inner (child) function declared in it lives on somewhere else in the application, and its ~_[[Environment]]_~ property still holds a reference to that **^^Lexical Environment^^**.
The garbage collector sees that the **^^Lexical Environment^^** of the parent call is still referenced and has no right to remove it. The whole chain above it stays in memory too: its ~_[[OuterEnv]]_~ leads to the **^^Lexical Environment^^** of the next outer function, and so on up to the global one. All of it lives as long as the child function does.
This effect — keeping access to the **^^Lexical Environment^^** of the parent function after its call is over — is called a **^^closure^^**.

![](illustrations/closure-eng.svg)

^^^[Closure]
^^According to the ECMAScript specification, a function retains a reference to the entire **Lexical Environment**; however, in practice, modern engines (V8, SpiderMonkey) apply optimisations and retain in memory only those variables that are actually used by nested functions.^^
^^^

The next example shows how a closure works in practice. The **~_initCard_~** function creates a bank card: it declares the variables **~pin~** and **~sum~** inside itself, and five functions to work with them. It returns an object holding references to only four of these functions:

◘◘![ico-25 cap] **21**◘◘

~~~js
function initCard () {
  var pin = '0000'
  var sum = 0

  function setPin () {
    pin = prompt('Set pincode for card:')
  }

  function showSum () {
    return testPin() ? sum : 0
  }

  function addMoney (cash) {
    sum += cash > 0 ? cash : 0
  }

  function testPin () {
    var test = prompt('Enter pincode:') === pin
    if (!test) console.error('Invalid pin')

    return test
  }

  function getMoney (cash) {
    if (!testPin()) return 0
    if (cash > sum || cash < 0) {
      console.error('Invalid sum')
      return 0
    }
    sum -= cash
    return cash
  }

  return {
    setPin: setPin,
    showSum: showSum,
    addMoney: addMoney,
    getMoney: getMoney
  }
}
~~~

~~~demo
> var card = initCard()
< undefined
> card.setPin()
< undefined
> card.showSum()
< 0
> card.addMoney(10000)
< undefined
> card.showSum()
< 10000
> card.getMoney(2000)
< 2000
> card.showSum()
< 8000
~~~

The call of **~_initCard_~** ended long ago, yet the variables **~pin~** and **~sum~** live on. The functions **~_setPin_~**, **~_showSum_~**, **~_addMoney_~** and **~_getMoney_~** are declared inside **~_initCard_~**, so the ~_[[Environment]]_~ property of each of them holds a reference to the **^^Lexical Environment^^** of that call. As long as the **~card~** object keeps references to these functions, the garbage collector can’t remove the **^^Lexical Environment^^** in whose **^^Environment Record^^** **~pin~** and **~sum~** live. Note that all four functions work with the same variables: the sum put in by **~_addMoney_~** is visible in **~_showSum_~** and goes down in **~_getMoney_~**.

If we log the **~card~** object to the console, we see only four methods. Neither the variables **~pin~** and **~sum~** nor the **~_testPin_~** function are in it:

~~~console
▼ {setPin: ƒ, showSum: ƒ, addMoney: ƒ, getMoney: ƒ}
  ► addMoney: ƒ addMoney(cash)
  ► getMoney: ƒ getMoney(cash)
  ► setPin: ƒ setPin()
  ► showSum: ƒ showSum()
  ► [[Prototype]]: Object
~~~

![ico-20 warn] There is no way to reach **~pin~** and **~sum~** from outside: they are not properties of the **~card~** object but names in the **^^Environment Record^^** of the **~_initCard_~** call. They can be changed only through the methods meant for it, i.e. closure and encapsulation work together. The **~_testPin_~** function didn’t get into the returned object at all, so it can be called only from inside — it is a helper function.

Every call of **~_initCard_~** creates a new **^^Lexical Environment^^**. So two cards made by two calls are independent: each has its own **~pin~** and **~sum~**.

___

## ![ico-25 icon] The execution context⟪The_execution_context⟫

While there is no call, the ambulance stands empty at the station. Nobody sits in it: the driver and the medics rest in the rest room. Medicines, instruments and devices aren’t kept in the car either — they could be stolen. It’s the same with a function nobody has called: there is only its code, and no execution context.

A call comes in — the crew gathers everything it will need, loads it into the car, gets in itself, and only then sets off. This loading is the **execution context**. The engine puts one together for every call of a function — **before** it runs the first line of its code.

![](illustrations/ambulance-context-eng.svg)

What the engine loads into the car:

![ico-20 green-ok] **the crew with its skills** — what the function can do: its code;
![ico-20 green-ok] **a locker for the function’s own things**. It is shut to everyone outside: no other code, and not we from the console, can look into it or put anything in. It has three shelves:
**shelf 1** — what is needed for this very call: the arguments. A child and an old man need different drugs; so do a heart attack and an allergic shock. The arguments go into the parameters, and all of them together into ~_arguments_~;
**shelf 2** — its own medicines, instruments and devices, what the crew works with: the variables and functions declared inside the function with **~_var_~** and **~_function_~**;
**shelf 3** — the call address: ~_this_~, a reference to the call context.

![ico-20 warn] The main thing: the function won’t start running until its locker is fully packed. Packing first, then off it goes.

And if something isn’t in its own locker? Then the function won’t hesitate to “borrow” it from the outer locker. Exactly: if a name isn’t in the **^^Environment Record^^**, the engine follows the ~_[[OuterEnv]]_~ into the **^^Lexical Environment^^** where the function is declared — along the scope chain.

The call is over — the car returns to the station, gets unloaded and is empty again. The next call — everything is loaded anew. That’s why **~calc~** keeps its history in a property, not in a variable: after every call the car is unloaded.

^^If another function is declared inside a function, its _[[Environment]]_ references the **Lexical Environment** of this call. That is why the engine keeps such a **Lexical Environment** in the heap: it may be needed after the call is over too. That is the closure. Nobody outside can reach it: only the inner function has a reference to it.^^

^^And the counter **~calls~** that **~execute~** sets up is like the crew’s log: how many calls it has handled this shift. It isn’t kept in the car but with the crew itself, in the function object, and it doesn’t vanish between calls. The dispatcher checks it: if two crews are free and one has had four calls already and the other two, the second one will most likely go.^^

In books and in the specification you’ll meet other words. The parameters with the arguments, ~_arguments_~, the variables and functions declared inside, and ~_this_~ make up the **^^Environment Record^^**. The **^^Environment Record^^** together with the reference to the outer **^^Lexical Environment^^** is the [Lexical Environment](page/function-object#Lexical_Environment). The execution context of a call contains the **^^Lexical Environment^^** of that call. In old articles — “activation object” and “variable object”: that’s what it was called in ◇◇ES3 (1999)◇◇. You can peek into the car in the debugger: the **~Scope~** › **~Local~** section, which we looked into in the [^^XSS practice^^](page/practice-with-XSS).

The engine deals with the context in two steps:

| **1** | **Loading.** The engine loads everything into the car. The parameters get the arguments straight away. Functions declared with **~_function_~** go in ready-made, like devices. And for every **~_var_~** variable the engine puts in an empty box with its name: its value is ~_undefined_~ for now. Not a single line of the code has run yet. |
| **2** | **On the way.** The engine runs the code line by line. Only now do the boxes fill up: every assignment puts a value into its box. |

___

### ![ico-20 icon] hoisting⟪hoisting⟫

Step 1 happens **before** the first line of the body. That’s why a variable can be used before the engine has reached its declaration: the box is already there, just empty.

◘◘![ico-25 cap] **22**◘◘

~~~js
function snack () {
  console.log('Before assignment: ', fruit)
  var fruit = 'apple'
  console.log('After assignment: ', fruit)
}
~~~

~~~demo
> snack()
< Before assignment:  undefined
< After assignment:  apple
< undefined
~~~

Here is how the engine read **~snack()~**:

•••• none

1. Step 1: the engine puts together the context of _snack_, finds **_var fruit_** in the body and puts out an empty box _fruit_.
2. Line 2: prints the value of the variable _fruit_ to the console, followed by the text **'Before assignment:'**: the engine looks for _fruit_ — the box is there, but empty. It prints _undefined_.
3. Line 3, **_fruit = 'apple'_**: at step 2 all that is left of the **_var_** is the assignment. The engine puts **'apple'** into the box.
4. Line 4: now the box holds **apple**, and that is what **_console.log('After assignment: ', fruit)_** prints.
••••

From the outside it looks as if the declaration had been “lifted” to the top of the function. Hence the name: **hoisting**.

The engine doesn’t care where the **~_var_~** stands — even at the very end, after **~_return_~**. A harder puzzle: try to guess what the console prints before you open the demo and look at the diagram below it.

◘◘![ico-25 cap] **23**◘◘

~~~js
function delegate () {
  console.log('x:', x)
  y = x + 5
  console.log('y:', y)
  x = 5
  y = 10
  return x * 4 + y / 2

  var x = 1, y = 1
}
~~~

~~~demo
> delegate()
< x: undefined
< y: NaN
< 25
~~~

![](illustrations/hoisting-delegate.svg)

•••• none
Now we can pay off a debt from the lesson [Functions](page/function): there we promised to explain how a _function declaration_ differs from a _function expression_. The whole difference is in step 1. The engine loads a _function declaration_ into the car as a ready-made function. With an _function expression_, step 1 brings only an empty **_var_** box. The function gets into it at step 2, when the engine reaches that line.
••••

~~~demo
> hello(); function hello () { return 'Hello!' }
< 'Hello!'
> bye(); var bye = function () { return 'Bye!' }
! TypeError: bye is not a function
~~~

The engine reached **~bye()~** while the box **~bye~** was still empty: it held ~_undefined_~. And ~_undefined_~ can’t be called — hence the **^^_TypeError_^^**.

___

## ![ico-25 icon] The call stack⟪The_call_stack⟫

Remember the stage from the lesson [The stack and the heap](page/stack-and-heap)? Now let’s take a closer look. Functions often call each other. While the called one works, the one that called it waits for the answer. The engine stacks the contexts one on another, like blocks in a tower: a new one on top, and it takes them off the top too. This tower is called the **call stack**. Last in, first out.

Only the top context is ever working. Under it is the context of the function that called it and is waiting. At the very bottom is the **global context**: for the code of the big room, written outside all functions. The engine puts it together first, before the first line of the program.

In the debugger the tower is shown in the **~Call Stack~** panel: the top row is the top context. Set a breakpoint inside **~fifth~** and you’ll see the whole tower:

![](illustrations/call-stack.svg)

^^**~(anonymous)~** at the bottom is the global code that called **~first()~**. Click any row of the stack: the debugger shows the line where that function is waiting, and in the **~Scope~** section, what is in its context.^^

Now step through a program together with the engine. Watch the tower: which context is on top and what is in its boxes.

{{{call-stack.js}}}

^^Look closely at step 6. Inside **~makeLine~** the engine looked for **~greeting~** in the big room, not in **~welcome~**, even though **~welcome~**’s context stands right under **~makeLine~** in the tower. Remember the rule of the glass? **~makeLine~** is written in the big room, so that’s where it looks. Where a context stands in the tower is about who is waiting for whom. Where the glass looks is about where the function is written.^^

___

## ![ico-25 icon] Glossary⟪Glossary⟫

| Callable object | a function: an object that can be called. **~_typeof_~** returns **~'function'~** for it | [![ico-20 link]](page/function-object#Invocable_object) |
| First-class object | a value that can be assigned to a variable, kept in a data structure, passed to a function as an argument and returned from a function. Functions in JavaScript are first-class objects | [![ico-20 link]](page/function-object#First-class_object) |
| ~_arguments_~ | an object the engine creates on every call of a function: all the passed arguments by index, their number in **~length~**. Not an array | [![ico-20 link]](page/function-object#The_arguments_object) |
| Call context | the object the function is called on; inside the function it is available as ~_this_~. Decided on every call: the object before the dot, or **~window~** if there is none | [![ico-20 link]](page/function-object#The_call_context_and_this) |
| Scope | all the names the code of a function can refer to: the names in the **^^Environment Record^^** of every **^^Lexical Environment^^** of its scope chain | [![ico-20 link]](page/function-object#Scope) |
| Scope chain | the sequence of **^^Lexical Environments^^** linked by their ~_[[OuterEnv]]_~ references: from the **^^Lexical Environment^^** of the current call through the **^^Lexical Environments^^** of the calls of the outer functions to the global one. The engine looks for a name along it; not found — **^^_ReferenceError_^^** | [![ico-20 link]](page/function-object#Scope_chain) |
| Lexical scope | the rule: a function’s scope chain is set by where the function is declared in the code, not by where it is called from. It is a rule, not a structure in memory: not to be confused with the **^^Lexical Environment^^** | [![ico-20 link]](page/function-object#Encapsulation) |
| Encapsulation | hiding data: the variables declared inside a function can’t be accessed from outside; only the code of that function and of the functions declared inside it can reach them | [![ico-20 link]](page/function-object#Encapsulation) |
| **^^Lexical Environment^^** | the structure the engine creates on every call of a function before running its body (and a single one for the global code). It consists of the **^^Environment Record^^** and the ~_[[OuterEnv]]_~ reference. Not to be confused with the lexical scope: that is a rule, not a structure | [![ico-20 link]](page/function-object#Lexical_Environment) |
| **^^Environment Record^^** | a part of the **^^Lexical Environment^^**: the names declared in the function and their values — the parameters with the arguments, ~_arguments_~, the **~_var_~** variables, the functions declared with a _function declaration_, and ~_this_~ | [![ico-20 link]](page/function-object#Lexical_Environment) |
| ~_[[OuterEnv]]_~ | a part of the **^^Lexical Environment^^**: a reference to the **^^Lexical Environment^^** the function is declared in. For the global **^^Lexical Environment^^** it is ~_null_~ | [![ico-20 link]](page/function-object#Lexical_Environment) |
| ~_[[Environment]]_~ | a hidden property of the function object: a reference to the **^^Lexical Environment^^** the engine created the function in. On every call the engine writes it into the ~_[[OuterEnv]]_~ of the new **^^Lexical Environment^^** | [![ico-20 link]](page/function-object#Lexical_Environment) |
| Closure | the effect: a function declared inside another function keeps in its ~_[[Environment]]_~ a reference to the **^^Lexical Environment^^** of the call of the outer function. So that **^^Lexical Environment^^** and the whole chain above it stay in memory while the inner function is reachable — even after the call of the outer one is over | [![ico-20 link]](page/function-object#The_effect_of_closure) |
| Execution context | the internal structure the engine creates for every call of a function (and a single one for the global code) before the first line runs. It holds the **^^Lexical Environment^^** of that call and the place in the code where execution is now | [![ico-20 link]](page/function-object#The_execution_context) |
| hoisting | a consequence of the engine filling the **^^Environment Record^^** before running the function’s body: the **~_var_~** variables already exist, holding ~_undefined_~, and the functions declared with a _function declaration_ are already ready | [![ico-20 link]](page/function-object#hoisting) |
| Call stack | the stack of execution contexts. On top is the context of the function running now, at the bottom the global one. A call puts a new context on top; the end of the call takes it off | [![ico-20 link]](page/function-object#The_call_stack) |

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
function pair (a, b) {
  return arguments.length
}

console.log(pair.length, pair(1, 2, 3))
~~~

+ 2 3
= That’s right! **~pair.length~** is two parameters in the declaration; **~arguments.length~** is three arguments in the call.

- 3 2
= Incorrect. The other way round: the function’s **~length~** counts parameters, and **~arguments.length~** counts arguments.

- 2 2
= Incorrect. The extra argument doesn’t vanish: it sits in **~arguments[2]~**.

- 3 3
= Incorrect. **~pair.length~** doesn’t depend on the call: it is the number of parameters in the declaration.

? What will the console print?

~~~js
var cat = {
  nick: 'Tom',
  hi: function () {
    return this.nick
  }
}
var hi = cat.hi

console.log(cat.hi(), hi())
~~~

- Tom Tom
= Incorrect. The function is the same, but the call is different: **~hi()~** has no object before a dot.

+ Tom undefined
= That’s right! **~hi()~** is called with no owner, its ~_this_~ is **~window~**, and that has no **~nick~** property.

- undefined Tom
= Incorrect. **~cat.hi()~** is called on **~cat~**, so its ~_this_~ is **~cat~**.

- TypeError
= Incorrect. There’s no error: reading a missing property is allowed, it’s ~_undefined_~.

? What will the console print?

~~~js
console.log(x)
var x = 5
~~~

- 5
= Incorrect. The declaration is hoisted, but the assignment isn’t: it runs only on the second line.

+ undefined
= That’s right! At step 1 the engine put out the box **~x~**, but empty: ~_undefined_~.

- ReferenceError
= Incorrect. The box **~x~** is already there, if empty — so there’s no error.

- null
= Incorrect. An empty **~_var_~** box holds ~_undefined_~, not ~_null_~.

? What will happen?

~~~js
sayHi()

var sayHi = function () {
  console.log('Hi')
}
~~~

- It prints **~Hi~**
= Incorrect. A function declaration would work that way. This is an expression: there is no function in **~sayHi~** yet.

+ TypeError: sayHi is not a function
= That’s right! The box **~sayHi~** is still empty — ~_undefined_~: the function gets there only on the line with the assignment.

- ReferenceError: sayHi is not defined
= Incorrect. The box **~sayHi~** is already there: it was put out at step 1.

- It prints nothing
= Incorrect. ~_undefined_~ can’t be called; the engine reports an error.

? What will the console print?

~~~js
var size = 5

function resize () {
  size = 10
  return
  function size () {}
}

resize()
console.log(size)
~~~

- 10
= Incorrect. **~size = 10~** went into the room **~resize~**, not the big room: at step 1 a **~size~** of its own appeared there — the function.

+ 5
= That’s right! The room **~resize~** has its own box **~size~**, the hoisted function. That’s where the **~10~** went, and the big room still has **~5~**.

- **~ƒ size () {}~**
= Incorrect. The function **~size~** lives in the room **~resize~**; it can’t be seen from outside.

- undefined
= Incorrect. The global **~size~** was assigned **~5~**, and nothing touched it after that.

? What will the console print?

~~~js
var color = 'red'

function paint () {
  return color
}

function room () {
  var color = 'blue'
  return paint()
}

console.log(room())
~~~

- blue
= Incorrect. That would be so if **~paint~** looked into the room of whoever phoned it. But its glass looks where it is written.

+ red
= That’s right! **~paint~** is written in the big room — that’s where its glass looks. And there it’s **~red~**.

- undefined
= Incorrect. **~color~** is found in the big room, and it has a value there.

- ReferenceError
= Incorrect. The name is found along the chain; there’s no error.

? **~first~** calls **~second~**, and **~second~** calls **~third~**. Whose context is on top of the stack while the body of **~third~** runs?

- **~first~**
= Incorrect. **~first~** came first of the three, so its context stands below the other two.

- **~second~**
= Incorrect. **~second~** is waiting for **~third~** to finish, and its context stands under **~third~**’s.

+ **~third~**
= That’s right! On top is always the context of the function working right now.

- the global context
= Incorrect. The global context is at the very bottom of the tower.

? What does **~typeof arguments~** return inside a function?

- **~'array'~**
= Incorrect. **~_typeof_~** has no such type, and ~_arguments_~ isn’t an array anyway.

+ **~'object'~**
= That’s right! It’s an object with indexes and **~length~**, much like an array.

- **~'arguments'~**
= Incorrect. **~_typeof_~** answers with a type, not a name.

- **~'function'~**
= Incorrect. ~_arguments_~ can’t be called; it isn’t a function.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The function **~order~** should count its calls in the property **~order.count~** and return a string like **~'Order #3: pizza'~**. Right now the counter lives in a variable inside the function, and every call starts from zero.
function order (dish) {
  var count = 0
  count++
  return 'Order #' + count + ': ' + dish
}

order('soup')
order('salad')
console.log(order('pizza'))
???
? 3 | the number grows from call to call
parseInt(order('tea').split('#')[1]) + 1 === parseInt(order('cake').split('#')[1])

? 3 | the counter is kept in order.count
typeof order.count === 'number' && order('pie') === 'Order #' + order.count + ': pie'

? 2 | the string has the right shape
/^Order #\d+: juice$/.test(order('juice'))
♠♠♠♠

♠♠♠♠ The function **~maxOf~** should return the largest of all its arguments, however many are passed, and ~_undefined_~ when there are none. Right now it looks only at the first two.
function maxOf (a, b) {
  return a > b ? a : b
}

console.log(maxOf(3, 9, 4, 12))
???
? 3 | finds the maximum among many
maxOf(3, 9, 4, 12, 7) === 12

? 2 | works with a single argument
maxOf(-5) === -5

? 2 | negative numbers don’t get in the way
maxOf(-8, -3, -10) === -3

? 1 | no arguments — undefined
maxOf() === undefined
♠♠♠♠

♠♠♠♠ The method **~greet~** should greet its owner: **~'Hi, Ann!'~**. And if another object borrows the method, greet that one. Right now it prints **~'Hi, !'~**. ^^Whom did it find at all? The engine looked for **~name~** in the method’s room, didn’t find it and looked through the glass into the big room. And there **~window~** has a **~name~** property of its own — usually an empty string.^^
var user = {
  name: 'Ann',
  greet: function () {
    return 'Hi, ' + name + '!'
  }
}

console.log(user.greet())
???
? 4 | greets its owner
user.greet() === 'Hi, Ann!'

? 4 | a borrowed method greets its new owner
({ name: 'Bob', greet: user.greet }).greet() === 'Hi, Bob!'
♠♠♠♠
