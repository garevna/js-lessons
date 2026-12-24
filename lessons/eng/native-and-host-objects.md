# ![ico-30 study] JS objects⟪JS_objects⟫

___

## ![ico-25 icon] Native and host JS objects⟪Native_and_host_JS_objects⟫

Remember the theatre from the lesson [The stack and the heap](page/stack-and-heap): functions are actors, the call stack is the stage. The company is on tour: it plays in one theatre, then in another. It carries its own props in a suitcase, but the building, the lights and the curtain are different in every theatre.

**Native** objects are the props from the suitcase. They are described in the language specification, and the engine brings them ready-made to any environment: to the browser, to Node.js. Such ready-made objects are called **built-in**. The objects our code creates are native too.

^^^[Built-in objects]
**Objects**
     **~Math~**
     ~JSON~
**Constructors**
     **~Object~**
     **~Function~**
     **~Array~**
     **~String~**
     **~Number~**
     **~Boolean~**
     **~Date~**
     ~RegExp~
     **~Error~**
     **~Map~**
     **~Set~**
     **~Promise~**
     **~Proxy~**
     ...
^^^

**Host objects** are the theatre building. They are provided by the environment the code runs in: the host is the one who receives the company. In the browser these are the BOM and DOM objects:

^^^[Host objects]
**Objects**
     **~window~**
     **~document~**
     ~history~
     ~location~
     **~console~**
     ...
**Constructors**
     ~Event~
     ~HTMLElement~
     ~XMLHttpRequest~
     ~FormData~
     ...
^^^

![](illustrations/native-host-eng.svg)

~~~demo
> typeof Math
< 'object'
> typeof window
< 'object'
~~~

Both lines gave **~'object'~**. But run them in Node.js and the second one gives **~'undefined'~**: there is no **~window~** in that theatre. **~Math~**, though, is everywhere: it came in the suitcase.

![ico-20 warn] Constructors are functions, so **~console.log~** shows only **~ƒ Promise() { [native code] }~**. To unfold the tree of their properties, use **~console.dir~**:

~~~js
console.dir(Promise)
console.dir(XMLHttpRequest)
~~~

An object can be created in two ways:

![ico-20 green-ok] with an object literal
![ico-20 green-ok] with a constructor

___

## ![ico-25 icon] Object literal⟪Object_literal⟫

