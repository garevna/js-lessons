# ![ico-30 study] Classes⟪Classes⟫

**ES6 (ECMAScript 2015)**

••Proxies to simplify working with the prototype inheritance model••

Since the prototype inheritance model is based on a function (constructor), the proxy object **~_class_~** is, in essence, a wrapper for this constructor function.

^^This wrapper makes it considerably easier to construct rather complex inheritance chains, thanks to the simpler and more convenient interface of the proxy object.^^

^^However, it should be borne in mind that this is merely a layer of 'cellophane' in which the same old constructor has been wrapped.^^

___________________________________________________

## ![ico-25 icon] Syntax⟪Syntax⟫

![ico-20 memo] The 'body' of the class is always enclosed in curly brackets ~{...}~.

~~~js
class User {
  ...
}
~~~

••![ico-20 warn] **_strict mode_**<br/>Code within the body of a class is always executed in strict mode<br/>(even if you have not used the _use strict_ directive).••

![ico-20 memo] The constructor is usually declared within the curly brackets:

~~~js
class User {
  constructor () {
    ...
  }
}
~~~

•••• pin
![ico-20 memo] Until 2022, the language standard did not provide a syntax for declaring properties within the body of a class. All private properties had to be created strictly within **_constructor()_**.
![ico-20 memo] With the introduction of the **Class Fields** specification, the rules were expanded. Now, any variable (property) declared directly within the class body without the **_static_** keyword automatically becomes a private property of every instance created. Under the bonnet, the engine itself ‘moves’ these declarations into the constructor and executes them when **_new_** is called, before your code runs.
••••

~~~js
class User {
  constructor (name) {
    this.name = name
  }
  age = 35
}
~~~

~~~demo
> const user = new User('Piter')
< undefined
> user
< ► User {age: 35, name: 'Piter'}
~~~

___________________________________________________

### ![ico-20 icon] The rules⟪The_rules⟫

A class is not declared the way a function is, and three of the differences are worth learning at once - they are what trips people up.

![ico-20 pin] A class does not hoist. Before the line that declares it the class already exists, but it sits in the **_^^temporal dead zone^^_**, and reaching for it there is a **^^_ReferenceError_^^**.

A function is different: one declared with **~_function_~** can be called above its own declaration, and it works. A class cannot.

~~~js
sayHi()             // works: the function hoists
new User('Piter')   // ReferenceError: Cannot access 'User' before initialization

function sayHi () {
  console.log('Hi')
}

class User {
  constructor (name) {
    this.name = name
  }
}
~~~

![ico-20 pin] A class is called only with **~_new_~**. It is a function - but not one that can simply be called: without **~_new_~** you get a **^^_TypeError_^^**.

Why? A class, like a function declared with **~_function_~**, has the internal method ~_[[Construct]]_~ — the engine carries it out when the class is called with **~_new_~**. An ordinary call (~_[[Call]]_~) of a class the engine does not carry out at all: it throws a **^^_TypeError_^^** at once — ^^Class constructor User cannot be invoked without 'new'^^.

~~~demo
> class User {}
< undefined
> User('Piter')
! Uncaught TypeError: Class constructor User cannot be invoked without 'new'
~~~

![ico-20 pin] The body of a class always runs in strict mode - the ~'use strict'~ directive is not needed, it applies by itself. That is where the behaviour of ~_this_~ on a lost context comes from, which we will come back to.

___________________________________________________

### ![ico-20 icon] Private class fields⟪Private_class_fields⟫

••The **_#_** symbol before a property or method name declares it as private (_^^Private class fields^^_). This is standard **ES2022** syntax.••

♦♦♦1♦♦♦

