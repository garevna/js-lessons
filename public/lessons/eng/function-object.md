# ![ico-30 study] Function as an object⟪Function_as_an_object⟫

•••• none
{{pre_1}}

In the lesson [Functions](page/function) we learned that when the engine evaluates a function expression, it creates a **function object** and gives us a reference to it. An object — so a function, like any object, has properties. But it also has something no other object has: it can be called.
Where a function works and where it lives, we already know from the lesson [The stack and the heap](page/stack-and-heap). Today we will sort out three things: what is inside the function object, what the engine does when we call it, and how the function finds the variables it needs.
••••

^^A function is an object with a superpower: it can be called. Try calling an array — the engine takes offence and says **~TypeError~**.^^

___

## ![ico-25 icon] A function is an object⟪A_function_is_an_object⟫

### ![ico-20 icon] name • length⟪name_•_length⟫

Since a function is an object, it has properties. The engine fills in two of them itself when it creates the function: **~name~**, the function’s name, and **~length~**, how many parameters are written in its round brackets.

◘◘![ico-25 cap] **1**◘◘

~~~js
function greet (name, greeting) {
  return greeting + ', ' + name + '!'
}
~~~

~~~demo
> greet.name
< 'greet'
> greet.length
< 2
> typeof greet
< 'function'
~~~

Notice: **~_typeof_~** answers **~'function'~**, not **~'object'~**. The engine puts objects that can be called in a group of their own. But that doesn’t stop a function from being an object.

___

### ![ico-20 icon] Properties of its own⟪Properties_of_its_own⟫

Like any object, a function can be given a property of its own. Let **~greet~** count how many times it has been called:

◘◘![ico-25 cap] **2**◘◘

~~~js
function greet (name) {
  if (!greet.calls) greet.calls = 0
  greet.calls++
  return 'Hi, ' + name + '!'
}
~~~

~~~demo
> greet('Ann')
< 'Hi, Ann!'
> greet('Bob')
< 'Hi, Bob!'
> greet.calls
< 2
~~~

Let’s read the second line of the body the way the engine reads it. **~greet.calls~**: the engine finds the variable **~greet~** — it holds a reference to our function object. In that object it looks for the property **~calls~**. On the first call it isn’t there, and the engine gets ~_undefined_~. **~!undefined~** is **_~true~_**, so the engine runs **~greet.calls = 0~** and creates the property. The third line, **~greet.calls++~**, adds one to it. On the second call the property is already there, and the count goes on.

Why not count in a variable inside the function? Because such a variable lives only while the function is running. The next call starts from a clean sheet — the count is lost. A property, though, sits in the function object itself and doesn’t go anywhere. So a function can collect the results of its work in a property:

◘◘![ico-25 cap] **3**◘◘

~~~js
function factorial (num) {
  var result = 1
  for (var n = 2; n <= num; n++) result *= n
  if (!factorial.history) factorial.history = []
  factorial.history.push(num + '! = ' + result)
  return result
}
~~~

~~~demo
> factorial(5)
< 120
> factorial(10)
< 3628800
> factorial.history
< (2) ['5! = 120', '10! = 3628800']
~~~

^^A function with a diary of its own. Unlike us, it writes down everything and embellishes nothing.^^

**~console.log~** shows a function as the text of its code. To see a function as an **object**, with all its properties, you need **~console.dir~**:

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
    [[FunctionLocation]]: VM476:1
  ▼ [[Scopes]]: Scopes[1]
      ► 0: Global {type: "global", name: "", object: Window}
~~~

![ico-20 pin] You already know **~name~** and **~length~**.
![ico-20 pin] ~_arguments_~ and **~caller~** with the value ~_null_~ are leftovers from old versions of the language; there’s no need to use them. The ~_arguments_~ object that appears inside a function when it is called is in the next section.

@@@@

![ico-20 pin] **~_prototype_~** is an object that functions declared with **~_function_~** have. It has a **~_constructor_~** property, a reference to the function itself. What it’s for, we’ll learn in the lessons on prototypal inheritance.

![](slogans/function-balls.svg)

@@@@

@@@@