We already wrote objects in curly braces in the lesson [Data structures](page/data-structures#Objects): properties separated by commas, each one **~name: value~**, access with a dot or in square brackets. Such a notation is called an **object literal**: the object is written right in the code. When the engine meets a literal, it creates an object in the heap and returns a reference to it:

◘◘![ico-25 cap] **1**◘◘

~~~js
var figure = {
  type: 'circle',
  radius: 100,
  color: 'red'
}
~~~

~~~demo
> figure.type
< 'circle'
> figure.color = 'blue'
< 'blue'
> figure.color
< 'blue'
~~~

What matters here is something else: any code that has a reference to **~figure~** can read and change the property.

Such properties are called **public**: they are open to anyone who has a reference to the object. How to hide data from prying eyes is covered in the section [Public and private properties](page/native-and-host-objects#Public_and_private_properties).

___

### ![ico-20 icon] Own properties⟪Own_properties⟫

Every object is like a capsule: its properties lie inside and belong to it alone. Let’s create a second capsule, with the same property names but different values:

◘◘![ico-25 cap] **2**◘◘

~~~js
var figure2 = {
  type: 'circle',
  radius: 50,
  color: 'green'
}
~~~

~~~demo
> figure.radius
< 100
> figure2.radius
< 50
~~~

**~figure~** and **~figure2~** have the same names, but each capsule has its own values: change **~radius~** in **~figure2~** and nothing changes in **~figure~**. Properties that lie in the object itself are called **own** properties.

___

### ![ico-20 icon] Inherited properties⟪Inherited_properties⟫

And now a trick ![ico-25 smile] We didn’t write a single method in **~figure~**. But let’s call one:

~~~demo
> figure.toString()
< '[object Object]'
~~~

There is no **~toString~** method in **~figure~** itself, and yet the engine found it. Not finding a property among the own ones, the engine follows the hidden ~_[[Prototype]]_~ reference to another object, the **~_prototype_~**, and looks there. Properties found this way are called **inherited**. You can see the ~_[[Prototype]]_~ reference in the console if you unfold the object. It is the very line we saw back in the lesson [Data structures](page/data-structures#Objects) and promised to sort out later:

~~~console
▼ {type: 'circle', radius: 100, color: 'blue'}
    color: "blue"
    radius: 100
    type: "circle"
  ► [[Prototype]]: Object
~~~

Even an empty object has the same:

~~~demo
> var empty = {}
< undefined
> empty.toString()
< '[object Object]'
~~~

Well, well, familiar faces! ![ico-25 smile] Where this inheritance comes from, who left it and where it is kept is the topic of the next lesson, [JS inheritance model](page/inheritance-model). In old code you’ll meet **~&#95;&#95;proto&#95;&#95;~**: it is a way to reach the same ~_[[Prototype]]_~ reference.

How do you find out whether a property lies in the object itself? Every object has the method **~hasOwnProperty~**: it answers true if the property with that name is an own one. And look closely at the last line ![ico-25 smile]

~~~demo
> figure.hasOwnProperty('radius')
< true
> figure.hasOwnProperty('toString')
< false
> figure.hasOwnProperty('hasOwnProperty')
< false
~~~

**~hasOwnProperty~** is inherited itself: it is not in **~figure~**, the engine finds it through the ~_[[Prototype]]_~ reference, just like **~toString~**.

___

### ![ico-20 icon] Enumerable properties⟪Enumerable_properties⟫

The **~for...in~** loop goes through the properties of an object by name. But it shows not all of them, only the **enumerable** ones:

~~~demo
> for (var key in figure) console.log(key)
< type
< radius
< color
~~~

Properties we create ourselves are enumerable by default. Built-in methods like **~toString~** are non-enumerable, which is why the loop didn’t show them. ![ico-20 warn] **~for...in~** also looks into inherited properties, but only enumerable ones. **~figure~** has none.

How to make a property non-enumerable is covered in the lesson [Static methods of the Object constructor](page/Object-static-props#Object.defineProperty).

So every property has three traits: where it lies, whether **~for...in~** sees it, and who can reach it. A literal creates properties that are **own, enumerable and public**:

![](illustrations/property-traits-eng.svg)

___

## ![ico-25 icon] Constructor⟪Constructor⟫

The second way is a constructor. It is an ordinary function called with the keyword **~_new_~**. When the engine meets **~_new_~**, it creates a new empty object and calls the function so that ~_this_~ inside it refers to that object. When the function body has been executed, the engine returns the new object; there is no need to write **~_return_~**. In detail, step by step, in the section [What new does](page/inheritance-model#What_new_does) of the next lesson.

![ico-20 warn] Constructor names conventionally start with a capital letter: that way you see at once that the function is called with **~_new_~**.

◘◘![ico-25 cap] **3**◘◘

~~~js
function Figure (type, radius, color) {
  this.type = type
  this.radius = radius
  this.color = color
}

var circle = new Figure('circle', 100, 'red')
var dot = new Figure('circle', 2, 'black')
~~~

~~~demo
> circle.radius
< 100
> dot.radius
< 2
> dot.hasOwnProperty('color')
< true
~~~

Everything the constructor wrote into ~_this_~ became own properties of the new object, public and enumerable, as in a literal. Objects created by one constructor are called its **instances**: **~circle~** and **~dot~** are instances of **~Figure~**.

§§**this in a constructor**: in a call with new, this refers to the new object, which the engine returns once the function body has been executed.§§

^^^[The Function constructor]

Even a function can be created with a constructor, the built-in **~Function~** constructor. The last argument is the function body as a string, the others are parameter names:

◘◘![ico-25 cap] **4**◘◘

~~~js
var hello = new Function('name', "return 'Hello, ' + name")
~~~

~~~demo
> hello('baby')
< 'Hello, baby'
~~~

![ico-20 warn] This is hardly ever written: the engine parses the body in the string only when **~new Function~** is called, so a typo in it can’t be seen in advance. But it is a good reminder: a function is an object too, and it has its own constructor.

^^^

___

## ![ico-25 icon] Public and private properties⟪Public_and_private_properties⟫

A constructor is a function. And a function, as we know from the lesson [Function as an object](page/function-object#The_effect_of_closure), can keep its variables so that they can’t be seen from outside. That is what is used to hide data:

◘◘![ico-25 cap] **5**◘◘

~~~js
var Girl = function (name = 'Jane', age = 25) {
  this.name = name
  this.age = age

  function showName (name) {
    console.log(`My name is ${name}`)
  }

  this.changeName = function (newName) {
    this.name = newName
    showName(this.name)
  }
}

var lena = new Girl('Helen', 18)
~~~

~~~demo
> lena.name
< 'Helen'
> lena.showName
< undefined
> lena.changeName('Mary')
< My name is Mary
< undefined
> lena.name
< 'Mary'
~~~

The constructor wrote **~name~**, **~age~** and **~changeName~** into ~_this_~: these are public properties of **~lena~**, visible from outside. But **~showName~** is just a function declared inside the constructor. It didn’t get into the object: **~lena.showName~** is ~_undefined_~.

So how does **~changeName~** reach it? It is a closure. In the call **~new Girl('Helen', 18)~** the engine creates the **^^Lexical Environment^^** of that call, and **~showName~** lies in its **^^Environment Record^^**. The function **~changeName~** was created during the same call, so its ~_[[Environment]]_~ refers to that **^^Lexical Environment^^**. The call is over, but the **^^Lexical Environment^^** stays in memory: there is a reference to it. Through it the engine finds **~showName~** when it executes **~changeName~**.

Such variables and functions are called **private** properties out of habit. Strictly speaking, they are not properties of the object: they are not in the object at all, they lie in the **^^Lexical Environment^^** of the constructor call.

§§**Public and private**: what the constructor wrote into this are the public properties of the instance. Variables and functions declared inside the constructor are private: only the methods created during the same call can reach them.§§

![ico-20 warn] One more detail. **~showName~** is called without a dot: **~showName(this.name)~**. So its call context is **~window~**, not **~lena~**, and ~_this_~ inside it doesn’t point to the instance. That is why the name is passed to it as an argument.

___

And now a lady’s handbag ![ico-25 smile] Money, documents and all sorts of little things are in the zipped inner pocket. From outside you see only what the owner has put out herself:

◘◘![ico-25 cap] **6**◘◘

~~~js
var Bag = function (keyword) {
  var money = 3000

  var documents = [
    'Passport',
    'Driver license',
    'University Diploma'
  ]

  var accessories = [
    'Keys',
    'Movie tickets',
    'Medicine'
  ]

  this.content = null

  function getMoney (sum) {
    money -= sum
  }

  this.payment = function (sum, password) {
    if (password !== keyword) return '⛔️'
    getMoney(sum)
    return `Paid: ${sum} uah. Left: ${money} uah`
  }

  this.rummage = function () {
    this.content = [documents, accessories, money]
    return this.content
  }
}

var myCase = new Bag("it's me, your mistress")
~~~

The handbag was created with the key phrase **~keyword~**. The constructor remembered it: **~keyword~** is a parameter, and parameters lie in the **^^Lexical Environment^^** of the call too. Let’s try to peek inside:

~~~demo
> myCase.money
< undefined
> myCase.content
< null
> myCase.payment(2000, 'open, please')
< '⛔️'
> myCase.payment(2000, "it's me, your mistress")
< 'Paid: 2000 uah. Left: 1000 uah'
> myCase.rummage()
< (3) [Array(3), Array(3), 1000]
~~~

**~money~**, **~documents~**, **~accessories~** and **~getMoney~** are in the inner pocket: from outside **~myCase.money~** is ~_undefined_~. There are three public properties: **~content~**, ~_null_~ for now, and two methods. **~payment~** is the payment: it checks the password against **~keyword~** and only then calls **~getMoney~**, which reduces **~money~**. **~rummage~** is the customs check: it lays the contents out in the public **~content~** for everyone to see.

![](illustrations/handbag-eng.svg)

Only the handbag’s own methods have the key to the inner pocket: they were created during the call **~new Bag(...)~** and through the closure they see everything declared in it.

___

This is how public and private properties and methods end up in one capsule, the object. That is **encapsulation**.

Under one name, the object’s name, everything that describes its state and changes it is gathered. And the names inside the capsule don’t clash with the same names outside: every capsule has its own namespace.

___

## ![ico-25 icon] Glossary⟪Glossary⟫

| Native objects | objects described in the language specification: the built-in ones and those our code creates. They exist in any environment, in the browser, in Node.js | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Built-in objects | native objects the engine brings ready-made: **~Math~**, **~JSON~**, **~Array~**, **~Date~**, **~Promise~**… | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Host objects | objects of the environment the code runs in. In the browser: **~window~**, **~document~**, **~console~**, **~XMLHttpRequest~**…; in another environment they are different | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Object literal | an object written right in the code: **~{ name: value }~** | [![ico-20 link]](page/native-and-host-objects#Object_literal) |
| Own property | a property that lies in the object itself. Check: **~object.hasOwnProperty('name')~** | [![ico-20 link]](page/native-and-host-objects#Own_properties) |
| Inherited property | a property that is not in the object, but the engine finds it in the prototype through the ~_[[Prototype]]_~ reference | [![ico-20 link]](page/native-and-host-objects#Inherited_properties) |
| ~_[[Prototype]]_~ | an object’s hidden reference to its prototype, the object it inherits properties from. Old code reaches it through **~&#95;&#95;proto&#95;&#95;~** | [![ico-20 link]](page/native-and-host-objects#Inherited_properties) |
| Enumerable property | a property the **~for...in~** loop shows. Properties we create are enumerable; built-in methods are not | [![ico-20 link]](page/native-and-host-objects#Enumerable_properties) |
| Constructor | a function called with **~_new_~**: the engine creates a new object, ~_this_~ inside the function refers to it, and after the body has run the engine returns that object | [![ico-20 link]](page/native-and-host-objects#Constructor) |
| Instance | an object created by a constructor: **~circle~** is an instance of **~Figure~** | [![ico-20 link]](page/native-and-host-objects#Constructor) |
| Public property | a property written into the object itself, in a literal or through ~_this_~. Any code that has a reference to the object can see it and change it | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |
| Private property | a variable or function declared inside a constructor. Strictly speaking, not a property: it lies in the **^^Lexical Environment^^** of the constructor call, and only the methods created during the same call can reach it, through the closure | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |
| Encapsulation | gathering in one capsule, the object, the data and the methods that work with it; what is private stays hidden from the code outside | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? Which of these objects is a host object?

- **~Math~**
= Incorrect. **~Math~** is described in the language specification: it is a built-in object, present in any environment.

- **~Array~**
= Incorrect. **~Array~** is a built-in constructor: the engine brings it along.

+ **~document~**
= That’s right! **~document~** is provided by the browser: it is a DOM object. There is none in Node.js.

- **~Promise~**
= Incorrect. **~Promise~** is described in the language specification: it is a built-in constructor.

? What does the console print?

~~~js
var a = { x: 1 }
var b = { x: 1 }
b.x = 2

console.log(a.x)
~~~

+ **~1~**
= That’s right! **~a~** and **~b~** are two different capsules. We changed **~x~** in **~b~**, and **~a~** still has 1.

- **~2~**
= Incorrect. That would be so if **~a~** and **~b~** referred to one object. But every literal creates a new object.

- **~undefined~**
= Incorrect. **~a~** does have the property **~x~**: it is an own property.

- **~ReferenceError~**
= Incorrect. The variable **~a~** is declared, there is no error.

? What does the console print?

~~~js
var cat = { name: 'Tom' }

console.log(typeof cat.toString, cat.hasOwnProperty('toString'))
~~~

- **~undefined false~**
= Incorrect. There is no **~toString~** in **~cat~**, but the engine finds it in the prototype through **~[[Prototype]]~**: **~typeof~** gives **~'function'~**.

+ **~function false~**
= That’s right! The method is inherited: it exists, but it doesn’t lie in **~cat~** itself, so **~hasOwnProperty~** answers false.

- **~function true~**
= Incorrect. The method is found, but not in **~cat~** itself: **~hasOwnProperty~** checks own properties only.

- **~undefined true~**
= Incorrect. If there were no method at all, **~hasOwnProperty~** would answer false all the more.

? What does the loop print?

~~~js
var cat = { name: 'Tom', age: 3 }

for (var key in cat) console.log(key)
~~~

- **~name~**, **~age~**, **~toString~**
= Incorrect. **~toString~** is inherited and non-enumerable: **~for...in~** doesn’t show it.

- **~toString~**
= Incorrect. **~toString~** is exactly what the loop won’t show, while it will show the properties of **~cat~** itself.

+ **~name~**, **~age~**
= That’s right! **~name~** and **~age~** were created by a literal: they are own and enumerable.

- nothing
= Incorrect. Properties created by a literal are enumerable: the loop shows them.

? What does the console print?

~~~js
function Cup (color) {
  this.color = color
  var size = 'big'
}

var cup = new Cup('red')

console.log(cup.color, cup.size)
~~~

- **~red big~**
= Incorrect. **~size~** is a variable inside the constructor; it didn’t get into the object.

+ **~red undefined~**
= That’s right! **~color~** was written into **~this~**: a public property. **~size~** lies in the Lexical Environment of the constructor call; **~cup~** has no such property.

- **~undefined undefined~**
= Incorrect. The constructor wrote **~color~** into **~this~**; **~cup~** has this property.

- **~ReferenceError~**
= Incorrect. Reading a property an object doesn’t have gives no error, just undefined.

? What does the console print?

~~~js
function Counter () {
  var count = 0
  this.next = function () {
    count = count + 1
    return count
  }
}

var counter = new Counter()
counter.next()

console.log(counter.next(), counter.count)
~~~

- **~1 0~**
= Incorrect. **~next~** was called twice, and **~count~** is not a property of the object.

- **~2 2~**
= Incorrect. **~count~** lies not in the object but in the Lexical Environment of the constructor call: **~counter.count~** is undefined.

+ **~2 undefined~**
= That’s right! The second call of **~next~** gives 2: **~count~** is kept in the closure and doesn’t vanish between calls. And the object itself has no **~count~** property.

- **~1 undefined~**
= Incorrect. The first call already raised **~count~** to 1; the second gives 2.

? Where does a variable declared with var inside a constructor lie?

- in the object, as a non-enumerable property
= Incorrect. It is not in the object at all, neither enumerable nor non-enumerable.

- in the object’s prototype
= Incorrect. The prototype holds the inheritance, not the constructor’s variables.

+ in the Lexical Environment of the constructor call
= That’s right! The methods created during the same call see it: their [[Environment]] refers to that Lexical Environment.

- in the global object **~window~**
= Incorrect. Global variables go into **~window~**, and this one is declared inside a function.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The **~PiggyBank~** counts coins honestly, but anyone can overwrite **~coins~** directly: **~pig.coins = 1000~**, and the piggy bank believes it. Hide the coins so that they can be put in and counted only with the methods **~put~** and **~total~**.
function PiggyBank () {
  this.coins = 0

  this.put = function (count) {
    this.coins = this.coins + count
  }

  this.total = function () {
    return this.coins
  }
}

var pig = new PiggyBank()
pig.put(5)
pig.coins = 1000
console.log(pig.total())
???
? 3 | the coins can’t be seen from outside
new PiggyBank().coins === undefined

? 3 | **~put~** and **~total~** work
(function () { var p = new PiggyBank(); p.put(2); p.put(3); return p.total() === 5 })()

? 2 | every piggy bank has its own coins
(function () { var a = new PiggyBank(); var b = new PiggyBank(); a.put(4); return b.total() === 0 })()
♠♠♠♠

♠♠♠♠ A **~Pet~** should introduce itself: **~'Tom: meow'~**. Right now it says **~'Tom: undefined'~**, and if you rename it, it still says the old name. Fix it.
function Pet (name, sound) {
  this.name = name
  sound = sound

  this.speak = function () {
    return name + ': ' + this.sound
  }
}

var cat = new Pet('Tom', 'meow')
console.log(cat.speak())
???
? 3 | Tom says meow
new Pet('Tom', 'meow').speak() === 'Tom: meow'

? 2 | the sound is a public property
new Pet('Rex', 'woof').sound === 'woof'

? 2 | after renaming, the new name is heard
(function () { var p = new Pet('Tom', 'meow'); p.name = 'Kitty'; return p.speak() === 'Kitty: meow' })()
♠♠♠♠