~~~js
class User {
  #status
  constructor (name = 'Unknown', status) {
    this.name = name
    this.#status = status
    this.getStatus = () => console.log(this.#status)
  }
}
~~~

![ico-25 warn] Please note that to declare a custom private property of an instance, we must first declare it within the body of the class (**~#status~**).<br/>^^Unlike ordinary properties, which can be dynamically added to an object at any time, private properties are rigidly bound to the class structure.<br/>The JavaScript engine must know exactly which private properties the class has in advance (during the code compilation stage) in order to guarantee access safety and optimise the code’s performance.<br/>^^

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class User {
...   #status
...   constructor (name = 'Unknown', status) {
...     this.name = name
...     this.#status = status
...     this.getStatus = () => console.log(this.#status)
...   }
... }
< undefined
> const user = new User('Piter', 'registered')
< undefined
> user
< User { name: 'Piter', getStatus: [Function (anonymous)] }
> user.getStatus()
registered
undefined
> user.#status = 'test'
< user.#status = 'test'
<     ^
<
< Uncaught SyntaxError: Private field '#status' must be declared in an enclosing class
~~~

^^![ico-25 warn] Do not attempt to reproduce this code in the browser console or in a snippet, as DevTools executes it in a special extended debugging mode (REPL context). In this mode, the browser deliberately disables syntactic restrictions on private fields.<br/>![ico-25 bash] If you simply type the command **~node~** into the terminal and press Enter, you’ll enter interactive mode (similar to a browser console). There, you can enter any code line by line, and to exit, press Ctrl + C twice.^^

___________________________________________________

### ![ico-25 icon] Class properties and methods⟪Class_properties_and_methods⟫

Everything declared within a class body is categorised into four groups depending on its syntax:

•••• none
![ico-20 pin] Instance fields: ordinary variables (e.g. age = 25) declared outside the constructor. These are created individually for each new object at the moment of its creation.
![ico-20 pin] Prototype methods: ordinary functions declared within the body of the class. They are stored as a single instance in the class’s prototype to save memory, and objects access them via the prototype chain.
![ico-20 pin] Private elements (_Private fields/methods_): properties and methods beginning with **_#_**. They are accessible only to code within the curly brackets of that class. Each instance has its own private properties.
![ico-20 pin] Static elements (_Static fields/methods_): declared using the keyword **_static_**. They belong to the class (or constructor) itself. They can only be accessed via <ClassName>.<property> (such as the **Object.keys()** method and other static methods of the **Object** constructor).
••••

♦♦♦2♦♦♦

~~~js
class User {
  #status

  constructor (name, status) {
    this.name = name
    this.#status = status
  }

  getStatus () {
    return this.#status
  }

  get status () {
    return this.#status
  }

  set status (newStatus) {
    const allowedStatuses = ['registered', 'admin', 'customer'];
    if (allowedStatuses.includes(newStatus)) {
      this.#status = newStatus
    } else {
      console.error(`Invalid status '${newStatus}'.`)
    }
  }
}
~~~

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class User {
...   #status
...
...   constructor (name, status) {
...     this.name = name
...     this.#status = status
...   }
...
...   getStatus () {
...     return this.#status
...   }
...
...   get status () {
...     return this.#status
...   }
...
...   set status (newStatus) {
...     const allowedStatuses = ['registered', 'admin', 'customer'];
...     if (allowedStatuses.includes(newStatus)) {
...       this.#status = newStatus
...     } else {
...       console.error(`Invalid status '${newStatus}'.`)
...     }
...   }
... }
< undefined
> const user = new User('Piter', 'registered')
< undefined
> user.getStatus()
< 'registered'
> user.status
< 'registered'
> user.status = 'figma'
! Invalid status 'figma'.
> user.status = 'hacker'
! Invalid status 'hacker'.
~~~

___________________________________________________

♦♦♦3♦♦♦

~~~js
class Demo {
  publicField = 'I belong to an instance'

  #privateField = 'I am hidden inside an instance'

  static staticField = 'I belong to the Demo class itself'

  constructor (name) {
    this.name = name
  }

  publicMethod () {
    return `Accessing a private field: ${this.#privateField}`
  }

  static staticMethod () {
    return 'I am called as Demo.staticMethod()'
  }
}
~~~

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> class Demo {
...   publicField = 'I belong to an instance'
...
...   #privateField = 'I am hidden inside an instance'
...
...   static staticField = 'I belong to the Demo class itself'
...
...   constructor(name) {
...     this.name = name
...   }
...
...   publicMethod () {
...     return `Accessing a private field: ${this.#privateField}`
...   }
...
...   static staticMethod () {
...     return 'I am called as Demo.staticMethod()'
...   }
... }
< undefined
> const instance = new Demo('Test')
< undefined
> instance
< Demo { publicField: 'I belong to an instance', name: 'Test' }
> instance.publicMethod()
< 'Accessing a private field: I am hidden inside an instance'
> Demo.staticMethod()
< 'I am called as Demo.staticMethod()'
> Demo.staticField
< 'I belong to the Demo class itself'
~~~

___________________________________________________

## ![ico-25 icon] Initialisation process⟪Initialisation_process⟫

When creating an instance, the engine performs initialisation strictly from top to bottom, but in two distinct stages. Code written within the body of the class is always executed before the body of the **~_constructor_~** itself.
**Stage 1**: The engine creates an empty object (the future instance) in memory and immediately begins to initialise the properties declared in the class body, in the order in which they are written:

Let us consider the procedure for initialising class fields using the previous example 3.

•••• none

1. A hidden slot is allocated and the private property **_#privateField_** is written to it;
2. A public property, **_publicField_**, is created with the value  '**I belong to an instance**'

••••

**Stage 2**: Implementing the constructor
Only once all the fields from the class body have been successfully instantiated does the engine proceed to execute the code within the constructor function:

•••• none
3. The line _this.name = name_ is executed, adding another instance property to the instance.
••••

To prove this, let’s do the following: instead of simply assigning string values to properties, we’ll call the ~output()~ function, which will print the name of the variable being initialised to the console.

♦♦♦4♦♦♦

~~~js
function output (stepName, value) {
  console.log(`-> In progress: ${stepName}`)
  return value
}
~~~

♦♦♦5♦♦♦

~~~js
class TestOrder {
  firstField = output('Class field (firstField)', 1)

  constructor () {
    this.secondField = output('Code within the constructor', 2)
  }

  thirdField = output('Class field (thirdField)', 3)
}

const instance = new TestOrder()
~~~

This will allow us to track the order in which the variables are initialised.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type '.help' for more information.
> function output (stepName, value) {
...   console.log(`-> In progress: ${stepName}`)
...   return value
... }
< undefined
> class TestOrder {
...   firstField = output('Class field (firstField)', 1)
...
...   constructor() {
...     this.secondField = output('Code within the constructor', 2)
...   }
...
...   thirdField = output('Class field (thirdField)', 3)
... }
< undefined
> const instance = new TestOrder()
< -> In progress: Class field (firstField)
< -> In progress: Class field (thirdField)
< -> In progress: Code within the constructor
< undefined
~~~

This will allow us to track the order in which the variables are initialised.

___________________________________________________

## ![ico-25 icon] Class expression⟪Class_expression⟫

Declaring classes using a **_^^Class Expression^^_** works in the same way as a **_^^Function Expression^^_**. This syntax makes classes **^^First-Class Citizens^^** in JavaScript — they can be dynamically passed to functions, returned from them, or assigned to variables.
The main difference lies in the scope of the class name and the ease of debugging.

### ![ico-20 icon] Anonymous class expression⟪Anonymous_class_expression⟫

♦♦♦6♦♦♦

~~~js
const User = class {
  #name
  constructor (name = 'Unknown') {
    this.#name = name
  } 
  setName = name => {
    if (!!name) {
      this.#name = name
    } else {
      console.error('Invalid name: ', name)
    }
  }
  getName = () => this.#name
}
~~~

**Class name**: This class does not have its own internal name. However, modern JavaScript engines are clever enough to automatically take the name from the variable in which the class is stored (~User.name === 'User'~).
**Where it is accessible**: Only via the ~User~ variable.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type ".help" for more information.
> const User = class {
...   #name
...   constructor (name = 'Unknown') {
...     this.#name = name
...   }
...   setName = name => {
...     if (!!name) {
...       this.#name = name
...     } else {
...       console.error('Invalid name: ', name)
...     }
...   }
...   getName = () => this.#name
... }
< undefined
> User.name
< 'User'
> const user = new User
< undefined
> user
< User { setName: [Function: setName], getName: [Function: getName] }
> user.getName()
< 'Unknown'
> user.setName('Piter')
< undefined
> user.getName()
< 'Piter'
~~~

___________________________________________________

### ![ico-20 icon] Named class expression⟪Named_class_expression⟫

♦♦♦7♦♦♦

~~~js
const User = class Human {
  #name
  constructor (name = 'Unknown') {
    this.#name = name
  } 
  setName = name => {
    if (!!name) {
      this.#name = name
    } else {
      console.error('Invalid name: ', name)
    }
  }
  getName = () => this.#name
}
~~~

**Class name**: The **~name~** property is now strictly bound to the internal name: ~User.name === 'Human'~.
**Name scope**: The name **~Human~** is only accessible within the body of the class itself (in the constructor or methods). You cannot call ~new Human()~ from outside — you will get a **^^_ReferenceError_^^**. From outside, this class is accessible exclusively via the name **~User~**.

~~~bash
$ node
Welcome to Node.js v22.11.0.
Type ".help" for more information.
> const User = class Human {
...   #name
...   constructor (name = 'Unknown') {
...     this.#name = name
...   }
...   setName = name => {
...     if (!!name) {
...       this.#name = name
...     } else {
...       console.error('Invalid name: ', name)
...     }
...   }
...   getName = () => this.#name
... }
< undefined
> User.name
< 'Human'
~~~

___________________________________________________

At first glance, creating two different names (**~User~** externally and **~Human~** internally) seems confusing, but this approach serves two important practical purposes:

^^^[Debugging and Stack Trace]
^^If an error occurs inside a constructor or method, you will see the exact class name in the browser console.^^
![ico-20 paperclip] ^^For an anonymous class in complex chains or when passed to other modules, the error stack may display ~&lt;anonymous>~.^^
![ico-20 paperclip] ^^For a named class, the logs will always show the specific name: **~Human.constructor~** or **~Human.myMethod~**.^^

~~~js
let User = class {
  static createDefault() { return new User }
}
~~~

~~~demo
> const Student = User
< undefined
> User = null
< null
> Student.createDefault()
! Uncaught TypeError: User is not a constructor
~~~

^^^

^^^[Recursion and static properties]
^^If you need to access a class’s own static methods or call its constructor recursively from within the class, using the internal name **~Human~** protects the code from external modifications.^^
^^^

___________________________________________________

♦♦♦8♦♦♦

~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine (from, to) {
    this.lines.push({ from, to })
    return this
  }

  static of (...lines) {
    return lines.reduce((sketch, line) => sketch.addLine(...line), new Sketch())
  }
}
~~~

The inner name **~Sketch~** is not decoration here: the static **~of()~** makes an instance by that very name. From outside the class is **_Picture_**; inside it is ~Sketch~.

~~~demo
> Picture.name
< 'Sketch'
> const picture = Picture.of(
...   [{ x: 50, y: 50 }, { x: 250, y: 250 }],
...   [{ x: 250, y: 250 }, { x: 100, y: 250 }]
... )
< undefined
> picture.lines.length
< 2
~~~

![ico-20 pin] Here is the protection from renaming promised above, at work. **~of()~** can be taken off the class and called on its own: inside it says ~Sketch~, not ~Picture~, so it depends neither on the outer name nor on what anyone later does with it.

~~~demo
> const makeSketch = Picture.of
< undefined
> makeSketch([{ x: 0, y: 0 }, { x: 10, y: 10 }]).lines.length
< 1
~~~

And outside, the inner name simply does not exist - neither as a class nor as a variable:

~~~demo
> picture instanceof Picture
< true
> picture instanceof Sketch
! Uncaught ReferenceError: Sketch is not defined
~~~

{{{Classes-5.js}}}

___________________________________________________

## ![ico-25 icon] get & set⟪get_&_set⟫

To create computed properties, you need to use getters and setters.
![ico-20 memo] Using the keyword **~get~**, you can declare a getter that returns the value of a computed property.
![ico-20 memo] Using the keyword **~set~**, you can declare a setter that changes the value of a property.

•••• none
^^The getter will be called every time the instance’s property is accessed.^^
^^The setter will be called whenever the identifier of the computed property appears on the left-hand side of an assignment statement.^^
••••

Let’s look at an example of the **~Sketch~** class with a computed property called **~history~**:

♦♦♦9♦♦♦

~~~js
const Sketch = class {
  constructor () {
    let history = []

    Object.defineProperty(this, 'history', {
      get: () => Object.freeze(history),

      set: newHistory => {
        if (!Array.isArray(newHistory)) {
          console.error('Invalid value.')
          return
        }

        const tmp = newHistory
          .filter(item => item.path && Array.isArray(item.path))

        if (!tmp.length) {
          console.error('sketch.history is an array of objects with a required `path` property.')
          return
        }

        history = tmp
      },

      enumerable: true,
      configurable: true
    })
  }
}
~~~

Let’s create an instance of this class and print it to the console:

~~~js
const sketch = new Sketch
console.log(sketch)
~~~

~~~console
▼ Sketch {}
    history: (...)
  ► get history: () => history
  ► set history: newHistory => {…}
  ▼ [[Prototype]]: Object
      ► constructor: class Sketch
      ► [[Prototype]]: Object
~~~

The instance now has its own computable property **~history~**.
Let’s check how the setter for this property works by assigning a value to the computed property:

~~~js
sketch.history = [
  { path: [{ x: 150, y: 250 }, { x: 350, y: 50 }], lineColor: 'red' },
  { path: [{ x: 350, y: 50 }, { x: 100, y: 250 }], lineColor: 'green' },
  '***',
  { val: '***' }
]
~~~

We are deliberately passing incorrect data to the setter, which does not match the data schema of the **~history~** object. Now let’s check what the value of this property will be; in other words, let’s use the getter:

~~~js
console.log(sketch.history)
~~~

~~~console
▼ (2) [{…}, {…}]
  ► 0: {path: Array(2), lineColor: 'red'}
  ► 1: {path: Array(2), lineColor: 'green'}
    length: 2
  ► [[Prototype]]: Array(0)
~~~

Great, our setter has filtered the received values, preventing rubbish from getting into the **~history~** array.

Let’s try to perform the assignment by passing incorrect values:

~~~demo
> sketch.history = 'History'
! Invalid value.
> sketch.history = ['***']
! sketch.history is an array of objects with a required `path` property.
~~~

The setter for the computed property prevented us from corrupting the data, and we will see an exception in the console:

Since **~history~** is a **reference data type**, and a reference is like a master key, let’s check that once we’ve retrieved a reference to **~history~** using a getter, we won’t be able to corrupt it:

~~~demo
> sketch.history.push({ x: 10, y: 20 })
! Uncaught TypeError: Cannot add property 2, object is not extensible
> sketch.history.pop()
! Uncaught TypeError: Cannot delete property '1' of [object Array]
~~~

___________________________________________________

## ![ico-25 icon] Loss of context⟪Loss_of_context⟫

![ico-20 pin] In strict mode, implicit call context passing does not occur.

![ico-25 pin] Context loss (~_undefined_~) occurs because all code within the class body is executed in  **~strict mode~**, even though there is no explicit 'use strict'  directive in the class code.

•••• none
In the absence of an explicit reference to the object calling the method
in strict mode, _this_ will not be a reference to the global object **window**.
In strict mode, _this_ will be _undefined_.
••••

Let’s go back to Example 5:

~~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine (points) {
    this.lines.push(points)
  }
}

const picture = new Picture
~~~~

![ico-20 warn] Context loss always occurs if a reference to a method is assigned to a new variable:

~~~demo
> const addLine = picture.addLine
< undefined
> addLine([{ x: 50, y: 50 }, { x: 250, y: 250 }])
! Uncaught TypeError: Cannot read properties of undefined (reading 'lines')
~~~

Let’s declare the method **~drawLine~** using an arrow function:

♦♦♦10♦♦♦

~~~js
const Picture = class Sketch {
  constructor () {
    this.lines = []
  }

  addLine = (points) => {
    this.lines.push(points)
  }
}
~~~

Now, the call context of the inherited method **~drawLine~** is determined at the time the instance is created, and it can no longer be changed.
And at the time the instance is created, as we already know, the call context will be a reference to the instance being created.

Once the **~test~** function has been called, a line will be drawn on the canvas.

~~~demo
> const picture = new Picture()
< undefined
> const test = picture.addLine
< undefined
> test([{ x: 50, y: 50 }, { x: 250, y: 250 }])
< undefined
~~~

___________________________________________________

♦♦♦11♦♦♦

~~~js
class User {
  constructor (name) {
    this.name = name || 'unknown'
  }