![](slogans/reference-is-a-lockpick.svg)
![ico-20 pin] **~[[Prototype]]~** is where a function gets its built-in properties and methods from. All functions share them, from the built-in function **~Function~**. One more proof that a function is an object. More on this in the prototype lessons too. <br /><br />![ico-20 pin] **~[[Scopes]]~** are the scopes the function can see. The engine remembers them when it creates the function. There is only **~Global~** here: **~sample~** is declared in the global scope. What a scope is — in the [Scope](page/function-object#Scope) section below.

@@@@

^^**~[[FunctionLocation]]~** (where the function is written) and **~[[Scopes]]~** in this form are shown by Chrome DevTools, for debugging.^^

___

## ![ico-25 icon] The arguments object⟪The_arguments_object⟫

When we call a function, the engine puts everything we passed in the brackets into the ~_arguments_~ object: the first argument at index **~0~**, the second at index **~1~**, and so on. And into its **~length~** property it writes how many arguments came. So a function can take any number of arguments, even if it has no parameters at all:

◘◘![ico-25 cap] **4**◘◘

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

◘◘![ico-25 cap] **5**◘◘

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

◘◘![ico-25 cap] **6**◘◘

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

◘◘![ico-25 cap] **7**◘◘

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

## ![ico-25 icon] Scope⟪Scope⟫

Picture a big room. An observer with a phone sits in it. Inside the big room there are two small ones. Alex the boy lives in one, Alex the girl in the other. Each room has a phone of its own, with its own number.

The walls of the small rooms are tinted glass, like car windows: from inside you see everything outside, but from outside you can’t see what is inside. The observer can’t see either Alex. To find out who Alex is, the observer dials a room’s number. And in each room a different Alex answers.

But both Alexes can see the observer: the observer is outside, in the big room. They can’t see each other, though: to see the other one, an Alex would have to look into someone else’s room from outside — and from outside the glass is dark.

![](illustrations/alex-rooms.svg)

Now the same thing in code. The big room is the global code. The small rooms are the functions **~roomA~** and **~roomB~**. The observer’s phone is the global function **~getAlex~**. It is given a room’s number, **~'A'~** or **~'B'~**, and it phones that room — calls its function. And the room answers with **~_return_~**: it hands back the value of its own variable **~alex~**.

◘◘![ico-25 cap] **8**◘◘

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

What the engine did:

![ico-20 pin] The engine calls **~getAlex('A')~**, and a box **~room~** holding **~'A'~** appears in its room. The condition **~room === 'A'~** is **_~true~_**, so the engine calls **~roomA()~**. Whatever **~roomA~** returns, **~getAlex~** hands to the observer.
![ico-20 pin] Inside **~roomA~** the engine looks for **~alex~** in its own room first — and finds the boy. In **~roomB~**, the girl. Its own Alex found, the engine looks no further. One name, two different Alexes, and they don’t get in each other’s way.
![ico-20 pin] The observer wrote the last line right in the big room. The engine looks for **~alex~** there and doesn’t find it. You can’t look into the small rooms from outside, there is nowhere else to look — **~ReferenceError~**.

Step through it yourself. Pick what to evaluate and watch where the engine looks for each name:

{{{scope-rooms.js}}}

••••
Everything that can be seen from a room is its **scope**: its own boxes and everything visible through the glass. The engine always searches the same way: first in its own room, then in the room outside, then further out — all the way to the big room. This path from the inside out is called the **scope chain**. Not found even in the big room — **_ReferenceError_**.
••••

Rooms can nest deeper too, like Russian dolls. The engine simply goes outward until it finds the name:

![](illustrations/scope-nested.svg)

Here are four rooms, one inside another. Each has its own colour, its own resident and its own fruit on the shelf. The bubble above a resident shows which fruits they can reach: their own and all the ones outside. Green, in the biggest room, gets only the apple. Pink, in the smallest one, gets all four fruits.

In code each room is a function, and it can be asked: “What do you see?” — called with the argument **~'fruits'~**. The room answers with the list of fruits it can reach. Asked nothing, it hands over the function of the next room. That is how we get inside, room after room: blue first, then yellow, then pink.

◘◘![ico-25 cap] **9**◘◘

~~~js
var apple = 'apple'

function blueRoom (arg) {
  var pear = 'pear'
  // yellowRoom is declared below, yet it is ready: that is hoisting, more on it later in the lesson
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

The blue room sees two fruits: its own pear and the apple from the big room. The yellow one sees three, the pink one all four. Take the line **~return [apple, pear, orange, grapes]~** in the room **~pinkRoom~**. The engine finds **~grapes~** in its own room. **~orange~** one step out, in **~yellowRoom~**. **~pear~** one more step, in **~blueRoom~**. **~apple~** in the big room. But **~grapes~** can’t be seen from the big room: you can’t look in from outside — **~ReferenceError~**.

Noticed? When we ask **~yellow~**, the function **~blueRoom~** has already played its part and left the stage. Everything it took with it should have left too. Yet the pear is still in sight. Why?

The function **~yellow~** is an object in the heap, and a reference to it sits in our global variable. And through its glass **~yellow~** looks into the room **~blueRoom~** — so it holds a reference to the pear as well. Remember the rule from the lesson [The stack and the heap](page/stack-and-heap): while there is a reference to an object, the garbage collector won’t remove it. That is why the pear stayed.

The engine sees this coming. Before **~blueRoom~** is even called, it notices: a function is written inside that looks at **~pear~**. So the pear may be needed after **~blueRoom~** has left the stage. That is why the engine keeps it not on stage but in the heap.

![ico-20 warn] This effect is called a **closure**: a function carries along everything it sees through its glass, and that lives as long as the function itself. The pear will be gone only when no reference to it is left: neither through **~yellow~** nor through **~pink~** — the pink room sees it too, after all.

^^The moral: the deeper you sit, the more fruit you get.^^

___

### ![ico-20 icon] Lexical scope⟪Lexical_scope⟫

![ico-20 warn] An important rule. A function sees everything outside itself: the rooms it is **written** inside in the code. But from outside, every function is a black box: you can’t look into it. Looking from the inside out works; looking from the outside in doesn’t. Look:

◘◘![ico-25 cap] **10**◘◘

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

The functions **~roomA~** and **~askAlex~** are declared in the global scope. Neither of them can look inside the other. But move **~askAlex~** inside **~roomA~** — and everything inside **~roomA~** becomes available to **~askAlex~**: it joins its scope chain.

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

### ![ico-20 icon] Access to outer variables⟪Access_to_outer_variables⟫

A function can not only read what is outside but also put a new value there:

◘◘![ico-25 cap] **11**◘◘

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

The line **~sample = 10~**: the engine looks for the box **~sample~** in the room **~changeSample~**. It isn’t there. It looks through the glass, finds the box in the big room and puts **~10~** there.

![ico-20 warn] And if there is no box anywhere, the engine doesn’t complain. It quietly creates a new property of the global object **~window~**. One typo in a name — and **~window~** has a new property while your variable stays the same. So always declare your variables.

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/js/js_scope.asp)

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

^^Without ~_this_~, the ambulance would know everything about medicine and nothing about where to go.^^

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

And if something isn’t in its own locker? Then the function won’t hesitate to “borrow” it from the outer locker — the one in the room where it is written. That is the same path through the glass from the section on scope.

The call is over — the car returns to the station, gets unloaded and is empty again. The next call — everything is loaded anew. That’s why a variable inside **~greet~** couldn’t count the calls: after every call the car is unloaded.

^^And if another function is written inside and looks at something from the locker? Then the engine puts that thing not in the car but in the heap — remember the pear from example 9. Still, nobody outside can reach it: only the inner function has a reference to it.^^

^^And the counter **~greet.calls~** is like the crew’s log: how many calls it has handled this shift. It isn’t kept in the car but with the crew itself, in the function object, and it doesn’t vanish between calls. The dispatcher checks it: if two crews are free and one has had four calls already and the other two, the second one will most likely go.^^

In books and in the specification you’ll meet other words. The list of variables is called an **^^Environment Record^^**, and the list together with the reference to the outer one a **^^Lexical Environment^^**. In old articles — “activation object” and “variable object”: that’s what it was called in ◇◇ES3 (1999)◇◇. You can peek into the car in the debugger: the **~Scope~** › **~Local~** section, which we looked into in the [^^XSS practice^^](page/practice-with-XSS).

The engine deals with the context in two steps:

| **1** | **Loading.** The engine loads everything into the car. The parameters get the arguments straight away. Functions declared with **~_function_~** go in ready-made, like devices. And for every **~_var_~** variable the engine puts in an empty box with its name: its value is ~_undefined_~ for now. Not a single line of the code has run yet. |
| **2** | **On the way.** The engine runs the code line by line. Only now do the boxes fill up: every assignment puts a value into its box. |

___

### ![ico-20 icon] hoisting⟪hoisting⟫

Step 1 happens **before** the first line of the body. That’s why a variable can be used before the engine has reached its declaration: the box is already there, just empty.

◘◘![ico-25 cap] **15**◘◘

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
2. Line 2, **_console.log('Before assignment: ', fruit)_**: the engine looks for _fruit_ — the box is there, but empty. It prints **_undefined_**.
3. Line 3, **_fruit = 'apple'_**: at step 2 all that is left of the **_var_** is the assignment. The engine puts **'apple'** into the box.
4. Line 4: now the box holds **apple**, and that is what **_console.log('After assignment: ', fruit)_** prints.
••••

From the outside it looks as if the declaration had been “lifted” to the top of the function. Hence the name: **hoisting**.

The engine doesn’t care where the **~_var_~** stands — even at the very end, after **~_return_~**. A harder puzzle: try to guess what the console prints before you open the demo and look at the diagram below it.

◘◘![ico-25 cap] **16**◘◘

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

The engine reached **~bye()~** while the box **~bye~** was still empty: it held ~_undefined_~. And ~_undefined_~ can’t be called — hence the **~TypeError~**.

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

## ![ico-25 icon] Cheat sheet⟪Cheat_sheet⟫

| A function is an object | **~name~**, **~length~**, properties of its own: **~greet.calls~** |
| ~_arguments_~ | all the arguments of a call by index, and **~length~**; not an array — **~Array.from(arguments)~** |
| Scope | first in its own room, then out through the glass; the glass looks where the function is written |
| Closure | a function holds a reference to what it sees through its glass — and that lives as long as the function does |
| ~_this_~ | a reference to the object before the dot in the call; none — **~window~** |
| Execution context | the ambulance the engine loads for every call: the crew (the code) and a locker with three shelves — the arguments, its own variables and functions, ~_this_~ — the call address |
| hoisting | loading: empty **~_var_~** boxes and ready-made functions; on the way: the code line by line |
| Call stack | a tower of contexts: the working one on top, the global one at the bottom |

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
