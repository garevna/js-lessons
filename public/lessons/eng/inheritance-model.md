# ![ico-30 study] The JS inheritance model⟪The_JS_inheritance_model⟫

The **_JS_** inheritance model is based on the concept of a **prototype**

A **prototype** is an **object**

^^The predecessor to JavaScript in terms of the prototype-based inheritance model is the language^^ [<img src="images/self-logo.png" width="80"/>](http://www.selflanguage.org/)

^^The wish to make JavaScript’s syntax look like **Java**’s brought the keyword **~new~** into the language, and with it the illusion of classes. There are no classes, though — only functions and objects. What **~new~** really does we shall work out in this lesson.^^

A class is an abstraction; an object is an instantiation

_________________________

@@@@

![](illustrations/smoke-monkey.gif)
![ico-25 yes] Ladies and gentlemen<br>Smoking is harmful to your health,<br>and smoking specifically in this block of flats could seriously undermine it

@@@@

__________________________________


![ico-25 speach] **Class and object**
^^A cup is an abstraction,^^
^^but the cup from which you are currently drinking tea is a concrete instantiation of the abstraction ‘cup’^^
^^To create a concrete instance of the ‘cup’ class in the classical model, the keyword **~new~** is used^^

![ico-25 speach] **Inheritance in the classical model**
^^The abstraction ‘cup’ is nested within another abstraction – ‘container’ – since a saucepan, a tank and a flask are also containers^^
^^Thus, the ‘cup’ class inherits from the ‘container’ class^^


So here’s the thing:

![ico-25 yes] **In JS, inheritance occurs from an _object_, not a _class_**,

**i.e. from a _specific instance_, not from an abstraction**

In other words, **JS** is a very concrete language ![ico-25 smile]

_____________________________________________________________

## ![ico-25 icon] prototype⟪prototype⟫

To create an object in JS, we simply need to do the following:

◘◘![ico-25 cap] **1**◘◘

~~~js
var sample = {
  name: 'master'
}
~~~

When we do this, our object ‘magically’ acquires a property called **_~&#95;&#95;proto&#95;&#95;~_**:

~~~console
▼ { name: "master" }
    name: "master"
  ► [[Prototype]]: Object
~~~

This property is a reference to the object **~prototype~**, which actually exists

within the built-in native object **~Object~**

In my view, this corresponds quite well with reality:
![ico-20 question] Is it possible to inherit from the _class_ “grandfather”?

______________________

@@@@

![](illustrations/cat-no.gif)
Even a cat would understand that only a **specific** grandfather can leave you an inheritance

@@@@

__________________________

Thus, **~sample~** inherited from **~Object~**

To see what exactly **~sample~** inherited from **~Object~**, let’s expand its property **_~&#95;&#95;proto&#95;&#95;~_** in the console:

~~~~console
▼ { name: "master" }
    name: "master"
  ► [[Prototype]]:
      ► constructor: ƒ Object()
      ► hasOwnProperty: ƒ hasOwnProperty()
      ► isPrototypeOf: ƒ isPrototypeOf()
      ► propertyIsEnumerable: ƒ propertyIsEnumerable()
      ► toLocaleString: ƒ toLocaleString()
      ► toString: ƒ toString()
      ► valueOf: ƒ valueOf()
      ► __defineGetter__: ƒ __defineGetter__()
      ► __defineSetter__: ƒ __defineSetter__()
      ► __lookupGetter__: ƒ __lookupGetter__()
      ► __lookupSetter__: ƒ __lookupSetter__()
      ► get __proto__: ƒ __proto__()
      ► set __proto__: ƒ __proto__()
~~~~

The “grandfather” **~Object~** itself is not an inheritance

It stands to reason that the “grandfather’s” inheritance is stored somewhere…

It is stored in the **~prototype~** property of the “grandfather” (the **~Object~** object)

Let’s check:

^^^[Object.prototype]
~~~console
▼ {constructor: ƒ, __defineGetter__: ƒ, __defineSetter__: ƒ, hasOwnProperty: ƒ, __lookupGetter__: ƒ, …}
  ► constructor: ƒ Object()
  ► hasOwnProperty: ƒ hasOwnProperty()
  ► isPrototypeOf: ƒ isPrototypeOf()
  ► propertyIsEnumerable: ƒ propertyIsEnumerable()
  ► toLocaleString: ƒ toLocaleString()
  ► toString: ƒ toString()
  ► valueOf: ƒ valueOf()
  ► __defineGetter__: ƒ __defineGetter__()
  ► __defineSetter__: ƒ __defineSetter__()
  ► __lookupGetter__: ƒ __lookupGetter__()
  ► __lookupSetter__: ƒ __lookupSetter__()
  ► get __proto__: ƒ __proto__()
  ► set __proto__: ƒ __proto__()
~~~
^^^

For example, the “inheritance” includes the method **_~hasOwnProperty~_**

Let’s try using it:

~~~js
sample.hasOwnProperty('name')   // true
~~~

Oops, we’ve got ~true~, i.e. the method works!

So, inheritance has been successfully implemented ![ico-25 smile]

![ico-25 question] Why do we even need the keyword **~new~**?

So, let’s summarise:

![ico-20 green-ok] ‘inheritance’ is stored in the **~prototype~** property of the ‘grandfather’
![ico-20 green-ok] the ‘heir’ receives the **_~&#95;&#95;proto&#95;&#95;~_** property
![ico-20 green-ok] the property **_~&#95;&#95;proto&#95;&#95;~_** is a reference to the  chest containing the inheritance (the object **~prototype~**)

_________________________________________________________________

## ![ico-25 icon] constructor⟪constructor⟫

Now let’s look at the first thing we see in the constructor’s **~prototype~** object and in the instance’s **_~&#95;&#95;proto&#95;&#95;~_** property

This is the **~constructor~** property

Its value is ••_ ƒ_ Object()••

The letter ~ ƒ~ tells us that this is a function

~Object()~ tells us that this function is the constructor **~Object~**

So, we have established that the built-in native object **~Object~**:

• is a function
• acts as **~constructor~**

Thus, in the inheritance chest (the **~prototype~** object) there is a reference to the ‘grandfather’ from whom inheritance is derived

Furthermore, the ‘grandfather’ is a **function**

And ‘grandad’ has a very specific role – he is **~constructor~**

Now the question is: what made him a **_~constructor~_**?

___________________________________________________________________

Let’s try the following ‘trick’:

◘◘![ico-25 cap] **2**◘◘

~~~js
console.dir(function Sigma () {})
~~~

and note the presence of the property **~prototype~**,

which contains the property **~constructor~**

~~~console
▼ ƒ Sigma()
    arguments: null
    caller: null
    length: 0
    name: "Sigma"
  ▼ prototype:
    ► constructor: ƒ Sigma()
    ► [[Prototype]]: Object
  ► [[Prototype]]: ƒ ()
~~~

Where does the property **~constructor~** point to? – to the function **_~Sigma~_**

In other words, its ‘inheritance chest’ is ready from the moment it is born

It already holds the inheritance for its future instances. Why it can be called with **~new~** is another question, and we shall find the answer below, in the section ‘What new does’

Let’s refer to such objects as “**constructors**” rather than “_grandfathers_” – this is closer to the semantics of the language

And once again, I draw your attention to the fact that everything here is entirely concrete; there are no abstractions, no classes – only objects (functions are objects too)

The entirely concrete function **_~Sigma~_** is already ready to pass on its entirely concrete object **~prototype~** to its descendants as inheritance

All that remains is to call it using the keyword **~new~**:

~~~js
var obj = new Sigma
~~~

and we’ll get a descendant...

But is it possible to pass on inheritance without **~new~**?

~~~js
function Sigma () {}

Sigma.prototype.say = function () {
  console.log('I\'m the instance of Sigma: ', this instanceof Sigma)
}
var obj = {}
obj.__proto__ = Sigma.prototype
~~~

And we’re all set!

One line:

~~~js
obj.__proto__ = Sigma.prototype
~~~

made the object **~obj~** a descendant of **~Sigma~**

Moreover, the statement _~instanceof~_ quite correctly returns ~true~ to us, as if **~obj~** were an instance of the class **~Sigma~**:

~~~js
obj.say()
~~~

**Result in the console:** ••I'm the instance of Sigma:  true••

But there is no such class as **~Sigma~** – as you will quite rightly point out

And you’d be quite right ![ico-20 smile]

**~Sigma~** is simply a function, not a class

^^We gave it a name starting with a capital letter to give it a ‘sense of class’ – it’s a complete sham^^

In reality, all that happened was that a reference to the object **_~prototype~_** of the function **~Sigma~** was placed in the property **_~&#95;&#95;proto&#95;&#95;~_** of the object **~obj~**

^^Why imitate the class model, hiding the true nature of inheritance in JS ‘under the bonnet’?^^

^^This is confusing and leads to a misunderstanding of the true nature of what is happening^^

In this example, we’ve encountered another important concept – **_~this~_**

We’ve previously come across the keyword **_~this~_** in the context of function execution

Let’s take another look

_________________________________________________________________________

## ![ico-25 icon] this⟪this⟫

So, a function declared with **~function~** has a container for ‘inheritance’ from birth — the **_~prototype~_** property

But what else do we know about JS functions?

We know that when they are called, they acquire a reference to the call context – **~this~**

Did you notice that in the example above, this keyword is used inside the function **~say~**?

The function **~say~** itself is contained within the **_~prototype~_** object of the function **~Sigma~**

Let’s modify the function **~say~** without changing anything else:

~~~js
Sigma.prototype.say = function () {
  console.log(`My name is ${this.name}`)
}
~~~

and let’s add the property **_~name~_** to the object **~obj~**:

~~~js
obj.name = 'Google'
~~~

Now let’s call the method **~say~**, which the object **~obj~** has inherited:

~~~js
obj.say()   // My name is  Google
~~~

Oops, _~this.name~_ turned out to be ‘Google’!

In other words, ~this~ is a reference to **~obj~**!

How is that possible?

It’s all correct and logical:

• Firstly, the method **_~say~_** is available to the object **~obj~** because it is inherited
• Secondly, when calling ~obj.say()~, we explicitly specified the call context

In other words, when one of the heirs calls an inherited method, the call context of that method is that very heir

**~this~** will refer to the caller within the method

After all, **~this~** is a reference to the **call context**

In other words, every heir can make use of it, and at the moment it does so, the method belongs to it

Got it? ![ico-25 smile]

__________________________________________________________________________

## ![ico-25 icon] The prototype chain⟪The_prototype_chain⟫

Please note that in the previous example, we created an object **~obj~** with two nested properties **_~&#95;&#95;proto&#95;&#95;~_**

~~~console
▼ Sigma {name: "Google"}
    name: "Google"
  ▼ [[Prototype]]:
    ► say: ƒ ()
    ► constructor: ƒ Sigma()
    ► [[Prototype]]: Object
~~~

The first property **_~&#95;&#95;proto&#95;&#95;~_** is a reference to **_an object_**, which contains:

• the property **_~say~_**
• a function that prints the value of _~this.name~_ to the console
• the property **_~constructor~_**
• a reference to the function **~Sigma~**
• another property **_~&#95;&#95;proto&#95;&#95;~_**
• a reference to the object **_~prototype~_** of the constructor **~Object~**

So, our prototype chain now consists of two links

There may be significantly more of these links

What does this mean?

It means that when a property (or method) of the instance **~obj~** is looked up, the search starts at the object itself and goes along the prototype chain — from the nearest link to the farthest ^^(top to bottom in the console)^^

So if a property of that name exists at several levels, the one found first — the nearest to the object — is the one used

^^![ico-25 pin] Из метода объекта до его прототипа можно дотянуться и напрямую —
ключевым словом **~super~**, без всяких классов:^^

[%%%super в литералах объектов%%%](page/super-in-object-literals)

________________________________________________________

## ![ico-25 icon] What new does⟪What_new_does⟫

So far we have had two ways to get an heir: calling a function with the keyword **~new~**, and writing a reference to **_~prototype~_** into an object’s **_~&#95;&#95;proto&#95;&#95;~_** property by hand. The results look alike, but **~new~** does more. Let us see what exactly.

You have already seen **[[Prototype]]** in the console, in double square brackets. That is how the language specification marks **internal** properties and methods. It is the **JavaScript engine** itself that works with them: an object has them ‘under the bonnet’, but our code cannot reach them by name.

A function declared with **~function~** has two such internal methods:

![ico-20 green-ok] **[[Call]]** — the engine carries it out on an ordinary call: **~User('Ann')~**;
![ico-20 green-ok] **[[Construct]]** — the engine carries it out on a call with **~new~**: **~new User('Ann')~**.

It is **[[Construct]]** that makes a function a constructor: if the function has it, the engine lets it be called with **~new~**.

**~new User('Ann')~** is an **expression**. To get its value, the engine goes through a sequence of actions: most of them it performs itself, one it hands to our function:

**1.** _the engine_ evaluates **~User~**: it looks up the name and finds its value — a function object. No such name — a **~ReferenceError~**;
**2.** _the engine_ evaluates the arguments, left to right: **~'Ann'~**;
**3.** _the engine_ checks whether **~User~** has the internal method **[[Construct]]**. If not, evaluation ends in a **~TypeError~**: ^^User is not a constructor^^;
**4.** _the engine_ carries out **[[Construct]]**: it takes **_~User.prototype~_** and makes a new, empty object, writing a reference to **_~User.prototype~_** into its **_~&#95;&#95;proto&#95;&#95;~_** at once. No constructor is called for this — not **~Object~**, not any other: the engine makes the object itself;
**5.** _the engine_ calls **~User~** with the arguments, with **~this~** inside it pointing at the new object. This is where _our code_ works: the function fills the ready-made object with properties;
**6.** _the engine_ decides what the value of the expression is: if the function returned an object, that object; otherwise the object made in step 4.

Steps 1–4 and 6 are the engine’s work. Our code works in step 5 only.

Let us repeat steps 4–6 by hand, with the means we already know. Step 5 goes like this: we put the function into the object for a moment and call it as a method — after all, **~this~** points at whoever made the call:

◘◘![ico-25 cap] **3**◘◘

~~~js
function User (name) {
  this.name = name
}

User.prototype.hello = function () {
  return 'Hi, ' + this.name
}

var byHand = {}                     // 4
byHand.__proto__ = User.prototype   // 4

byHand.init = User                  // 5
byHand.init('Ann')                  // 5
delete byHand.init
~~~

And now the same thing in one line, with **~new~**:

~~~js
var byNew = new User('Ann')         // 1–6
~~~

~~~demo
> byHand
< ► User {name: 'Ann'}
> byNew
< ► User {name: 'Ann'}
> byHand.hello()
< 'Hi, Ann'
> byNew.hello()
< 'Hi, Ann'
> byHand instanceof User
< true
> byNew instanceof User
< true
~~~

The result is the same. The difference is only in the detail: the engine makes the object with the right prototype from the start rather than writing the reference in afterwards, and hands it to the function as **~this~** without a temporary **~init~** property. In substance, though, this is exactly what happens.

___

Step 6 has a proviso. If the function returns an object of its own, that object becomes the value of the expression, and the one made in step 4 is lost. A primitive, on the other hand, the engine simply ignores:

◘◘![ico-25 cap] **4**◘◘

~~~js
function Strange () {
  this.name = 'lost'
  return { name: 'returned' }
}

function Plain () {
  this.name = 'kept'
  return 42
}
~~~

~~~demo
> new Strange()
< ► {name: 'returned'}
> new Plain()
< ► Plain {name: 'kept'}
~~~

We shall come back to this rule in the lesson on factory methods.

___

![ico-20 warn] Note that what makes a function a constructor is **[[Construct]]**, not the **_~prototype~_** property. **_~prototype~_** is only what the instances inherit. Take it away and **~new~** still works — the instance simply inherits from **_~Object.prototype~_**:

◘◘![ico-25 cap] **5**◘◘

~~~js
function Delta () {
  this.ok = true
}

Delta.prototype = 42
~~~

~~~demo
> var delta = new Delta()
< undefined
> delta
< ► {ok: true}
> delta.__proto__ === Object.prototype
< true
~~~

___

And if **~new~** is forgotten, the engine carries out **[[Call]]** — an ordinary call. It makes no new object, **~this~** points at the global object, the property goes there, and the function returns **~undefined~**:

◘◘![ico-25 cap] **6**◘◘

~~~js
var ann = User('Ann')
~~~

~~~demo
> ann
< undefined
> window.name
< 'Ann'
~~~

___

And who performs steps 4 and 5 when what follows **~new~** is not our function?

![ico-20 green-ok] a **built-in constructor** — **~Date~**, **~Array~**, **~Error~** — is written inside the engine itself. Steps 4 and 5 are performed by the engine’s own code, and the object comes out special: it holds internal data that cannot be had any other way. A prototype alone is not enough for that:

◘◘![ico-25 cap] **7**◘◘

~~~js
var date = new Date(2020, 0, 1)

var fake = {}
fake.__proto__ = Date.prototype
~~~

~~~demo
> date.getFullYear()
< 2020
> fake.getFullYear()
! TypeError: this is not a Date object.
~~~

**~fake~** has the same methods as a date — but inside it there is no moment in time, which only the **~Date~** constructor itself creates.

![ico-20 green-ok] a **host constructor** is supplied by the runtime environment — the browser (recall the host objects from the lesson ‘JS objects’). **~Image~**, for instance, makes a picture. Here too the engine performs steps 1–3 and 6, and hands steps 4 and 5 to the browser’s code. We shall meet such constructors in the lessons on BOM and DOM;

![ico-20 warn] and built-in **functions** that were never meant to be constructors — **~parseInt~**, for instance — have no **[[Construct]]** at all. The engine evaluates the name and the arguments and stops at step 3:

~~~demo
> new parseInt('5')
! TypeError: parseInt is not a constructor
~~~

Further on in the course we shall meet functions that have no **[[Construct]]**: they cannot be called with **~new~**, and trying ends in a **~TypeError~**. And others for which, the other way round, an ordinary call is forbidden: they are called with **~new~** only. Each of them in its own lesson.

________________________________________________________

## ![ico-25 icon] The Object constructor⟪The_Object_constructor⟫

**~Object~** is the ‘Adam’ of all objects in JS

The root from which everything grows

A reference to its **_~prototype~_** property will be the final link in any prototype chain, before the ‘fat dot’ at the end – **~null~**

However, you have complete freedom to be creative

You can create an object without a prototype, for example, like this:

~~~js
var obj = Object.create(null)
~~~

^^(we’ve put the ‘dot’ straight away)^^

or like this:

~~~js
var obj = {}
obj.__proto__ = null
~~~

_____________________________________________________


### ![ico-20 icon] Static properties of Object⟪Static_properties_of_Object⟫

**constructor’s own properties ~Object~**

Properties and methods of the **Object** object that are not contained within the **~prototype~** property are not inherited by instances, and can only be accessed as properties and methods of the **Object** object:

~~~~console
▼ Object()
    arguments: (...)
  ► assign: ƒ assign()
    caller: (...)
  ► create: ƒ create()
  ► defineProperties: ƒ defineProperties()
  ► defineProperty: ƒ defineProperty()
  ► entries: ƒ entries()
  ► freeze: ƒ freeze()
  ► fromEntries: ƒ fromEntries()
  ► getOwnPropertyDescriptor: ƒ getOwnPropertyDescriptor()
  ► getOwnPropertyDescriptors: ƒ getOwnPropertyDescriptors()
  ► getOwnPropertyNames: ƒ getOwnPropertyNames()
  ► getOwnPropertySymbols: ƒ getOwnPropertySymbols()
  ► getPrototypeOf: ƒ getPrototypeOf()
  ► is: ƒ is()
  ► isExtensible: ƒ isExtensible()
  ► isFrozen: ƒ isFrozen()
  ► isSealed: ƒ isSealed()
  ► keys: ƒ keys()
    length: 1
    name: "Object"
  ► preventExtensions: ƒ preventExtensions()
  ► prototype: {constructor: ƒ, __defineGetter__: ƒ, __defineSetter__: ƒ, hasOwnProperty: ƒ, __lookupGetter__: ƒ, …}
  ► seal: ƒ seal()
  ► setPrototypeOf: ƒ setPrototypeOf()
  ► values: ƒ values()
  ► [[Prototype]]: ƒ ()
~~~~

As they are not passed to instances, they are referred to as **_~static~_**

____________________________________

Let’s use the method **~Object.create~** to create a new instance of the object:

◘◘![ico-25 cap] **8**◘◘

~~~js
var sample = Object.create({ type: 'figure' })
sample.name = 'circle'
~~~

and print it to the console:

~~~console
▼ { name: "circle" }
    name: "circle"
  ▼ [[Prototype]]:
        type: "figure"
      ► [[Prototype]]: Object
~~~

As you can see, we have once again managed without the keyword **~new~**,
and have successfully created an instance **~sample~**,
whose first link in the prototype chain is a reference to the unnamed object ~{ type: "figure" }~,
followed by a reference to the **_~prototype~_** property of the **~Object~** constructor

_________________________________________

Let’s use the method **~Object.setPrototypeOf()~**:

◘◘![ico-25 cap] **9**◘◘

~~~js
var sample = {
  name: 'circle'
}
var sample = Object.setPrototypeOf(sample, { type: 'figure' })
~~~

The result will be exactly the same as in the previous example, and once again we have managed without the keyword **~new~**

Let’s ‘tinker’ a bit further:

~~~js
var test = Object.create(sample)
test.draw = function () {
  console.log(this.name)
}
~~~

The new instance ~test~ inherits everything from the object ~sample~, including its prototype chain:

~~~console
▼ { draw: ƒ }
    draw: ƒ ()
  ▼ [[Prototype]]:
        name: "circle"
      ► [[Prototype]]:
            type: "figure"
          ► [[Prototype]]: Object
~~~

Admittedly, we don’t have any class emulation here (the **~constructor~** property is missing from the prototype chain) and the **~instanceof~** statement becomes useless

But at least it’s all above board ![ico-25 smile]

_______________________________________________________________________

### ![ico-20 icon] Object.&#95;&#95;proto&#95;&#95;⟪Object.&#95;&#95;proto&#95;&#95;⟫

Let’s print the **_~&#95;&#95;proto&#95;&#95;~_** property of the **~Object~** constructor to the console

~~~~console
▼ [[Prototype]]: ƒ ()
    ► apply: ƒ ()
      arguments: (...)
    ► bind: ƒ ()
    ► call: ƒ ()
      caller: (...)
    ► constructor: ƒ ()
      length: 0
      name: ""
    ► toString: ƒ ()
    ► Symbol(Symbol.hasInstance): ƒ ()
    ► get arguments: ƒ ()
    ► set arguments: ƒ ()
    ► get caller: ƒ ()
    ► set caller: ƒ ()
    ► [[Prototype]]: Object
~~~~

and now let’s print the **~prototype~** property of the **Function** constructor to the console

~~~~console
▼ prototype: ƒ ()
    ► apply: ƒ ()
      arguments: (...)
    ► bind: ƒ ()
    ► call: ƒ ()
      caller: (...)
    ► constructor: ƒ ()
      length: 0
      name: ""
    ► toString: ƒ ()
    ► Symbol(Symbol.hasInstance): ƒ ()
    ► get arguments: ƒ ()
    ► set arguments: ƒ ()
    ► get caller: ƒ ()
    ► set caller: ƒ ()
    ► [[Prototype]]: Object
~~~~

It is clear that **~Object~** inherits from **~Function~**, which makes sense, since **~Object~** is a constructor, i.e. a function

~~~js
console.dir( Object.__proto__.constructor.name)
// Function
~~~

At the same time, the object **~Function.prototype~** inherits from **~Object~**

(the property **~Function.prototype.&#95;&#95;proto&#95;&#95;~** is a reference to **~Object.prototype~**)

Now that’s what I call ‘Siamese twins’ ![ico-25 smile]

| ^^Property^^ | ^^link to^^ |
| ~Object.&#95;&#95;proto&#95;&#95;~ | ~Function.prototype~ |
| ~Function.prototype.&#95;&#95;proto&#95;&#95;~ | ~Object.prototype~ |

_____________________________________________________

## ![ico-25 cap] Example⟪Example⟫

The host object  **~console~**  has properties   ~log~,  ~dir~,  ~info~,  ~warn~,  ~error~...

^^To retrieve all the enumerable properties of the host object ~console~, use the  for...in^^ statement

~~~js
for (var prop in console) console.log(prop)
~~~

We can access these properties as elements of an associative array:

~~~js
console['log']
console['dir']
console['info']
console['warn']
console['error']
~~~

The listed properties have the data type  ‘**~function~**’

This means that they are methods of the object ~console~

^^To call a method, you must use round brackets, which may (or may not) contain arguments^^

The listed methods are called with an argument

~~~js
console['log']('Привет!')
~~~

^^The console will display “Hello!”^^

Let’s create a **presence** object with the following structure:

~~~~js
var presence = {
  'Артюх Илья' : true,
  'Боднарь Михаил' : true,
  'Гончар Виктор' : true,
  'Дмитренко Пётр' : true,
  'Дорошенко Дмитрий' : true,
  'Калашников Григорий' : true,
  'Кержакова Марина' : true,
  'Москаленко Андрей' : true,
  'Ничипоренко Иван' : true,
  'Опрышкин Дмитрий' : true,
  'Подобреева Юлия' : true,
  'Саратова Ольга' : false,
  'Алескерова Евгения' : false
}
~~~~

Now let’s print the names of all the properties of the **presence** object to the console as follows:

• if a property has the value  _~true~_, then we’ll print the property name  to the console using the **~console.info~** method

• and if a property has the value  _~false~_, then we’ll print the property’s name  to the console  using the method **~console.error~**

To determine the name of the object’s method  ~console~, we’ll use a ternary operator:

~~~js
presence[student] ? 'info' : 'error'
~~~

which will return the value **‘info’** if  ~presence[student]~ is **~true~**, or the value **‘error’** if  ~presence[student]~ is **~false~**

~~~js
for (var student in presence) {
  console[presence[student] ? 'info' : 'error'](student)
}
~~~

Now let’s create a group log:

~~~~js
var group = [
  {
    name: 'Артюх Илья',
    present: []
  },
  {
    name: 'Боднарь Михаил',
    present: []
  },
  {
    name: 'Гончар Виктор',
    present: []
  },
  {
    name: 'Дмитренко Пётр',
    present: []
  },
  {
    name: 'Дорошенко Дмитрий',
    present: []
  },
  {
    name: 'Калашников Григорий',
    present: []
  },
  {
    name: 'Кержакова Марина',
    present: []
  },
  {
    name: 'Москаленко Андрей',
    present: []
  },
  {
    name: 'Ничипоренко Иван',
    present: []
  },
  {
    name: 'Опрышкин Дмитрий',
    present: []
  },
  {
    name: 'Подобреева Юлия',
    present: []
  },
  {
    name: 'Саратова Ольга',
    present: []
  },
  {
    name: 'Алескерова Евгения',
    present: []
  }
]
~~~~
and run the loop:

~~~js
var lessonDate = new Date().toLocaleString().split(', ')[0]

for (var student of group) {
  student.present.push({
    data: lessonDate,
    name: presence[student.name]
  })
}
~~~

Print the result to the console

_____________________________________________________

※※※exercises https://docs.google.com/forms/d/e/1FAIpQLSf-i0cr7AEXzSJrggqS1AgZz-OBW5ES-l_ntO1R4Q7XZqZaEw/viewform※※※

__________________________________________________

[![ico-20 link] ^^Global_Objects^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
[![ico-20 link] ^^Object-Oriented JavaScript^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Introduction_to_Object-Oriented_JavaScript)