  addProperties (props) {
    if (!Array.isArray(props)) {
      console.error('The argument must be an array.')
      return
    }

    function setProp (prop) {
      try {
        this[prop.name] = prop.value
      } catch (err) {
        console.error(err.message)
      }
    }

    for (const prop of props) {
      setProp(prop)
    }
  }
}
~~~

~~~demo
> const user = new User('Piter')
< undefined
> user.addProperties([{ name: 'country', value: 'UA' }])
! Cannot set properties of undefined (setting 'country')
~~~

•••• none
In this example, the context is lost in the function **_setProp()_**,  declared within the method **_addProperties_**
(an inner function does not inherit the call context of its parent).
••••

Let’s make a few changes to the example code: let’s turn **~setProp()~** into an arrow function:

~~~js
class User {
  constructor (name) {
    this.name = name || 'unknown'
  }

  addProperties (props) {
    if (!Array.isArray(props)) {
      console.error('The argument must be an array.')
      return
    }

    const setProp = (prop) => {
      try {
        this[prop.name] = prop.value
      } catch (err) {
        console.error(err.message)
      }
    }

    for (const prop of props) {
      setProp(prop)
    }
  }
}
~~~

The arrow function **~setProp()~** is declared within the **~addProperties~** method, the call context of which is a reference to an instance. At the time of declaration, the arrow function receives the call context from the **~addProperties~** method, and this context cannot be changed thereafter.

~~~demo
> const user = new User('Piter')
< undefined
> user.addProperties([{ name: 'country', value: 'UA' }])
< undefined
> user
< ► User {name: 'Piter', country: 'UA'}
~~~

___________________________________________________

## ![ico-25 icon] Inheritance⟪Inheritance⟫

### ![ico-20 icon] extends⟪extends⟫

The keyword **~_extends_~** is used to create a subclass.

•••• none
![ico-20 smile] The nightmare of creating a chain of prototypes is now a thing of the past. <br />You no longer need to manually perform a whole host of operations using **Object.create** and **Object.setPrototypeOf**.<br />You no longer need to rack your brains over why a child class loses its _prototype.constructor_ property and why the parent class’s static properties aren’t inherited.
The **_extends_** keyword makes the process of creating a prototype chain declarative, safe and monolithic, transforming complex, low-level ‘manual’ assembly into a concise and straightforward construct. <br />The **_extends_** syntax hides several mandatory steps under the bonnet, which you would otherwise have to write yourself when using **Object.create** or **Object.setPrototypeOf**.
••••

^^^[]
![ico-20 warn] ^^**Object.create** only links the prototype of the child to that of the parent. The parent’s static methods are not automatically inherited by the child class.^^
![ico-20 warn] ^^Using **Object.setPrototypeOf** to change the prototype of an already created object is an extremely slow operation in JavaScript. It breaks the engine’s internal optimisations (hidden classes) for all subsequent operations on that object.^^
![ico-20 warn] ^^When overwriting the prototype via ~Object.create(Parent.prototype)~, the ~Child.prototype.constructor~ property is completely erased. Unless it is restored manually, a check on ~instance.constructor~ will incorrectly return ~Parent~.^^
^^^

♦♦♦12♦♦♦

~~~js
class Provider extends Array {
  constructor () {
    super();
    ['Google', 'Mozilla', 'Opera', 'Safari', 'IE']
      .forEach((item, index) => { this[index] = item })
  }

