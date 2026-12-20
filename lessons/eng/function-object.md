# ![ico-30 study] Function as an object⟪Function_as_an_object⟫

In the lesson [Functions](function) we learned that when the engine evaluates a function expression, it creates a **function object** and gives us a reference to it. An object — so a function, like any object, has properties. But it also has something no other object has: it can be called.

Today we’ll work out three things: what is inside a function object, what the engine does when we call it, and how a function finds the variables it needs.

^^A function is an object with a superpower: it can be called. Try calling an array — the engine takes offence and says **~TypeError~**.^^

___

## ![ico-25 icon] A function is an object⟪A_function_is_an_object⟫

### ![ico-20 icon] name • length⟪name_•_length⟫

Since a function is an object, it has properties. The engine fills in two of them itself when it creates the function: **~name~**, the function’s name, and **~length~**, how many parameters are written in its round brackets.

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

Notice: **~typeof~** answers **~'function'~**, not **~'object'~**. The engine puts objects that can be called in a group of their own. But that doesn’t stop a function from being an object.

___

### ![ico-20 icon] Properties of its own⟪Properties_of_its_own⟫

Like any object, a function can be given a property of its own. Let **~greet~** count how many times it has been called:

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

Let’s read the second line of the body the way the engine reads it. **~greet.calls~**: the engine finds the variable **~greet~** — it holds a reference to our function object. In that object it looks for the property **~calls~**. On the first call it isn’t there, and the engine gets **~undefined~**. **~!undefined~** is **~true~**, so the engine runs **~greet.calls = 0~** and creates the property. The third line, **~greet.calls++~**, adds one to it. On the second call the property is already there, and the count goes on.

Why not count in a variable inside the function? Because such a variable lives only while the function is running. The next call starts from a clean sheet — the count is lost. A property, though, sits in the function object itself and doesn’t go anywhere. So a function can collect the results of its work in a property:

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

___

## ![ico-25 icon] The arguments object⟪The_arguments_object⟫

When we call a function, the engine puts everything we passed in the brackets into the **~arguments~** object: the first argument at index **~0~**, the second at index **~1~**, and so on. And into its **~length~** property it writes how many arguments came. So a function can take any number of arguments, even if it has no parameters at all:

~~~js
function sum () {
  var total = 0
  for (var i = 0; i < arguments.length; i++) total += arguments[i]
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

![ico-20 warn] **~arguments~** only looks like an array: it has indexes and **~length~**. But it isn’t an array, and it has no array methods. The engine looks for the method **~pop~** in it, doesn’t find it, gets **~undefined~** — and **~undefined~** can’t be called:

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

In the lesson [Methods](methods) we found out that if an object and a dot stand before a function’s name in a call, that object is its owner. If they don’t, the owner is the global object **~window~**.

Picture an ambulance ![ico-30 ambulance]. It is called now to one street, now to another. On arrival the crew has to find out where it is: which floor, whether there is a lift, who is ill. The object a function is called on is its call address, or **call context**.

And everything the crew brings along — the medicine case, the tools, the skills — is the **execution context**. More on it in the next section.

![](illustrations/ambulance.svg)

A function can find out its address through the keyword **~this~**. Inside a function, **~this~** is the object it was called on:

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

How the engine reads **~flat.emergency()~**: it finds the variable **~flat~**, the property **~emergency~** in the object, sees a function in it and calls it. **~flat~** stands before the dot — so in this call **~this~** is **~flat~**. And when the engine gets to **~this.address~**, it takes the address from **~flat~**.

^^Without **~this~**, the ambulance would know everything about medicine and nothing about where to go.^^

One ambulance goes to different addresses, and one function can work on different objects. **~this~** is each time whoever stands before the dot. Even a function can stand before the dot: it’s an object too, after all.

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

![ico-20 warn] No object and dot before the name — **~this~** is **~window~**. Even when the function is called inside a method:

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

The method **~say~** is called like this: **~human.say()~**. **~human~** is before the dot, and in the call of **~say~**, **~this~** is **~human~**. But **~inner~** is called just by name: **~inner()~**. No object and no dot before it — so in the call of **~inner~**, **~this~** is **~window~**. Where the call is written doesn’t matter. All that matters is what stands before the dot.

___

## ![ico-25 icon] The execution context⟪The_execution_context⟫

The ambulance’s case is a good picture for **~this~**. But to understand how a function deals with variables, another picture will serve us better — a **room**.

A function’s code is the blueprint of a room. Until the function is called there is no room, only the blueprint. With every call the engine builds a new room from the blueprint. That room is what we call an **execution context**. When the function finishes, the engine pulls the room down. Call it again — and it builds a new, empty one. That is why a variable inside **~greet~** couldn’t count the calls: every call gets a new room of its own.

What is in the room:

![ico-20 green-ok] **boxes with the variables**: the parameters (holding the arguments from the start), **~arguments~**, the **~var~** variables and the functions declared inside;
![ico-20 green-ok] **glass walls**: through them you can see the room outside — the one where the function is written in the code (more on this in the section “Scope”);
![ico-20 green-ok] **the this plate**: which object the function was called on.

![](illustrations/execution-context.svg)

^^In books and in the specification you’ll meet other words. The list of boxes is called an **Environment Record**, and the boxes together with the glass looking out a **Lexical Environment**. In old articles — “activation object” and “variable object”: that’s what it was called in ◇◇ES3 (1999)◇◇. You can peek into the room in the debugger: the **~Scope~** › **~Local~** section, which we looked into in the [XSS practice](practice-with-XSS).^^

The engine deals with the room in two steps:


| **1** | The engine builds the room and sets out the boxes. The parameters get the arguments straight away. Functions declared with **~function~** go into the room ready-made. And for every **~var~** variable the engine puts out an empty box with its name: its value is **~undefined~** for now. Not a single line of the body has run yet. |
| **2** | The engine runs the body line by line. Only now do the boxes fill up: every assignment puts a value into its box. |

___

### ![ico-20 icon] hoisting⟪hoisting⟫

Step 1 happens **before** the first line of the body. That’s why a variable can be used before the engine has reached its declaration: the box is already there, just empty.

~~~js
function snack () {
  console.log(fruit)
  var fruit = 'apple'
  console.log(fruit)
}
~~~

~~~demo
> snack()
undefined
apple
< undefined
~~~

Here is how the engine read **~snack()~**:

1. Step 1: the engine builds the room **~snack~**, finds **~var fruit~** in the body and puts out an empty box **~fruit~**.
2. Line 2, **~console.log(fruit)~**: the engine looks for **~fruit~** — the box is there, but empty. It prints **~undefined~**.
3. Line 3, **~fruit = 'apple'~**: at step 2 all that is left of the **~var~** is the assignment. The engine puts **~'apple'~** into the box.
4. Line 4: now the box holds **~apple~**, and that is what **~console.log~** prints.

From the outside it looks as if the declaration had been “lifted” to the top of the function. Hence the name: **hoisting**.

The engine doesn’t care where the **~var~** stands — even at the very end, after **~return~**. A harder puzzle: try to guess what the console prints before you read the explanation.

~~~js
function delegate () {
  console.log(x)
  y = x + 5
  console.log(y)
  x = 5
  y = 10
  return x * 4 + y / 2

  var x = 1, y = 1
}
~~~

~~~demo
> delegate()
undefined
NaN
< 25
~~~

1. Step 1: the engine finds **~var x, y~** in the body — after **~return~**, but it doesn’t care — and puts out two empty boxes: **~x~** and **~y~**.
2. **~console.log(x)~**: the box **~x~** is empty — out comes **~undefined~**.
3. **~y = x + 5~**: the engine evaluates **~undefined + 5~** and gets **~NaN~**, “not a number”. It puts it into **~y~**, and **~console.log(y)~** prints **~NaN~**.
4. **~x = 5~**, **~y = 10~**: the boxes get new values. The engine evaluates **~5 * 4 + 10 / 2~**, gets **~25~**, and **~return~** hands it back.
5. The engine never gets to the line **~var x = 1, y = 1~**: **~return~** comes first. It set out the boxes back at step 1, but the ones will never get into them.

Now we can pay off a debt from the lesson [Functions](function): there we promised to explain how a **function declaration** differs from a **function expression**. The whole difference is in step 1. The engine puts a declaration into the room as a ready-made function. With an expression, step 1 brings only an empty **~var~** box. The function gets into it at step 2, when the engine reaches that line.

~~~demo
> hello(); function hello () { return 'Hello!' }
< 'Hello!'
> bye(); var bye = function () { return 'Bye!' }
! TypeError: bye is not a function
~~~

The engine reached **~bye()~** while the box **~bye~** was still empty: it held **~undefined~**. And **~undefined~** can’t be called — hence the **~TypeError~**.

___

## ![ico-25 icon] The call stack⟪The_call_stack⟫

Functions often call each other. While the called one works, the one that called it waits for the answer. The engine stacks the rooms one on another, like blocks in a tower: a new one on top, and it takes them off the top too. This tower is called the **call stack**. Last in, first out.

Only the top room is ever working. Under it is the room of the function that called it and is waiting. At the very bottom is the **global context**: the big room for the code written outside all functions. The engine builds it first, before the first line of the program.

In the debugger the tower is shown in the **~Call Stack~** panel: the top row is the top room. Set a breakpoint inside **~fifth~** and you’ll see the whole tower:

![](illustrations/call-stack.svg)

^^**~(anonymous)~** at the bottom is the global code that called **~first()~**. Click any row of the stack: the debugger shows the line where that function is waiting, and in the **~Scope~** section, what is in its room.^^

Now step through a program together with the engine. Watch the tower: which room is on top and what is in its boxes.

{{{call-stack.js}}}

^^Look closely at step 6. Inside **~makeLine~** the engine looked for **~greeting~** in the big room, not in **~welcome~**’s room, even though **~welcome~** stands right under **~makeLine~** in the tower. Why — in the next section.^^

___

## ![ico-25 icon] Scope⟪Scope⟫

Picture a big room. An observer with a phone sits in it. Inside the big room there are two small ones. Alex the boy lives in one, Alex the girl in the other. Each room has a phone of its own, with its own number.

The walls of the small rooms are tinted glass, like car windows: from inside you see everything outside, but from outside you can’t see what is inside. The observer can’t see either Alex. To find out who Alex is, the observer dials a room’s number. And in each room a different Alex answers.

![](illustrations/alex-rooms.svg)

Now the same thing in code. The big room is the global code. The small rooms are the functions **~roomA~** and **~roomB~**. The observer’s phone is the global function **~getAlex~**. It is given a room’s number, **~'A'~** or **~'B'~**, and it phones that room — calls its function. And the room answers with **~return~**: it hands back the value of its own variable **~alex~**.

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

![ico-20 pin] The engine calls **~getAlex('A')~** and builds a room for it. It puts **~'A'~** into the box **~room~**. The condition **~room === 'A'~** is **~true~**, so the engine calls **~roomA()~**. Whatever **~roomA~** returns, **~getAlex~** hands to the observer.
![ico-20 pin] Inside **~roomA~** the engine looks for **~alex~** in its own room first — and finds the boy. In **~roomB~**, the girl. Its own Alex found, the engine looks no further. One name, two different Alexes, and they don’t get in each other’s way.
![ico-20 pin] The observer wrote the last line right in the big room. The engine looks for **~alex~** there and doesn’t find it. You can’t look into the small rooms from outside, there is nowhere else to look — **~ReferenceError~**.

Step through it yourself. Pick what to evaluate and watch where the engine looks for each name:

{{{scope-rooms.js}}}

••••
Everything that can be seen from a room is its **scope**: its own boxes and everything visible through the glass. The engine always searches the same way: first in its own room, then in the room outside, then further out — all the way to the big room. This path from the inside out is called the **scope chain**. Not found even in the big room — **~ReferenceError~**.
••••

Rooms can nest deeper too, like Russian dolls. The engine simply goes outward until it finds the name:

![](illustrations/scope-nested.svg)

Here are four rooms, one inside another. Each has its own colour, its own resident and its own fruit on the shelf. The bubble above a resident shows which fruits they can reach: their own and all the ones outside. Green, in the biggest room, gets only the apple. Pink, in the smallest one, gets all four fruits. Now the same thing in code:

~~~js
var apple = 'apple'
function blueRoom () {
  var pear = 'pear'
  function yellowRoom () {
    var orange = 'orange'
    function pinkRoom () {
      var grapes = 'grapes'
      return [apple, pear, orange, grapes]
    }
    return pinkRoom()
  }
  return yellowRoom()
}
~~~

~~~demo
> blueRoom()
< (4) ['apple', 'pear', 'orange', 'grapes']
> grapes
! ReferenceError: grapes is not defined
~~~

The line **~return [apple, pear, orange, grapes]~** in the room **~pinkRoom~**. The engine finds **~grapes~** in its own room. **~orange~** one step out, in **~yellowRoom~**. **~pear~** one more step, in **~blueRoom~**. **~apple~** in the big room. But **~grapes~** can’t be seen from the big room: you can’t look in from outside — **~ReferenceError~**.

^^The moral: the deeper you sit, the more fruit you get.^^

___

### ![ico-20 icon] The glass looks where the function is written⟪The_glass_looks_where_the_function_is_written⟫

![ico-20 warn] An important rule. Through the glass you see the room the function is **written** in. Not the one it was phoned from. Look:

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

Alex the boy sits in **~roomA~**, and the call to **~askAlex~** comes from there. But **~askAlex~** is written in the big room, and its glass looks into the big room. There is no Alex there. And the room **~roomA~** can’t be seen from outside — not even by the one phoned from it. **~getAlex~** managed because it phoned: it called the room’s function, and the room handed over the answer itself. **~askAlex~** tries to make out **~alex~** through the glass — and can’t.

That’s why this kind of scope is called **lexical**: you can see it right in the text of the program. Look at which curly braces the function is written inside — that is where its glass looks. The engine remembers this place when it creates the function object.

Now step 6 of the stack demo makes sense too. **~makeLine~** is written in the big room, so the engine looked for **~greeting~** there, not in **~welcome~**’s room. Where a room stands in the stack tower is about who is waiting for whom. Where its glass looks is about where the function is written.

___

### ![ico-20 icon] Through the glass you can change things too⟪Through_the_glass_you_can_change_things_too⟫

A function can not only read what is outside but also put a new value there:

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

___

## ![ico-25 icon] A function under the magnifying glass⟪A_function_under_the_magnifying_glass⟫

**~console.log~** shows a function as the text of its code. To see a function as an **object**, with all its properties, you need **~console.dir~**:

~~~js
function sample () {}

console.dir(sample)
~~~

~~~console
▼ ƒ sample()
      arguments: null
      caller: null
      length: 0
      name: "sample"
    ▼ prototype:
        ▶ constructor: ƒ sample()
        ▶ [[Prototype]]: Object
    ▶ [[Prototype]]: ƒ ()
      [[FunctionLocation]]: VM476:1
    ▼ [[Scopes]]: Scopes[1]
        ▶ 0: Global {type: "global", name: "", object: Window}
~~~

![ico-20 pin] You already know **~name~** and **~length~**.
![ico-20 pin] **~arguments~** and **~caller~** with the value **~null~** are leftovers from old versions of the language; there’s no need to use them.

![ico-20 pin] **~prototype~** is an object that functions declared with **~function~** have. It has a **~constructor~** property, a reference to the function itself. What it’s for, we’ll learn in the lessons on prototypal inheritance.

![](slogans/function-balls.svg)

![ico-20 pin] **~[[Prototype]]~** is where a function gets its built-in properties and methods from. All functions share them, from the built-in function **~Function~**. One more proof that a function is an object. More on this in the prototype lessons too.

![ico-20 pin] **~[[Scopes]]~** is where the function’s glass looks. The engine remembered it when it created the function. There is only **~Global~** here: **~sample~** is written in the big room.

^^**~[[FunctionLocation]]~** (where the function is written) and **~[[Scopes]]~** in this form are shown by Chrome DevTools, for debugging.^^

![](slogans/reference-is-a-lockpick.svg)

___

## ![ico-25 icon] Cheat sheet⟪Cheat_sheet⟫

| A function is an object | **~name~**, **~length~**, properties of its own: **~greet.calls~** |
| **~arguments~** | all the arguments of a call by index, and **~length~**; not an array — **~Array.from(arguments)~** |
| **~this~** | the object before the dot in the call; none — **~window~** |
| Execution context | a room the engine builds for every call: boxes with the variables, glass looking out, **~this~** |
| hoisting | step 1: empty **~var~** boxes and ready-made functions; step 2: the code line by line |
| Call stack | a tower of rooms: the working one on top, the big room at the bottom |
| Scope | first in its own room, then out through the glass; the glass looks where the function is written |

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
= That’s right! **~hi()~** is called with no owner, its **~this~** is **~window~**, and that has no **~nick~** property.

- undefined Tom
= Incorrect. **~cat.hi()~** is called on **~cat~**, so its **~this~** is **~cat~**.

- TypeError
= Incorrect. There’s no error: reading a missing property is allowed, it’s **~undefined~**.

? What will the console print?

~~~js
console.log(x)
var x = 5
~~~

- 5
= Incorrect. The declaration is hoisted, but the assignment isn’t: it runs only on the second line.

+ undefined
= That’s right! At step 1 the engine put out the box **~x~**, but empty: **~undefined~**.

- ReferenceError
= Incorrect. The box **~x~** is already there, if empty — so there’s no error.

- null
= Incorrect. An empty **~var~** box holds **~undefined~**, not **~null~**.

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
= That’s right! The box **~sayHi~** is still empty — **~undefined~**: the function gets there only on the line with the assignment.

- ReferenceError: sayHi is not defined
= Incorrect. The box **~sayHi~** is already there: it was put out at step 1.

- It prints nothing
= Incorrect. **~undefined~** can’t be called; the engine reports an error.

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

? **~first~** calls **~second~**, and **~second~** calls **~third~**. Whose room is on top of the stack while the body of **~third~** runs?

- **~first~**
= Incorrect. **~first~** came first of the three, so its room stands below the other two.

- **~second~**
= Incorrect. **~second~** is waiting for **~third~** to finish, and its room stands under **~third~**’s.

+ **~third~**
= That’s right! On top is always the room of the function working right now.

- the big room
= Incorrect. The big room is at the very bottom of the tower.

? What does **~typeof arguments~** return inside a function?

- **~'array'~**
= Incorrect. **~typeof~** has no such type, and **~arguments~** isn’t an array anyway.

+ **~'object'~**
= That’s right! It’s an object with indexes and **~length~**, much like an array.

- **~'arguments'~**
= Incorrect. **~typeof~** answers with a type, not a name.

- **~'function'~**
= Incorrect. **~arguments~** can’t be called; it isn’t a function.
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

♠♠♠♠ The function **~maxOf~** should return the largest of all its arguments, however many are passed, and **~undefined~** when there are none. Right now it looks only at the first two.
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

___

## [![ico-30 hw] Exercises](test/functionObject)⟪Exercises⟫

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/js/js_scope.asp)