  valueOf () {
    return this.length
  }
}
~~~

![ico-25 warn] ^^Note that in the class constructor, the first thing we do is call the parent class’s constructor using **~super()~**.^^

^^Let’s create an instance of the **Provider** class^^

~~~js
let provider = new Provider
~~~

^^Let’s look at the prototype chain:^^

~~~console

▼ Provider(5) ['Google', 'Mozilla', 'Opera', 'Safari', 'IE']
    0: 'Google'
    1: 'Mozilla'
    2: 'Opera'
    3: 'Safari'
    4: 'IE'
    length: 5
  ▼ [[Prototype]]: Array
      ► constructor: class Provider
      ► valueOf: ƒ valueOf()
      ► [[Prototype]]: Array(0)
~~~

^^Now let’s test the instance:^^

~~~demo
> provider instanceof Provider
< true
> provider instanceof Array
< true

> provider + 5
< 10
> provider * 3
< 15
~~~

___________________________________________________

♦♦♦13♦♦♦

~~~js
const BaseClass = class Canvas {
  constructor (w = 300, h = 300) {
    Canvas.create(w, h)
  }

  static #context = null

  static getContext = () => this.#context

  static create (width, height) {
    if (this.#context) return

    // Одна канва на страницу, а не по канве на каждый запуск примера:
    // найдём свою по id, и только если её нет - создадим.
    const canvas = document.querySelector('#demo-canvas') || Object.assign(
      document.body.appendChild(document.createElement('canvas')),
      { id: 'demo-canvas' }
    )

    Object.assign(canvas, { width, height })
    this.#context = canvas.getContext('2d')
    this.#context.clearRect(0, 0, width, height)
  }

  setLineWidth (width = 2) {
    const context = Canvas.getContext()
    context.lineWidth = width 
  }
  setLineColor (color = '#09b') {
    const context = Canvas.getContext()
    context.strokeStyle = color
  }
  setFillColor (color = '#ff0') {
    const context = Canvas.getContext()
    context.fillStyle = color 
  }

  drawLine (points, lineWidth, lineColor) {
    const context = Canvas.getContext()
    context.beginPath()
    this.setLineWidth(lineWidth)
    this.setLineColor(lineColor)
    context.moveTo(points[0].x, points[0].y)
    context.lineTo(points[1].x, points[1].y)
    context.stroke()
  }
}
~~~

♦♦♦extends♦♦♦

~~~js
class ExtendedCanvas extends BaseClass {
  drawCircle (center, radius, lineWidth, lineColor, fill) {
    const context = BaseClass.getContext()
    context.beginPath()
    this.setLineWidth(lineWidth)
    this.setLineColor(lineColor)
    this.setFillColor(fill)
    context.arc(center.x, center.y, radius, 0, 2 * Math.PI)
    context.stroke()
    context.fill()
  }
}

const newCanvas = new ExtendedCanvas()
newCanvas.drawCircle({ x: 100, y: 100 }, 100)
newCanvas.drawLine([{ x: 20, y: 20 }, { x: 300, y: 400 }], 5, '#f0f')
~~~

{{{Classes-extends-1.js}}}

~~~console
▼ ExtendedCanvas {}
  ▼ [[Prototype]]: Canvas
    ► constructor: class ExtendedCanvas
    ► drawCircle: ƒ drawCircle(center, radius, lineWidth, lineColor, fill)
    ▼ [[Prototype]]: Object
      ► constructor: class Canvas
      ► drawLine: ƒ drawLine(points, lineWidth, lineColor)
      ► setFillColor: ƒ setFillColor(color = '#ff0')
      ► setLineColor: ƒ setLineColor(color = '#09b')
      ► setLineWidth: ƒ setLineWidth(width = 2)
      ► [[Prototype]]: Object
~~~

••••none
Обратите внимание, что метод **_drawCircle()_** находится в прототипе экземпляра
(что логично, поскольку это собственный метод дочернего класса)
а унаследованный метод **_drawLine()_** родительского класса **Canvas** находится в прототипе прототипа
(which corresponds to the prototype model of inheritance – we have obtained a chain of prototypes).
••••

___________________________________________________

### ![ico-20 icon] instanceof⟪instanceof⟫

The **~_instanceof_~** operator answers whether an object was made by this class - or by any of its ancestors. It walks the prototype chain; it does not compare names.

~~~demo
> class Animal {}
< undefined
> class Dog extends Animal {}
< undefined
> const dog = new Dog()
< undefined
> dog instanceof Dog
< true
> dog instanceof Animal
< true
> dog instanceof Array
< false
~~~

That is why **~dog instanceof Animal~** is **~_true_~** as well: **~Animal~** stands in the same chain, and the check climbs it all the way up.

![ico-20 warn] The check looks at the chain, not at whoever called **~_new_~**. Replace an object's prototype after it was made and the answer changes. **~_instanceof_~** says what is in the chain now, not who made it.

___________________________________________________

### ![ico-20 icon] super⟪super⟫

Methods of the parent class are accessible in the child class via the keyword **~_super_~**.

The usual (non-static) methods of the parent class are inherited and accessible to the child object via ~_this_~. The **~_super_~** keyword is only required for these methods when a method with the same name exists on the instance (or in the child class) and it is necessary to call the parent version.

The situation is different with static methods (**~_static_~**). There are two ways to call a static method of the parent class: using the keyword **~_super_~** or by specifying the parent class’s name.
![ico-25 warn] In static methods, ~_this_~ refers to the class in which the method is called. If a static method of the parent class is called using the keyword **~_super_~**, then ~_this_~ will refer to the child class.
Thus, static methods are inherited, but the context of the call in them will be a reference to the class in which the method is called.

![ico-25 warn] It is important to remember that you can only call static methods of the parent class using the **~_super_~** keyword from within static methods of the child class.

♦♦♦14♦♦♦

~~~js
const BaseClass = class Canvas {
  constructor (w = 300, h = 300) {
    Canvas.create(w, h)
  }

  static #context = null

  static getContext = () => this.#context

  static create (width, height) {
    if (this.getContext()) return

    // Одна канва на страницу, а не по канве на каждый запуск примера.
    const canvas = document.querySelector('#demo-canvas') || Object.assign(
      document.body.appendChild(document.createElement('canvas')),
      { id: 'demo-canvas' }
    )

    Object.assign(canvas, { width, height })
    this.#context = canvas.getContext('2d')
    this.#context.clearRect(0, 0, width, height)
  }

  static setLineWidth (width = 2) {
    this.getContext().lineWidth = width 
  }
  static setLineColor (color = '#09b') {
    this.getContext().strokeStyle = color
  }
  static setFillColor (color = '#ff0') {
    this.getContext().fillStyle = color
  }
}
~~~

◘◘ ![ico-25 cap] **~_extends_~** ◘◘

~~~js
class ExtendedCanvas extends BaseClass {
  constructor (w, h) {
    super(w, h)
  }
  static config (lineWidth, lineColor, fill) {
    super.create(360, 280)
    super.setLineWidth(lineWidth)
    super.setLineColor(lineColor)
    super.setFillColor(fill)
  }
  static drawLine (points, lineWidth, lineColor) {
    const context = super.getContext()
    this.config(lineWidth, lineColor)
    context.moveTo(points[0].x, points[0].y)
    context.lineTo(points[1].x, points[1].y)
    context.stroke()
  }
  static drawCircle (center, radius, lineWidth, lineColor, fill) {
    const context = super.getContext()
    this.config(lineWidth, lineColor, fill)
    context.arc(center.x, center.y, radius, 0, 2 * Math.PI)
    context.stroke()
    context.fill()
  }
}
~~~

^^![ico-20 speach] Let’s create an instance of the child class:^^

~~~js
BaseClass.create(400, 400)
ExtendedCanvas.drawCircle({ x: 110, y: 110 }, 100, 8, '#f50', '#ff7')
ExtendedCanvas.drawLine([{ x: 20, y: 20 }, { x: 220, y: 220 }], 5, '#f0f')
~~~

^^![ico-20 speach] and call its method **~drawLine()~**^^

^^![ico-20 speach] Now the line will be drawn with the specified thickness.^^

___________________________________________________

### ![ico-20 icon] super()⟪super_2⟫

In the previous examples, we did not use the constructor of the derived class

![ico-20 warning] When you need to add your own properties to an instance of the derived class, this cannot be done without a constructor.

![ico-20 warning] The first thing you need to do in the constructor of the derived class is to call the **~super()~** method

![ico-20 pin] Why must **~super()~** come first? Carrying out a subclass’s ~_[[Construct]]_~, the engine does not make the object itself: it hands that step to the parent’s constructor, and that happens inside **~super()~**. Until **~super()~** is called there is no object yet — and touching ~_this_~ throws a **^^_ReferenceError_^^**.

♦♦♦15♦♦♦

~~~js
const Sketch = class {
  constructor () {
    this.lines = []
  }

  addLine (from, to) {
    this.lines.push({ from, to })
  }
}

class Shaded extends Sketch {
  constructor () {
    super ()
    this.history = []
  }
}
~~~

Otherwise, an exception will be thrown:

~~~console
! Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor
~~~

___________________________________________________


^^![ico-25 pin] Ключевое слово **_super_** работает и без классов — в обычных
объектах, через их прототип. Это отдельная тема, и она вынесена на свою
страницу:^^

[%%%super в литералах объектов%%%](page/super-in-object-literals)

## ![ico-25 icon] static⟪static⟫

Static methods of a class are declared using the **~_static_~** keyword.

•••• warn
![ico-25 warn] These methods can only be called as class methods
![ico-25 warn] Within a static method, _this_ refers to the class constructor, not to an instance.
••••

♦♦♦16♦♦♦

~~~js
class Canvas {
  constructor () {
    this.canvas = Canvas.createCanvas()
    this.area = this.canvas.getContext('2d')
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: 'background: #ddd; margin-inline: 32px'
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }
}
~~~

In this example, the static method **~createCanvas~** of the **~Canvas~** class creates a canvas and inserts it into the document body, and adds a **~resize~** event listener to it.
Once an instance has been created and the **~resize~** event listener has been attached to the global **~window~** object, the instance will respond to changes in the width of the browser window.

~~~js
const picture = new Canvas()
window.onresize = function () {
  picture.canvas.dispatchEvent(new Event('resize'))
}
~~~

Let’s refine this example a little. Let’s add a static property called **~instances~** to the **~Canvas~** class, in which all created instances will be registered, as well as a static property called **~listener~**, which will be set to **~_true_~** if a listener for the ~resize~ event is attached to the global **~window~** object.
Let’s also add a static method called **~setListener~** to the **~Canvas~** class, which sets a listener for the ~resize~ event on the global **~window~** object if the static property **~listener~** is set to **~_false_~**.

♦♦♦17♦♦♦

~~~js
class Canvas {
  constructor () {
    this.constructor.instances.add(this)
    this.canvas = this.constructor.createCanvas()
    this.area = this.canvas.getContext('2d')
  }

  static instances = new Set()
  static listener = false

  static setListener () {
    if (this.listener) {
      console.log('The listener is already enabled.')
      return
    }
    window.onresize = function () {
      const event = new Event('resize')
      Canvas.instances
        .forEach(instance => instance.canvas.dispatchEvent(event))
    }
    this.listener = true
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: `
        background: #ddd;
        margin: 32px;
        border: solid 1px #777;
      `
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }
}
~~~

Please note that the ~resize~ event listener for the global **~window~** object, which is set using the **~setListener~** class’s static method, creates and dispatches the ~resize~ event for all registered instances of the **~Canvas~** class.
In the instance constructor, we register the instance in the class’s static property **~instances~**, and call the class’s static method **~createCanvas~**, which creates a ~canvas~ and adds a ~resize~ event listener to it.

___________________________________________________

### ![ico-20 icon] Where the leak is⟪Where_the_leak_is⟫

The **~instances~** registry holds its instances by an **ordinary, strong reference**. The class lives as long as the page does - so not one registered instance will ever be collected. Not one, not ever.

![ico-20 pin] And there are two such references. **~Canvas.instances~** holds the object itself, and the handler in **~window.onresize~** is a closure with **~Canvas~** inside it. Both outlive any instance.

~~~demo
> const first = new Canvas()
< undefined
> const second = new Canvas()
< undefined
> Canvas.instances.size
< 2
> first.canvas.remove()
< undefined
> Canvas.instances.size
< 2
~~~

Taking the canvas out of the document is not enough: the instance is still in the registry, and in it **~this.area~**, the drawing context. The canvas bitmap stays in memory with it - megabytes for every thousand by thousand pixels.

There are two cures. One is to deregister by hand: a method that takes the canvas out of the document and strikes the instance off the registry. It is simple, and it has to be remembered. The other is to keep weak references in the registry, and that is below.

![ico-25 warn] In the example above, there is a serious risk of memory leaks.

^^^[Memory leaks]

To ensure that objects are properly registered in the class registry, whilst allowing them to be bypassed without causing memory leaks, use **~FinalizationRegistry~** is used, together with **~Set~** and **~WeakRef~**. This allows references to objects to be automatically removed from the registry as soon as they are collected by the garbage collector.^^
^^For a Canvas instance to be collected by the garbage collector, you must:<br/>• Call the clear method (remove the element from the DOM tree);<br/>• Set all variables that reference this instance to _null_.^^


| [![ico-20 link] **~FinalizationRegistry~**⯈](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry) | [![ico-20 link] **~WeakRef~**⯈](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef) |

~~~js
class Canvas {
  constructor () {
    const ref = new WeakRef(this)
    Canvas.#registry.add(ref)
    Canvas.#cleaner.register(this, ref)
    this.canvas = this.constructor.createCanvas()
    this.area = this.canvas.getContext('2d')
    
    Canvas.setListener()
  }

  static #registry = new Set()
  static #listener = false

  static #cleaner = new FinalizationRegistry((ref) => {
    Canvas.#registry.delete(ref)
    console.log('The object has been removed from memory; the registry has been cleared!')
  })

  static setListener () {
    if (this.#listener) return // Если слушатель уже есть, ничего не делаем
    
    window.onresize = function () {
      const event = new Event('resize')
      Canvas.#registry.forEach(ref => {
        const instance = ref.deref()
        if (instance && instance.canvas) {
          instance.canvas.dispatchEvent(event)
        }
      })
    }
    this.#listener = true
  }

  static getAliveInstances() {
    const alive = []
    for (const ref of this.#registry) {
      const obj = ref.deref()
      if (obj) alive.push(obj)
    }
    return alive
  }

  static createCanvas () {
    const elem = document.body
      .appendChild(document.createElement('canvas'))
    Object.assign(elem, {
      width: window.innerWidth - 64,
      height: 400,
      style: `
        background: #ddd;
        margin: 32px;
        border: solid 1px #777;
      `
    })
    elem.addEventListener('resize', function () {
      this.width = window.innerWidth - 64
    })
    return elem
  }

  destroy () {
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas)
    }
    this.canvas = null
    this.area = null
  }
}

const first = new Canvas()
const second = new Canvas()
~~~

^^^

___________________________________________________

♦♦♦18♦♦♦

~~~js
class Canvas {
  constructor () {
    this.canvas = document.body.appendChild(document.createElement('canvas'))
    Canvas.resizeCanvas ()
  }

  static resizeCanvas (event) {
    console.log(`name: '${this.name}'`)
  }
}

var pict = new Canvas()
window.onresize = Canvas.resizeCanvas
~~~

When the method **_~resizeCanvas()~_** is called from the constructor, it will output the following to the console:

••name: 'Canvas'••

Resize the browser window
Now the method **_~resizeCanvas()~_** will be called in the global scope and the following will be printed to the console:

••name: ''••

because ~_this_~ inside **_~resizeCanvas()~_** now points to the global object (**~window~**).

___________________________________________________

## ![ico-25 icon] Under the bonnet⟪Under_the_bonnet⟫

Everything above is how a class is used. What follows is three facts about what it actually is - without them it is hard to see why it behaves the way it does.

### ![ico-20 icon] A class is a function⟪A_class_is_a_function⟫

Not ‘almost a function’, not ‘a wrapper around one’. **~_typeof_~** answers literally:

~~~demo
> class User {}
< undefined
> typeof User
< 'function'
~~~

Class syntax is a convenient way of writing what used to be written by hand: a constructor function with its methods on its **~_prototype_~**. The engine does the same thing, only more strictly and in fewer words.

___________________________________________________

### ![ico-20 icon] Methods are not enumerable⟪Methods_are_not_enumerable⟫

Methods put on the **~_prototype_~** are given **~enumerable: false~**. A **~for..in~** loop therefore does not see them and **~Object.keys()~** does not list them - unlike the instance fields.

~~~demo
> class User {
...   name = 'Piter'
...   login () { console.log('in') }
... }
< undefined
> const user = new User()
< undefined
> Object.keys(user)
< ► ['name']
> Object.keys(User.prototype)
< ► []
> User.prototype.login
< ƒ login () { console.log('in') }
~~~

![ico-20 pin] This is deliberate: going over an object, one almost always wants its data and not its behaviour. The method has not gone anywhere - it is there and it is callable, it simply does not turn up in the loop.

___________________________________________________

### ![ico-20 icon] Statics inherit by a chain of their own⟪Statics_inherit_by_a_chain_of_their_own⟫

Static methods reach the heir as well - the same prototype machinery, but between the classes themselves rather than between their instances.

~~~demo
> class Animal {
...   static kind () { return 'animal' }
... }
< undefined
> class Dog extends Animal {}
< undefined
> Dog.kind()
< 'animal'
> Object.getPrototypeOf(Dog) === Animal
< true
> Object.getPrototypeOf(Dog.prototype) === Animal.prototype
< true
~~~

![ico-20 pin] **~_extends_~** ties two chains at once: ~Dog.prototype~ inherits from ~Animal.prototype~, which is about the instances, and ~Dog~ itself inherits from ~Animal~, which is about the statics. Two inheritances in one word.

___________________________________________________

## ![ico-25 cap] Example SVG⟪Example_SVG⟫

In this example, we will be working with [svg](external/svg) graphics.
^^**SVG** is a type of _XML_ markup that has its own namespace, which can be embedded within HTML5.^^
^^![ico-20 warn] For SVG elements to work correctly, the browser must interpret them within the **SVG** namespace.^^

^^^[createElementNS()]

^^![ico-20 warn] To dynamically create SVG elements, you must use the **~createElementNS()~** method specifying a namespace reference (**~NS~** - namespace)^^

^^This is necessary for the browser to correctly interpret and display ~svg~ elements.^^

| The first argument | a reference to the namespace (~http://www.w3.org/2000/svg~) |
| The second argument | the name of the element’s tag within that namespace |

^^For example, to correctly create a container for an SVG graphic:^^

~~~js
document.createElementNS('http://www.w3.org/2000/svg', 'svg')
~~~

^^![ico-20 warn] If you use the standard method ~createElement()~, the browser will interpret it within the HTML namespace by default.^^

**^^Valid Namespace URIs:^^**

| **^^HTML^^** | ^^http://www.w3.org/1999/xhtml^^ |
| **^^SVG^^**  | ^^http://www.w3.org/2000/svg^^   |

^^^

~~~demo
> const svg = document.createElement('svg')
< undefined
> svg.namespaceURI
< 'http://www.w3.org/1999/xhtml'
> const picture = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
< undefined
> picture.namespaceURI
< 'http://www.w3.org/2000/svg'
~~~

___________________________________________________

#### ![ico-20 icon] Base class⟪Base_class⟫

Let’s create a class **~SVG~** which will create an SVG element:

~~~js
class SVG {
  constructor (w, h) {
    SVG.createCanvas()
    SVG.setSize(w, h)
  }
  static #canvas = null
  static #attrs = {
    line: ['x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width'],
    circle: ['cx', 'cy', 'r', 'stroke', 'stroke-width', 'fill']
  }

  static createCanvas () {
    if (this.#canvas) return
    this.#canvas = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    document.body.appendChild(SVG.#canvas)
  }

  static getCanvas () {
    return this.#canvas
  }

  static getAttrs (figure) {
    return this.#attrs[figure]
  }

  static setSize (w, h) {
    this.#canvas.setAttribute('width', w)
    this.#canvas.setAttribute('height', h)
  }

  drawFigure (figure, params) {
    if (!SVG.getAttrs(figure)) {
      console.error('Invalid figure:', figure)
    }
    const elem = document.createElementNS('http://www.w3.org/2000/svg', figure)
    SVG.getCanvas().appendChild(elem)
    for (const attr of SVG.getAttrs(figure)) {
      if (params[attr]) {
        elem.setAttribute(attr, params[attr])
      }
    }
    return elem
  }
}
~~~

••••none
Please note that the _svg_ container is a static private property (**_#canvas_**) of the **SVG** class and is created using the static method **_createCanvas_**. It is created only once.
The **SVG** class also has a static private property **_#attrs_** that describes the valid attributes for each type of figure.
Since access to private static properties of a class is only possible within the static methods of that class, we create static methods **_getCanvas_** and **_getAttrs_** to access these properties.
••••

You can test the class as follows:

~~~js
const picture = new SVG(360, 360)
picture.drawFigure('circle', {
  cx: 100,
  cy: 150,
  r: 80,
  stroke: '#090',
  'stroke-width': 5,
  fill: '#ff0d'
})
const image = new SVG(300, 300)
image.drawFigure('line', {
  x1: 20,
  y1: 30,
  x2: 180,
  y2: 270,
  stroke: '#f50',
  'stroke-width': 4
})
~~~

{{{Classes-3.js}}}

___________________________________________________

#### ![ico-20 icon] Subclass⟪Subclass⟫

Now let’s create a subclass **~ExtendedSVG~** that inherits from a parent class **~SVG~**:

~~~js
class ExtendedSVG extends SVG {
  constructor () {
    super(420, 420)
  }

  line (x1, y1, x2, y2, stroke = '#777', strokeWidth = 2) {
    super.drawFigure('line', {
      x1,
      y1,
      x2,
      y2,
      stroke,
      'stroke-width': strokeWidth
    })
  }
  circle (cx, cy, r, stroke = '#777', strokeWidth = 2, fill = '#fff5') {
    super.drawFigure('circle', {
      cx,
      cy,
      r,
      stroke,
      'stroke-width': strokeWidth,
      fill
    })
  }
}
~~~

In the constructor of the child class, we’ll call the method **~super()~** to create an **&lt;svg&gt;** container with the required dimensions.
••![ico-25 speach] The method **_super()_** must be called first in the constructor, as the value of _this_ will not be defined.••

![ico-20 speach] Let’s check how the extended class **~ExtendedSVG~** works:

~~~js
const canvas = new ExtendedSVG
const picture = new ExtendedSVG

canvas.circle(150, 150, 100, '#090', 5, '#ff0d')
picture.line(20, 30, 180, 270, '#f50', 4)
~~~

{{{Classes-4.js}}}

___________________________________________________

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? Which of the following statements is true of a class expression?

+ It can be either named or anonymous, and is not subject to hoisting.
= That’s right! A class expression can be anonymous or have a name that is only accessible within the class itself. Until its own line is reached, the class is in a temporal dead zone, and attempting to access it results in a **ReferenceError**.

- It must have a unique name in the global scope.
= Incorrect. A class expression can be completely anonymous.

- It is automatically hoisted to the very top of the scope.
= Incorrect. Classes (both declarations and expressions) are in the temporal dead zone until they are initialised in the code.

- It cannot be assigned to a variable or passed as a function argument.
= Incorrect. The main feature of a Class Expression is the ability to assign it to variables and pass it anywhere as a normal value.

? What special symbol is used in modern JavaScript syntax to declare truly private properties and methods within a class?

- The keyword **private** before the property name.
= Incorrect. In JavaScript, the keyword **private** is not used at the field syntax level for encapsulation.

- An underscore **_** at the start of the name.
= Incorrect. The underscore **_** is merely a convention amongst developers, which in no way prevents external access to the property.

+ The hash symbol **#** at the start of a property or method name.
= Correct! The **#** prefix makes fields and methods truly private at the JavaScript engine level.

- A dollar sign **$** before the name.
= Incorrect. The **$** symbol has no special built-in meaning for privacy in classes (although it is sometimes used in libraries such as jQuery).

? Which of the following statements about static methods (**static**) in JavaScript classes is correct?

- Static methods are automatically copied to every new instance of the class that is created.
= Incorrect. Static methods belong to the class itself (the constructor), not to its individual instances.

+ Static methods are called on the class itself, not on its instances, and ~_this_~ within them refers to the class constructor.
= Correct! You call them via the class name (_Class.method()_), and the keyword ~_this_~ within a static method refers to the class itself.

- Static methods cannot be called unless at least one instance of the class has been created in the code.
= Incorrect. On the contrary, static methods exist independently of whether any instances have been created.

- Static methods are always private by default.
= Incorrect. By default, static methods are public unless the **#** symbol is explicitly placed before their name.

? What happens if you detach a method of a normal class from its instance and call it as a normal function (for example, `_const fn = instance.method; fn()_`)?

- ~_this_~ within the method will automatically remain bound to the class instance.
= Incorrect. When a method is separated from its object, it loses its reference to its original object (‘context loss’).

- A syntax error will occur as early as the script compilation stage.
= Incorrect. Syntactically, passing a method as a function is perfectly valid; the problem will only become apparent at runtime.

- ~_this_~ inside a method will always point to the global **window** object in all execution modes.
= Incorrect. Class bodies in JS always execute in strict mode, so when context is lost, ~_this_~ does not become a reference to the global object.

+ ~_this_~ inside a method will lose its context and, in strict mode, will become ~_undefined_~.
= Correct! As classes operate in _strict mode_, when a method is called as a regular function, the value of ~_this_~ is lost and becomes ~_undefined_~, which will result in an exception when attempting to access properties via ~_this_~.

? Where in modern JS syntax is it permitted to declare public class instance fields?

+ Directly within the class body (outside methods and the constructor).
= Correct! The **Class Fields** standard allows public properties to be declared directly within the class body without using `this` or the constructor.

- Only within the _constructor_ method, with the ~_this_~ keyword required.
= Incorrect. Although historically this was done in this way, modern syntax allows the initialisation of fields to be moved outside the constructor.

- Exclusively in the class prototype after it has been fully declared using a dot.
= That is incorrect. A property on the _prototype_ is a single value shared by all instances, rather than a property of a specific instance, and has nothing to do with the syntax of class properties.

- Only within the special static block **_~static~_** {}.
= Incorrect. The static block is intended for initialising static class variables, not public instance fields.

♣♣♣♣

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ Clicking the button should change the text on it to show the number of clicks. However, the code isn’t working. Please fix it.
class CustomButton {
  constructor (label) {
    this.label = label
    this.clicks = 0
    this.elem = document.createElement('button')
    this.elem.textContent = this.label
    this.elem.addEventListener('click', this.handleClick)
    document.body.appendChild(this.elem)
  }

  handleClick () {
    this.clicks++
    this.textContent = `Clicked: ${this.clicks}`
  }
}

const btn = new CustomButton('Click me!')
???
? 2 | The button has appeared on the page
document.querySelector('button') !== null

? 2 | Clicking it increments the counter
document.querySelector('button').click()
btn.clicks === 1

? 2 | The text on the button changes when clicked and shows the number of clicks
document.querySelector('button').textContent === 'Clicked: 1'

? 3 | The task has been solved without using `bind`
/handleClick\s*=\s*[(\w$]/.test(SOURCE) && !/\.bind\s*\(/.test(SOURCE)
♠♠♠♠

♠♠♠♠ Вызов UserTracker.logAction('login') падает с TypeError, хотя статический метод increment() наследуется нормально. Разберись почему и почини — счётчик должен остаться приватным и быть одним на всех наследников.
const Tracker = class {
  static #count = 0

  static increment () {
    this.#count++
    console.log(`Total events tracked: ${this.#count}`)
  }
}

class UserTracker extends Tracker {
  static logAction (action) {
    console.log(`Action: ${action}`)
    this.increment()
  }
}

UserTracker.logAction('login')
???
? 2 | действие попадает в консоль, без исключения
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('login') } finally { console.log = real }
seen.some((line) => line.includes('login'))

? 4 | счётчик действительно растёт на каждом вызове
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('a'); UserTracker.logAction('b') } finally { console.log = real }
const n = (seen.join(' ').match(/\d+/g) || []).map(Number)
n.length >= 2 && n[n.length - 1] === n[n.length - 2] + 1

? 4 | счётчик один на всех: любой наследник, а не только UserTracker, продолжает общий счёт, а не начинает свой
class SecondTracker extends Tracker {
  static logAction (action) { this.increment() }
}
const seen = []
const real = console.log
console.log = (...a) => seen.push(String(a[0]))
try { UserTracker.logAction('a'); SecondTracker.logAction('b') } finally { console.log = real }
const n = (seen.join(' ').match(/\d+/g) || []).map(Number)
n.length >= 2 && n[n.length - 1] === n[n.length - 2] + 1

? 2 | счётчик остался приватным (static #count)
/static\s+#count/.test(SOURCE)
♠♠♠♠

___

◘◘**![ico-20 hw] Quest 3**◘◘

~~~js
function createModelFactory (prefix) {
  return class DBModel {
    constructor (id) {
      this.dbId = `${prefix}_${id}`
    }
    
    static getModelName() {
      return DBModel.name
    }
  }
}

const OrderModel = createModelFactory('ORD')
const userOrder = new OrderModel('1024')

console.log(OrderModel.getModelName())
~~~

→→→ What will `OrderModel.getModelName()` return? | 'OrderModel', 'DBModel', TypeError, 'ORD_1024', undefined | DBModel →→→
___________________________________________________

[![ico-30 hw] Quiz](quiz/classes)
