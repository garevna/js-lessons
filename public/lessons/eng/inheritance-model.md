# ![ico-30 study] The JS inheritance model⟪The_JS_inheritance_model⟫

••••
The **_JS_** inheritance model is based on the concept of a **prototype**

A **prototype** is an **_object_**
••••

@@@@
The predecessor of JS in terms of the prototype-based inheritance model is the language [Self](http://www.selflanguage.org/)
<img src="images/self-logo.png"/>
@@@@

The wish to make JavaScript’s syntax look like **Java**’s brought the keyword **~_new_~** into the language, and with it the illusion of classes. There are no classes, though — only functions and objects.
What **~_new_~** really does we shall work out in this lesson.

••A _class_ is an abstraction; an _object_ is an instantiation••

___

@@@@
![](illustrations/smoke-monkey.gif)
![ico-25 yes] Ladies and gentlemen<br>Smoking is harmful to your health,<br>and smoking specifically in this block of flats could seriously undermine it
@@@@

___

••••
![ico-25 speach] **Class and object**
^^The concept of a ‘cup’ is an abstraction,^^
^^but the cup from which you are currently drinking tea is a concrete instantiation of the abstraction ‘cup’.^^
^^To create a concrete instance of the ‘cup’ class in the classical model, the keyword **_new_** is used.^^
••••

••••
![ico-25 speach] **Inheritance in the classical model**
^^The abstraction ‘cup’ is nested within another abstraction – ‘container’ – since a saucepan, a tank and a flask are also containers.^^
^^Thus, the ‘cup’ class inherits from the ‘container’ class.^^
••••

So here’s the thing:

••••
in JS, inheritance comes from an _object_, not from a **_class_**,

i.e. from a _specific instance_, not from an **_abstraction_**.

In other words, **JS** is a very concrete language ![ico-25 smile]

••••
___

## ![ico-25 icon] prototype⟪prototype⟫

To create an object in JS, we simply need to do the following:

◘◘![ico-25 cap] **1**◘◘

~~~js
var sample = {
  name: 'master'
}
~~~

When we do this, our object ‘magically’ acquires a property called _~^^[[Prototype]]^^~_:

~~~console
▼ { name: "master" }
    name: "master"
  ► [[Prototype]]: Object
~~~

This property is a reference to the object stored in the **~_prototype_~** property of the built-in constructor **~Object~**.

In essence, this is a reference to the "chest of inheritance" that all descendants of constructor receive.

___

@@@@

![](illustrations/cat-no.gif)
In my view, this corresponds quite well with reality:<br /><br />![ico-20 question] Is it possible to inherit from abstract “grandfather”?<br /><br />Even a cat would understand that only a **specific** grandfather can leave you an inheritance

@@@@

___

Thus, **~sample~** inherited from **~Object~**.

To see what exactly **~sample~** inherited from **~Object~**, let’s expand its property _~^^[[Prototype]]^^~_ in the console:

~~~console
▼ { name: "master" }
    name: "master"
  ▼ [[Prototype]]:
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

![ico-20 green-ok] We assert that our instance **~sample~** of the chest _~^^[[Prototype]]^^~_ was inherited from its ‘grandfather’ **~Object~**.

![ico-20 green-ok] We also assert that the inheritance of “grandfather” **~Object~** is stored in its property **~_prototype_~**.

Let’s prove this.

••••warn
The property of the instance **sample**, which we see in the console as _[[Prototype]]_, is accessible from the code as _&#95;&#95;proto&#95;&#95;_.
••••

~~~demo
> sample.__proto__ === Object.prototype
< true
~~~

Please note that we are comparing two objects. Objects are a reference data type, so comparing objects means comparing the references to them. In other words, the inheritance obtained by the instance is a reference to the inheritance chest, which is stored in the **~_prototype_~** property of ‘grandfather’.

So, we have confirmed that the ‘inheritance’ has been successfully obtained although it is in the form of a reference. ![ico-25 smile]

Every object created with a literal or with the **~Object~** constructor gets this very same reference.

•••• question
Why do we even need the keyword **_new_**?

Good question. We have just got an heir with no **_new_** at all: we wrote a literal, and grandad’s chest is ours already. That would not work in **Java**: there **_new_** is the only way to ‘give birth’ to an object from a class. In _JS_, **_new_** is a jacket at a family party: put on to look like **Java**, and very respectable it looks too. There is no class behind it — only the same objects and references to the chest. What work **_new_** does after all, we shall honestly work out below, in the section ‘What new does’ ![ico-25 smile]
••••

So, let’s summarise:

••••
![ico-20 green-ok] ‘inheritance’ is stored in the _prototype_ property of the ‘grandfather’;
![ico-20 green-ok] the ‘heir’ receives the _&#95;&#95;proto&#95;&#95;_ property (which appears in the console as _[[Prototype]]_);
![ico-20 green-ok] the property _&#95;&#95;proto&#95;&#95;_ is a reference to the ‘inheritance chest’;
![ico-20 green-ok] The prototype object is a reference data type; therefore, both the _prototype_ property of the ‘grandfather’ and the _&#95;&#95;proto&#95;&#95;_ property of all its ‘descendants’ are references to the same object (‘the chest of inheritance’).
••••

![](illustrations/prototype.svg)

___

## ![ico-25 icon] constructor⟪constructor⟫

Let’s declare a function called **~User~** and call it using the keyword **~_new_~**:

◘◘![ico-25 cap] **2**◘◘

~~~js
function User () {}

var user = new User()

user.name = 'Piter'

console.dir(User)

console.log(user)
~~~

Now let’s pay attention to the first thing we see in the object **~_prototype_~** of the **~User~** function and in the _~^^[[Prototype]]^^~_ property of the instance **~user~**: it is the property **~_constructor_~**:

~~~console
▼ ƒ User()
    length: 0
    name: "User"
  ▼ prototype:
      ► constructor: ƒ User()
      ► [[Prototype]]: Object
    arguments: null
    caller: null
  ► [[Prototype]]: ƒ ()
~~~

~~~console
▼ User {name: 'Piter'}
    name: "Piter"
  ▼ [[Prototype]]: Object
    ► constructor: ƒ User()
    ► [[Prototype]]: Object
~~~

That is, the function **~User~** is the **~_constructor_~**.

We also see that the function has a **~_prototype_~** property. It holds an object, and that object has a **~_constructor_~** property — a reference to the function **~User~** itself.

The _~^^[[Prototype]]^^~_ of the **~user~** instance refers to that very same object, so through it we also reach **~_constructor_~**, i.e. the function **~User~**.

Let’s check that both references point to the same function:

~~~demo
> User.prototype.constructor === user.__proto__.constructor
< true
~~~

So, the **~user~** instance has a reference to both the **~User~** function and its prototype. The paradox is that now each instance can create new instances using the reference to the constructor function that is stored in its prototype:

~~~js
const clone = new user.__proto__.constructor()
~~~

Let’s ensure that the _~^^[[Prototype]]^^~_ property of the **~clone~** instance is a reference to the **~_prototype_~** object of the **~User~** function:

~~~demo
> user.__proto__ === User.prototype
< true
> clone.__proto__ === User.prototype
< true
~~~

^^Thus, our ‘grandfather’ is a **_function_**, i.e. an acting agent, not some kind of scheme. In addition, in the ‘inheritance chest’ (the **~_prototype_~** object) there is a reference to the ‘grandfather’ from whom the inheritance was obtained.^^

••••
Such references are called **cyclical**: the _prototype_ object refers to the function through its **_constructor_** property, and the function refers back to that object through its _prototype_ property.
••••

☼☼☼ Funcs are our jam! ☼☼☼

•••• none
We see that **_functions are the basis of the prototype inheritance model._**

The question is what a constructor function does during the instance creation process.

The point is that the body of any function contains some code that is executed when the function is called.
Every function has a reference to the call context _this_ at the moment of its call.
When a function is called as a constructor, the call context will be the newly created **instance**.
What does a constructor function do? It creates its **own** properties on the instance it creates using the _this_ reference.
••••

••••
So, the function participates in the creation of an instance in two ways:
![ico-20 green-ok] Passive participation: it stores **_inheritance_** for future instances.
![ico-20 green-ok] Active participation: it creates its _own properties_ on the instance.
••••

◘◘![ico-25 cap] **3**◘◘

~~~js
function User (name = 'Unknown', speciality = 'developer') {
  this.name = name
  this.speciality = speciality
}
~~~

~~~demo
> var user = new User('Piter', 'worker')
< undefined
> user
< ▼ User {name: 'Piter', speciality: 'worker'}
<     name: "Piter"
<     speciality: "worker"
<   ▼ [[Prototype]]: Object
<       ► constructor: ƒ User(name = 'Unknown', speciality = 'developer')
<       ► [[Prototype]]: Object
~~~

![](illustrations/constructor.svg)

___

^^^[4]

^^Let's consider such an example:^^

~~~demo
> var sigma = new (function Sigma () {})
< undefined
> var sample = new (function Sigma () {})
< undefined
> sigma.__proto__.constructor
< ƒ Sigma () {}
> sample.__proto__.constructor
< ƒ Sigma () {}
> sample.__proto__.constructor === sigma.__proto__.constructor
< false
~~~

^^For creating two instances **~sigma~** and **~sample~**, we used the functional expression **_~(function Sigma () {})~_**.^^
^^![ico-25 warn] Note that outside the parentheses, the name **~_Sigma_~** is not visible. That is, when creating the next instance, this would be a new function.^^
^^Both instances received the property **_~&#95;&#95;proto&#95;&#95;~_** (_~^^[[Prototype]]^^~_), which is a reference to the **~_prototype_~** property of the constructor, i.e., a certain function declared using the functional expression **_~(function Sigma () {})~_**.^^
^^![ico-25 warn] As a result of evaluating the two functional expressions used when creating the instances **~sigma~** and **~sample~**, two references to different functions were created, and these references were stored in the **_~&#95;&#95;proto&#95;&#95;.constructor~_** property of each instance.^^

^^^
___

## ![ico-25 icon] Delegation instead of inheritance⟪Delegation_instead_of_inheritance⟫

In the class-based inheritance model, objects are assembled according to class blueprints. All their properties and methods are hardcoded in the class and copied into the new object during creation.
In JavaScript, things are different: here we deal only with objects, not blueprints. Even a constructor function is an object. It has a special property called **~_prototype_~**.

••••
When a new instance is created (via **_new_**), the engine creates an empty object whose hidden reference points to the _prototype_ of the constructor function from the moment it is born. It is thanks to this reference that the new object becomes an **instance** of the constructor function. This is the reference we see in the console as _[[Prototype]]_.
••••

What happens when we access a property that doesn't exist in the instance itself? The instance doesn't go to the constructor — it directly accesses the prototype via its hidden reference: 'I don't have this, check your own.'
If the prototype finds the property — it returns its value; if not — it continues along the prototype chain until it hits emptiness (~_null_~), and then returns ~_undefined_~.

••••
Therefore, **delegation** is a much more accurate name for this model than _inheritance_: objects don't copy anything from each other, but simply delegate the search for missing properties to their prototype.
••••

___

### ![ico-20 icon] Object.setPrototypeOf⟪Object.setPrototypeOf⟫

With the help of the **~_Object.setPrototypeOf()_~** method, you can establish such a connection between objects without using the **~_new_~** keyword.

~~~demo
> var dev = new (function Developer () { this.name = 'Piter' })
< undefined
> var proto = { speciality: 'developer', profile: 'front-end' }
< undefined
> Object.setPrototypeOf(proto, null)
< ► {speciality: 'developer', profile: 'front-end'}
> Object.setPrototypeOf(dev, proto)
< ▼ Developer {name: 'Piter'}
<     name: "Piter"
<   ▼ [[Prototype]]: Object
<       profile: "front-end"
<       speciality: "developer"
> dev.__proto__
< undefined
> proto.__proto__
< undefined
~~~

^^There are two oddities here. The first: _~dev.&#95;&#95;proto&#95;&#95;~_ returned ~_undefined_~, although **~dev~** does have a prototype — **~proto~**. The thing is, **_~&#95;&#95;proto&#95;&#95;~_** is not an own property of an object but the get/set pair we saw in the console inside **~Object.prototype~**. We cut the chain: **~proto~** no longer has a prototype (~_null_~), so **~Object.prototype~** is gone from the chain of **~dev~** — and that pair went with it.^^
^^The second: the console still prints _~Developer {name: 'Piter'}~_. This name comes not from the JavaScript language but from the engine's internal data (V8, for example), which the browser console or Node.js displays. JS code cannot reach it.^^
^^The object **~dev~** itself no longer remembers the function ~_Developer_~: there is no **~_constructor_~** property either in it or in **~proto~**, and the chain ends there. Delegation still works, though — everything in **~proto~** is available to **~dev~**:^^

~~~demo
> dev.constructor
< undefined
> dev.speciality
< 'developer'
~~~

There are also other ways to create objects without a constructor and inheritance through its **~_prototype_~** property. These include factory methods, which we will discuss later, and other approaches.

___

### ![ico-20 icon] OLOO⟪OLOO⟫

^^In the middle of the 2000s, Douglas Crockford (author of **JavaScript: The Good Parts**) proposed stopping to pretend that JavaScript has classes and instead linking objects directly. He popularized a pattern that in the ES5 standard became the **~_Object.create()_~** method:^^

◘◘![ico-25 cap] **5**◘◘

~~~js
const proto = {
  say () {
    return `Hi, I am ${this.name}`
  }
}

const dev = Object.create(proto)
dev.name = 'Piter'
~~~

^^In the series of books _You Don't Know JS_, Kyle Simpson developed the idea of Crockford into a full-fledged architectural style **OLOO** (_Objects Linked to Other Objects_).^^
^^The essence of OLOO lies in abandoning the mental model of 'parent → child' in favor of behavior delegation (_Behavior Delegation_) between equal objects.^^

◘◘![ico-25 cap] **6**◘◘

~~~js
var Employee = {
  setName (name) {
    this.name = name
  },
  getName () {
    return this.name
  }
}

var Developer = Object.create(Employee)

Developer.setup = function (name, stack) {
  this.setName(name)
  this.stack = stack
}

Developer.code = function () {
  return `${this.getName()} writes ${this.stack}`
}
~~~

~~~demo
> var dev = Object.create(Developer)
< undefined
> dev.setup('Piter', 'Vue.js')
< undefined
> dev.code()
< 'Piter writes Vue.js'
~~~

^^With **OLOO**, we eliminate the confusion with **~_new_~**, the lost context ~_this_~ when forgetting **~_new_~**, and the properties ~_.prototype_~ and ~_.constructor_~. The chain of connections is maximally transparent:^^

•••• none
_dev_ → **_Developer_** → **_Employee_** → _Object.prototype_
••••

___

### ![ico-20 icon] Object.getPrototypeOf()⟪Object.getPrototypeOf⟫

•••• warn
The property _&#95;&#95;proto&#95;&#95;_ is considered deprecated in modern JavaScript: it depends on the presence of _Object.prototype_ in the chain and can be easily broken or overwritten (for example, when parsing JSON with the key '_&#95;&#95;proto&#95;&#95;_'). Instead, static methods **_Object.getPrototypeOf()_** and **_Object.setPrototypeOf()_** are always used, which directly access the internal slot _[[Prototype]]_ bypassing the inheritance chain.
••••

Let's consider such an example:

~~~demo
> const proto = Object.create(null)
< undefined
> const user = Object.create(null)
< undefined
> Object.setPrototypeOf(user, proto)
< ► {}
> proto.role = 'user'
< 'user'
> user
< ▼ {}
<    ▼ [[Prototype]]: Object
<        role: "user"
> user.__proto__
< undefined
> Object.getPrototypeOf(user)
< ► {role: 'user'}
> proto.__proto__
< undefined
> Object.getPrototypeOf(proto)
< null
~~~

^^And don't let the line in the console confuse you:^^

~~~console
    ▼ [[Prototype]]: Object
~~~

^^The console labels this way any object it found no other name for. In fact, neither **~user~** nor **~proto~** is connected to **~Object~**: their chain is **~user~** → **~proto~** → ~_null_~.^^

^^That is why they have no **_~&#95;&#95;proto&#95;&#95;~_** either: this get/set pair lives in **~Object.prototype~**, which is not in their chain. Inheritance still works, though: everything in the object **~proto~** is available to the object **~user~**.^^

___

^^Let's add the property **~_name_~** to the object **~user~** from the previous example:^^

~~~demo
> user.name = 'Piter'
< 'Piter'
> user.name
< 'Piter'
> user.role
< 'user'
> user
< ▼ {name: 'Piter'}
<      name: "Piter"
<    ▼ [[Prototype]]: Object
<        role: "user"
~~~

The property **~_name_~** of the object **~user~** is an _own_ property, while the property **~_role_~** is an _inherited_ property, since this property belongs to the object _~^^[[Prototype]]^^~_, but we access this property in the same way as we do with the property **~_name_~**.

•••• warn
Since the prototype is an object, instances ‘inherit’ a set of properties and methods from it. What this means is that all properties and methods present in the prototype object will be accessible to every instance, and the instance will be able to access them in the same way as its own properties; however, these properties and methods are not the instance’s own properties. These are _inherited_ properties and methods.
The difference between **own** and _inherited_ properties is very significant: own properties belong to each instance separately — color or size, for example — while inherited ones are shared by all. Change a value in the prototype itself, and every instance sees the new value at once.
••••

But assignment through an instance does not change the prototype: it creates an **own** property with the same name on the instance, and that property hides the inherited one. This is called **shadowing**:

~~~demo
> user.role = 'admin'
< 'admin'
> proto.role
< 'user'
> delete user.role
< true
> user.role
< 'user'
~~~

The real danger is elsewhere: if the prototype holds an array or an object and an instance **changes** it (adds an item to the array, say), every instance sees the change — there is only one such array for all of them.

___

### ![ico-25 warn] Anti-pattern⟪Anti-pattern⟫

Anti-pattern of inheritance without **~_new_~**

◘◘![ico-25 cap] **7**◘◘

~~~js
function Sigma () {}

Sigma.prototype.say = function () {
  console.log('I\'m the instance of Sigma: ', this instanceof Sigma)
}
var obj = {}
obj.__proto__ = Sigma.prototype
obj.say()
~~~

At the language and syntax level, this code will run without errors and output **_~true~_**, but in modern development it is considered an unacceptable anti-pattern for four reasons: engine performance, skipping constructor initialization, deprecated API, and insecurity.

•••• error
![ico-20 error] Critical hit to performance: Changing the prototype of an already created object is one of the most expensive operations in modern JS engines;
![ico-20 error] The prototype (methods) binding was performed, but the state initialization step (own properties of the instance) was skipped;
![ico-20 error] Use of the deprecated _&#95;&#95;proto&#95;&#95;_ API, which is considered unsafe in modern engines and may be removed in the future;
![ico-20 error] Direct writing to _&#95;&#95;proto&#95;&#95;_ is a classic vector for Prototype Pollution attacks if the key or value comes from untrusted data. Modern linters (e.g., ESLint with the no-proto rule) strictly prohibit such syntax.
••••

___

## ![ico-25 icon] this⟪this⟫

☼☼☼ Reference is a lockpick ☼☼☼

![](illustrations/call-context.svg)

Once again about the call context of a function: when a function is called, it receives a reference to the call context through the Lexical Environment. Inside the function body, we access this reference through the keyword ~_this_~.

As mentioned above, when a function is called as a constructor, the call context will be the created **instance**.

The instance is created by the engine when we call the function using the **~_new_~** keyword. It creates it before the function body is executed and passes a reference to it as the call context of the constructor function.

The constructor creates the instance's own properties and methods using the ~_this_~ keyword. That is, if an instance's own method accesses any of the instance's properties (whether its own or inherited), it does so through the ~_this_~ keyword.

Inherited methods of an instance also access the instance's properties through the ~_this_~ keyword. In other words, inherited methods do not know that they are inherited. They simply execute in the context of the instance that calls them.

That is, when creating prototype (or **inherited**) methods, we use the ~_this_~ keyword, understanding that it will be a reference to the instance that calls the method.

◘◘![ico-25 cap] **8**◘◘

~~~js
function Post (author) {
  this.published = Date.now()
  this.author = author
  this.title = prompt('Enter the title:')
  this.text = prompt('Enter the text:')
}

Post.prototype.getAuthor = function () {
  return `Post author: ${this.author}`
}
~~~

~~~demo
> var post1 = new Post('Piter')
< undefined
> var post2 = new Post('Helen')
< undefined
> post1.getAuthor()
< 'Post author: Piter'
> post2.getAuthor()
< 'Post author: Helen'
~~~

In this example, the inherited method **~_getAuthor_~** accesses the instance's own property **_~author~_** through the ~_this_~ keyword.

Having created two instances **~post1~** and **~post2~**, we confirmed that the function **~Post~** creates the instance's own property **_~author~_** with a unique value for each instance.

We also confirmed that when each of these instances calls the inherited method **~_getAuthor_~**, the value of the property **_~author~_** of that very instance that called the method is returned.

Let's add a prototype property **~_publisher_~**, which will become an **^^inherited^^** property of the instances. To do this, we declare the inherited method **~_setPublisher_~**:

~~~js
Post.prototype.setPublisher = function (name) {
  var ref = Object.getPrototypeOf(this)
  ref.publisher = name
}
~~~

Note that to access the inherited property **~_publisher_~**, we use the **~Object.getPrototypeOf(this)~** method to obtain a reference to the prototype.
If we had used ~_this_~ directly, we would have set the value of the **^^_own_^^**, not the **^^_inherited_^^** property of the instance. Then each instance would have its own **~_publisher_~** property, rather than a shared inherited one.

~~~demo
> post1.setPublisher('Google')
< undefined
> post1.publisher
< 'Google'
> post2.publisher
< 'Google'
> post2.setPublisher('Youtube')
< undefined
> post1.publisher
< 'Youtube'
> post2.publisher
< 'Youtube'
~~~

___

## ![ico-25 icon] The prototype chain⟪The_prototype_chain⟫

Let's log the instance **_~post2~_** from the previous example 8 to the console:

~~~console
▼ Post {published: 1796284775075, author: 'Helen', title: 'Hi!', text: "I'm Helen!"}
    author: "Helen"
    published: 1796284775075
    text: "I'm Helen!"
    title: "Hi!"
  ▼ [[Prototype]]: Object
      ► getAuthor: ƒ ()
        publisher: "Youtube"
      ► setPublisher: ƒ (name)
      ► constructor: ƒ Post(author)
      ► [[Prototype]]: Object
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
        ► __proto__: (...)
        ► get __proto__: ƒ __proto__()
        ► set __proto__: ƒ __proto__()
~~~

Notice that the property _~^^[[Prototype]]^^~_ appears twice. In the first _~^^[[Prototype]]^^~_, we see ~constructor: ƒ Post(author)~, and in the second — ~constructor: ƒ Object()~.

This is the **_^^prototype chain^^_** of the instance **_~post2~_**.

^^In the console this chain looks like a matryoshka doll: each next _~^^[[Prototype]]^^~_ is nested inside the previous one. In fact the objects are not nested — each one merely holds a reference to the next.^^

Each property and method in this chain is accessible to any instance via a reference to the prototype. No matter how long the chain is, the instance will always have access to all properties and methods present in this chain.
Let's check that the instance **_~post2~_** has access to inherited methods from the second _~^^[[Prototype]]^^~_, i.e., methods inherited from the **~Object~** constructor:

~~~demo
> post2.hasOwnProperty('author')
< true
> post2.propertyIsEnumerable('author')
< true
> post2.hasOwnProperty('constructor')
< false
> Object.getPrototypeOf(post2).hasOwnProperty('constructor')
< true
> Object.getPrototypeOf(post2).propertyIsEnumerable('constructor')
< false
~~~

Each time we access a property or method of an instance, the engine first looks for it in the instance itself, and then traverses down the prototype chain. If the property or method is not found in the chain, ~_undefined_~ is returned.

Note that if the instance's own property **_~author~_** of **~post2~** is **^^enumerable^^**, then the **~_constructor_~** property in both the first and second _~^^[[Prototype]]^^~_ is already **^^non-enumerable^^**.

•••• warn
All properties and methods that we create ourselves without calling **_Object.defineProperty()_** or **_Object.defineProperties()_** will be **enumerable**. And all properties and methods that are created by the engine (for example, **_constructor_**), will be **non-enumerable**.
By default, all built-in properties and methods of the standard (both native and host objects) are **non-enumerable** regardless of whether they are in the prototype (**_Array.prototype.push_**), in the constructor itself (**_Object.keys_**), or in the instance (_arr.length_).
••••

^^![ico-25 pin] From an object's method to its prototype, you can reach directly — using the **~super~** keyword, without any classes:^^

[%%%**~super~** in object literals%%%](page/super-in-object-literals)

___

## ![ico-25 icon] What new does⟪What_new_does⟫

So far we have obtained an inheritor in four ways: with an object literal, by calling a function with the keyword **~_new_~**, with the method **~_Object.setPrototypeOf()_~** and with the method **~_Object.create()_~**. The result is similar, but **~_new_~** does more. Let’s break down what exactly.

You have already seen _~^^[[Prototype]]^^~_ in the console, in double square brackets. That is how the language specification marks **^^internal^^** properties and methods. It is the **^^JavaScript engine^^** itself that works with them: an object has them ‘under the bonnet’, but our code cannot reach them by name.

•••• none
A function declared with **_function_** has two such internal methods:

![ico-20 pin] **_[[Call]]_** — the engine carries it out on an ordinary call: _User('Ann')_
![ico-20 pin] **_[[Construct]]_** — the engine carries it out on a call with **_new_**: _new User('Ann')_
••••

It is **~_[[Construct]]_~** that makes a function a constructor: if the function has it, the engine lets it be called with **~_new_~**.

![ico-20 warn] And built-in **functions** that were never meant to be constructors — **~parseInt~**, for instance — have no **~_[[Construct]]_~** at all, so a call with **~_new_~** ends in an error:

~~~demo
> new parseInt('5')
! Uncaught TypeError: parseInt is not a constructor
~~~

**~new User('Ann')~** is an **expression**. To get its value, the engine goes through a sequence of actions: most of them it performs itself, one it hands to our function:

![](illustrations/block-scheme-new-eng.svg)

•••• none
1. the engine evaluates _User_: it looks up the name and finds its value — a function object. No such name — a **ReferenceError**;
2. the engine evaluates the arguments, left to right: **_'Ann'_**;
3. the engine checks whether _User_ has the internal method **_[[Construct]]_**. If not, evaluation ends in a **TypeError: User is not a constructor**;
4. the engine carries out **_[[Construct]]_**: it takes **_User.prototype_** and makes a new, empty object whose internal slot _[[Prototype]]_ holds a reference to **_User.prototype_** from birth — as with **_Object.create(User.prototype)_**. No constructor is called for this — not **_Object_**, not any other: the engine makes the object itself;
5. the engine calls _User_ with the arguments, with _this_ inside it pointing at the new object. This is where _our code_ works: the function fills the ready-made object with properties;
6. the engine decides what the value of the expression is: if the function returned an object, that object; otherwise the object made in step 4.
••••

Steps 1–4 and 6 are the engine’s work. Our code works in step 5 only.

Let us repeat steps 4–6 by hand, with the means we already know. Step 5 goes like this: we put the function into the object for a moment and call it as a method — after all, ~_this_~ points at whoever made the call:

◘◘![ico-25 cap] **9**◘◘

~~~js
function User (name) {
  this.name = name
}

User.prototype.hello = function () {
  return 'Hi, ' + this.name
}

var byHand = Object.create(User.prototype)   // 4

byHand.init = User                           // 5
byHand.init('Ann')                           // 5
delete byHand.init
~~~

And now the same thing in one line, with **~_new_~**:

~~~js
var byNew = new User('Ann')                  // 1–6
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

The result is the same. The only difference: the engine hands the object to the function as ~_this_~ directly, without a temporary **~init~** property. In substance, though, this is exactly what happens.

___

Step 6 has a proviso. If the function returns an object of its own, that object becomes the value of the expression, and the one made in step 4 is lost. A primitive, on the other hand, the engine simply ignores:

◘◘![ico-25 cap] **10**◘◘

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

![ico-20 warn] Note that what makes a function a constructor is **~_[[Construct]]_~**, not the **~_prototype_~** property. **~_prototype_~** is only what the instances inherit. Take it away and **~_new_~** still works — the instance simply inherits from **~Object.prototype~**:

◘◘![ico-25 cap] **11**◘◘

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

And if **~_new_~** is forgotten, the engine carries out **~_[[Call]]_~** — an ordinary call. It makes no new object, ~_this_~ points at the global object, the property goes there, and the function returns ~_undefined_~:

~~~demo
> var ann = User('Ann')
< undefined
> ann
< undefined
> window.name
< 'Ann'
~~~

Further on in the course we shall meet functions that have no **~_[[Construct]]_~**: they cannot be called with **~_new_~**, and trying ends in a **~TypeError~**. And others for which, the other way round, an ordinary call is forbidden: they are called with **~_new_~** only. Each of them in its own lesson.

___

## ![ico-25 icon] native and host constructors⟪native_and_host_constructors⟫

### ![ico-20 icon] Built-in constructors⟪Built-in_constructors⟫

Built-in / Native objects are defined by the ECMAScript specification and exist in any JavaScript execution environment (in the browser, in Node.js, in Deno, in embedded microcontrollers).
Built-in constructors are constructors whose code is inside the engine itself. When we call them with the keyword **~_new_~**, the engine carries out all steps 1–6, and the object is special: it has internal data that cannot be obtained otherwise.
These include **~Object~**, **~Function~**, ~Array~, ~String~, ~Number~, ~Boolean~, **~Date~**, ~RegExp~, **~Error~**, ~Map~, ~Set~, ~Promise~, ~Proxy~ and others.
That is why instances of built-in constructors cannot be created 'manually' using methods **~_Object.setPrototypeOf()_~** or **~_Object.create()_~**. For example, a date has an internal time moment, which only the **~Date~** constructor itself creates. If we try to do something like:

~~~demo
> var fake = Object.create(Date.prototype)
< undefined
> fake.getFullYear()
! Uncaught TypeError: this is not a Date object.
> fake.toISOString()
! Uncaught TypeError: Method Date.prototype.toISOString called on incompatible receiver [object Object]
> fake.setFullYear(2026)
! Uncaught TypeError: Method Date.prototype.setFullYear called on incompatible receiver [object Object]
> fake.valueOf()
! Uncaught TypeError: this is not a Date object.
~~~

Similarly, we cannot create 'manually' an instance of the built-in constructor **~Error~**:

~~~demo
> var fakeError = Object.create(Error.prototype)
< undefined
> throw fakeError
! Uncaught Error {}
> fakeError.stack
< undefined
> throw new Error('Bug')
! Uncaught Error: Bug
~~~

The fake can be thrown, but it has not become a real error: it has neither a message nor a call stack (~stack~) — only the **~Error~** constructor itself writes them into the object.

**~Math~**, **~JSON~** and **~Reflect~**, on the other hand, are not constructors and not functions at all: they are ready-made ‘toolbox’ objects with neither **~_[[Call]]_~** nor **~_[[Construct]]_~**. **~Symbol~** and **~BigInt~** are functions, but without **~_[[Construct]]_~**: they are called without **~_new_~**.

___

☼☼☼ Everything comes from Object, the Adam of all ☼☼☼

@@@@
<img src="/images/slogans/object-adam-en.svg" width=340 height=340/>
The built-in **~Object~** constructor is a kind of ‘Adam’, the eldest ‘grandfather’ of the JS world. His ‘inheritance chest’, **~Object.prototype~**, closes the prototype chain of almost every standard entity: arrays, functions, dates, ordinary objects. The _~^^[[Prototype]]^^~_ slot of the chest itself is empty (~_null_~): there is no one older in the chain.
@@@@

The ‘grandfather’ himself is not in the chain — his chest is. But the chest holds a reference to the ‘grandfather’: ~_Object.prototype.constructor_~ is **~Object~**. Through it, any ordinary object finds the one who left it the inheritance. For an array or a date, a closer reference of its own shadows this one: ~_Array.prototype.constructor_~, ~_Date.prototype.constructor_~.

However, in JS you can create ‘orphans’ without ancestors:

~~~js
var orphan = Object.create(null)
~~~

**~Object.prototype~** is the ‘gene pool’ (‘DNA’) of the **~Object~** constructor: a passive set of basic traits and skills (~toString~, ~valueOf~) that is passed down to every descendant through an invisible ‘umbilical cord’ (_~^^[[Prototype]]^^~_).

Static methods of the **~Object~** constructor are the ‘Tools of Adam himself’: personal skills and implements of the first ancestor, which he uses himself but does not record in the common gene pool for passing on to his children.

The instance calls the methods from the **~Object.prototype~** chest as if they were its own.

~~~js
var user = {
  name: 'Piter'
}
user.hasOwnProperty('name')
~~~

Static methods of the **~Object~** constructor are called from outside the instance, and the instance is passed to the method as a ‘patient’.

~~~js
var user = {
  name: 'Piter'
}
Object.hasOwn(user, 'name')
~~~

And most importantly: static methods do not care whether the object has a ‘lineage’: even if you create an ‘orphan’ without ancestors, the external Object tools will still work on it flawlessly:

~~~js
var orphan = Object.create(null)
orphan.name = 'Piter'
~~~

~~~demo
> Object.keys(orphan)
< ► ['name']
> Object.getOwnPropertyDescriptor(orphan, 'name')
< ► {value: 'Piter', writable: true, enumerable: true, configurable: true}
~~~

The transition from the inherited method ~_user.hasOwnProperty('name')_~ to the static method ~_Object.hasOwn(user, 'name')_~ appeared in the **^^ES2022^^** standard — this is a classic example of how the 'surgical tool from the outside' proved to be more reliable and safer than the 'genes inherited from ancestors'.
Calling ~_user.hasOwnProperty('name')_~ breaks in three quite real situations, and in all three the static ~_Object.hasOwn()_~ saves the code:

![ico-25 warn] ‘Orphan’ objects without a prototype: ~_Object.create(null)_~ (such objects are often created by libraries, URL parsers, and template engines ‘under the hood’).

~~~js
var user = Object.create(null)
user.name = 'Piter'
~~~

~~~demo
> user.hasOwnProperty('name')
! Uncaught TypeError: user.hasOwnProperty is not a function
> Object.hasOwn(user, 'name')
< true
~~~

![ico-25 warn] Accidental shadowing (property overwrite). Since ~_hasOwnProperty()_~ lies deep in **~Object.prototype~**, any own property with the same name on the object itself will override it (the shadowing rule applies):

~~~js
var user = {
  name: 'Piter',
  hasOwnProperty: 'Nothing here...'
}
~~~

~~~demo
> user.hasOwnProperty('name')
! Uncaught TypeError: user.hasOwnProperty is not a function
> Object.hasOwn(user, 'name')
< true
~~~

![ico-25 warn] Data from an untrusted source. Imagine that your server accepts JSON from a user (for example, from a registration form or an API request). An attacker can send JSON with a ~_hasOwnProperty_~ key — the own property shadows the method from the prototype, and an access check that relies on it breaks:

~~~demo
> const payload = JSON.parse('{"hasOwnProperty": null, "isAdmin": true}')
< undefined
> payload.hasOwnProperty('isAdmin')
! Uncaught TypeError: payload.hasOwnProperty is not a function
> Object.hasOwn(payload, 'isAdmin')
< true
~~~

___

### ![ico-20 icon] Host constructors⟪Host_constructors⟫

Host constructors (and host objects in general) are not part of the JavaScript language itself: they are ‘lent’ to it by the host program in which this JavaScript runs. In the browser the host is the browser itself; in Node.js it is the Node.js runtime, where the V8 engine only executes the code. We will study the browser’s host objects later.

But regardless of who created the object — a native constructor or a host constructor — at the end of the prototype chain they all converge to the single language foundation (**~Object.prototype~**).

You have been working with one host object since the very start of the course — **~console~**. It is not in the ECMAScript specification: the host, a browser or Node.js, provides it. It has the methods ~log~, ~dir~, ~info~, ~warn~, ~error~ and others.

~~~console
▼ console
  ► assert: ƒ assert()
  ► clear: ƒ clear()
  ► context: ƒ context()
  ► count: ƒ count()
  ► countReset: ƒ countReset()
  ► createTask: ƒ createTask()
  ► debug: ƒ debug()
  ► dir: ƒ dir()
  ► dirxml: ƒ dirxml()
  ► error: ƒ error()
  ► group: ƒ group()
  ► groupCollapsed: ƒ groupCollapsed()
  ► groupEnd: ƒ groupEnd()
  ► info: ƒ info()
  ► log: ƒ log()
  ► memory: MemoryInfo {totalJSHeapSize: 10000000, usedJSHeapSize: 10000000, jsHeapSizeLimit: 3760000000}
  ► profile: ƒ profile()
  ► profileEnd: ƒ profileEnd()
  ► table: ƒ table()
  ► time: ƒ time()
  ► timeEnd: ƒ timeEnd()
  ► timeLog: ƒ timeLog()
  ► timeStamp: ƒ timeStamp()
  ► trace: ƒ trace()
  ► warn: ƒ warn()
    Symbol(Symbol.toStringTag): "console"
  ► [[Prototype]]: Object
~~~

You can go over the enumerable properties of an object with a **~for...in~** loop. Note that **~for...in~** visits not only the object’s own properties but also the inherited ones — along the whole prototype chain. Only enumerable ones, though: that is why it will not show, say, ~toString~ from **~Object.prototype~**.

~~~js
for (var prop in console) {
  console.log(typeof console[prop], console[prop])
}
~~~

~~~console
function ƒ debug() { [native code] }
function ƒ error() { [native code] }
function ƒ info() { [native code] }
function ƒ log() { [native code] }
function ƒ warn() { [native code] }
function ƒ dir() { [native code] }
function ƒ dirxml() { [native code] }
function ƒ table() { [native code] }
function ƒ group() { [native code] }
function ƒ groupCollapsed() { [native code] }
function ƒ groupEnd() { [native code] }
function ƒ clear() { [native code] }
function ƒ count() { [native code] }
function ƒ countReset() { [native code] }
function ƒ assert() { [native code] }
function ƒ profile() { [native code] }
function ƒ profileEnd() { [native code] }
function ƒ time() { [native code] }
function ƒ timeLog() { [native code] }
function ƒ timeEnd() { [native code] }
function ƒ timeStamp() { [native code] }
function ƒ context() { [native code] }
function ƒ createTask() { [native code] }
~~~

You can call a method by writing its name in square brackets — which means the method name can be **computed** while the program runs:

~~~js
console['info']('Hi!')
console['error']('Hi!')
~~~

Let’s put this to use. Suppose we have a status summary of services: **_~true~_** means the service is up, **_~false~_** means it is down. We print the names of working services with **~console.info~** and the names of failed ones with **~console.error~**, so they catch the eye at once. The ternary operator picks the method name:

◘◘![ico-25 cap] **12**◘◘

~~~js
var services = {
  auth: true,
  payments: true,
  search: false,
  mail: true,
  storage: false
}

for (var service in services) {
  console[services[service] ? 'info' : 'error'](service)
}
~~~

Here **~for...in~** is safe: **~services~** is a plain literal, and its chain (**~Object.prototype~**) has no enumerable properties. If an object has inherited enumerable properties, **~for...in~** will list them too — tell own properties apart with **~Object.hasOwn()~**, which we met above.

___

### ![ico-20 icon] Constructors Object and Function: which is first?⟪Constructors_Object_and_Function:_which_is_first?⟫

A function is a **^^callable object^^**. Functions declared using the **~_function_~** keyword are instances of the **~Function~** constructor. On the other hand, functions are objects, i.e., instances of the **~Object~** constructor.

~~~demo
> function sigma () {}
< undefined
> sigma instanceof Function
< true
> sigma instanceof Object
< true
~~~

The built-in constructors **~Object~** and **~Function~** are functions, hence they are instances of the **~Function~** constructor. On the other hand, they are objects, i.e., instances of the **~Object~** constructor.
Let's check this with the function **_~getPrototypeChain()~_**, which returns the prototype chain of an object as one string. It labels a prototype by its full name — ~_User.prototype_~ — only if the prototype has its own **~_constructor_~** property; a nameless prototype shows up as ~{ … }~:

◘◘![ico-25 cap] **_getPrototypeChain()_**◘◘

~~~js
function getPrototypeChain (obj) {
  var chain = []
  var proto = Object.getPrototypeOf(obj)
  while (proto !== null) {
    chain.push(Object.hasOwn(proto, 'constructor')
      ? proto.constructor.name + '.prototype'
      : '{ … }')
    proto = Object.getPrototypeOf(proto)
  }
  chain.push('null')
  return chain.join(' → ')
}
~~~

~~~demo
> getPrototypeChain(Object)
< 'Function.prototype → Object.prototype → null'
> getPrototypeChain(Function)
< 'Function.prototype → Object.prototype → null'
~~~

This is one of the most interesting paradoxes of JS: the **~Function~** constructor is its own instance, just as the **~Object~** constructor is an instance of the **~Object~** constructor.
If they were created by ordinary code using the **~_new_~** operator, a deadlock would arise: to create the **~Function~** constructor, you need the **~Function~** constructor, which does not yet exist. But since they are created not by JavaScript itself, but by the engine in **^^C++^^**, it simply allocates four chunks of data in memory and manually sets up references between them.

•••• none
Even before your code runs, the engine performs four steps to create the **_Object_** and **_Function_** constructors and link them together:

1. _Object.prototype_ is created (the main ‘gene pool’ of all objects). The engine ‘molds’ it from nothing (**_null_**) and puts basic methods (**_toString_**, **_valueOf_** ...) there.
2. _Function.prototype_ is created (a shared ‘garage’ for all functions). The engine turns it into a function object (but an empty one that does nothing when called) and writes a reference to _Object.prototype_ from step 1 into its hidden slot _[[Prototype]]_. This is where **_.call()_**, **_.apply()_** and **_.bind()_** are placed.
3. The engine creates the function **_Function_**, writes a reference to the object _Function.prototype_ from step 2 into its _prototype_ property, and manually writes a reference to that very same _Function.prototype_ into its own hidden slot _[[Prototype]]_. This results in a closed loop: **_Function_** is itself a function, and it also stores the blueprints for all functions.
4. The engine creates the function **_Object_**, links its property _Object.prototype_ to the object from step 1, and its own hidden prototype _[[Prototype]]_ points to _Function.prototype_ from step 2 (because **_Object_** is also a function!).
••••

![](illustrations/intrinsics-eng.svg)

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? Where is the thing that all instances of the constructor function **_User_** will inherit stored?

+ In the object **_User.prototype_**
= Correct! Every instance gets a reference to this object in its hidden _[[Prototype]]_ slot — one object for all.

- In the hidden _[[Prototype]]_ slot of the function **_User_** itself
= Wrong. That slot leads to **_Function.prototype_**: it holds what the function itself inherits (**_call_**, **_apply_**, **_bind_**), not what its instances inherit.

- Each instance holds its own copy
= Wrong. Nothing is copied: an instance holds only a reference to the prototype and turns to it when it lacks a property of its own.

- In the **_constructor_** property of the instance
= Wrong. **_constructor_** is a reference to the function **_User_** itself, and it lives not in the instance but in **_User.prototype_**.

? What is **_b.color_**?

~~~js
function Cup () {}
Cup.prototype.color = 'white'

var a = new Cup()
var b = new Cup()
a.color = 'red'
~~~

- **_'red'_**: the property is shared, and **_a_** changed it
= Wrong. Assignment through an instance does not touch the prototype: it creates an own **_color_** property on **_a_**.

+ **_'white'_**
= Correct! **_a_** got an own **_color_** property that shadows the inherited one. The prototype did not change, and **_b_** still sees **_'white'_**.

- **_undefined_**
= Wrong. **_b_** has no own **_color_**, so the engine finds it in the prototype: **_'white'_**.

- **_TypeError_**
= Wrong. There is no error: the assignment simply creates an own property on **_a_**.

? What does the engine do at step 4 when it evaluates **_new User('Ann')_**?

- Calls the **_Object_** constructor to get an empty object
= Wrong. No constructor is called: the engine makes the empty object itself.

- Creates an empty object and then assigns its _&#95;&#95;proto&#95;&#95;_
= Wrong. Nothing is assigned: the object has its prototype reference from the moment it is born.

+ Creates an empty object whose _[[Prototype]]_ refers to **_User.prototype_** from birth
= Correct! Just like **_Object.create(User.prototype)_**. Our code will fill the object — at step 5.

- Copies the properties of **_User.prototype_** into the new object
= Wrong. Nothing is copied: the object only gets a reference to **_User.prototype_**.

? Why does **_new parseInt('5')_** end in a **_TypeError_**?

+ **_parseInt_** has no internal **_[[Construct]]_** method
= Correct! **_[[Construct]]_** is what makes a function a constructor. The engine checks for it at step 3 and stops when it is missing.

- **_parseInt_** has no _prototype_ property
= Wrong. _prototype_ does not make a function a constructor: remember **_Delta_** — with **_Delta.prototype = 42_** the call with **_new_** still worked.

- The argument must be a number, not a string
= Wrong. The engine evaluates the arguments at step 2 without any trouble and stops at step 3 — the **_[[Construct]]_** check.

- **_parseInt_** is a host function
= Wrong. **_parseInt_** is a built-in function of the language, described in the ECMAScript specification. It just was never meant to be a constructor.

? What does this expression return?

~~~js
Object.getPrototypeOf(Object) === Function.prototype
~~~

- **_false_**: the prototype of **_Object_** is **_Object.prototype_**
= Wrong. **_Object.prototype_** is the _prototype_ property of the function **_Object_**: objects inherit from it. The function **_Object_** itself inherits from **_Function.prototype_**.

+ **_true_**
= Correct! **_Object_** is a function, so its _[[Prototype]]_ leads to **_Function.prototype_**. That is step 4 on the ‘which is first’ diagram.

- **_false_**: **_Object_** has no prototype, it is the first ancestor
= Wrong. Only **_Object.prototype_** is created without a prototype; the function **_Object_** does have one — **_Function.prototype_**.

- **_TypeError_**
= Wrong. **_Object.getPrototypeOf()_** works with any object, and a function is an object too.

? Why does the last line give **_undefined_**?

~~~js
var proto = Object.create(null)
var dev = Object.create(proto)

dev.__proto__
~~~

- **_dev_** has no prototype
= Wrong. **_dev_** does have a prototype — **_proto_**: **_Object.getPrototypeOf(dev) === proto_**.

+ _&#95;&#95;proto&#95;&#95;_ is a get/set pair from **_Object.prototype_**, which is not in the chain of **_dev_**
= Correct! The chain **_dev_** → **_proto_** → **_null_** bypasses **_Object.prototype_**, and _&#95;&#95;proto&#95;&#95;_ with it. The reliable way is **_Object.getPrototypeOf(dev)_**.

- **_proto_** is empty, so the reference to it was not kept
= Wrong. The emptiness of **_proto_** has nothing to do with it: **_dev_** does hold a reference to it.

- _&#95;&#95;proto&#95;&#95;_ has been removed from modern JavaScript
= Wrong. It is deprecated but works — wherever **_Object.prototype_** is in the chain.

? What becomes the value of the expression **_new Strange()_**?

~~~js
function Strange () {
  this.name = 'lost'
  return { name: 'returned' }
}

new Strange()
~~~

- **_Strange {name: 'lost'}_**
= Wrong. The engine created this object at step 4, and our code wrote **_name_** into it. But the function returned an object of its own, and that became the value of the expression.

- **_undefined_**
= Wrong. An expression with **_new_** does not give **_undefined_**: its value is either the object the function returned or the object from step 4.

- **_TypeError_**
= Wrong. A constructor is allowed to return an object — the engine simply takes it instead of the one it created.

+ **_{name: 'returned'}_**
= Right! Step 6: if the function returned an object, it becomes the value of the expression with **_new_**, and the object from step 4 is lost. A primitive would have been ignored.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The method **_say_** is created anew for every user. Move it to the prototype so that all instances share one and the same method.
function User (name) {
  this.name = name
  this.say = function () {
    return 'Hi, I am ' + this.name
  }
}

var ann = new User('Ann')
var bob = new User('Bob')
???
? 2 | everyone introduces themselves by their own name
ann.say() === 'Hi, I am Ann' && bob.say() === 'Hi, I am Bob'

? 4 | there is one method for all
ann.say === bob.say

? 4 | the method lives in **_User.prototype_**, not in the instance
Object.hasOwn(User.prototype, 'say') && !Object.hasOwn(ann, 'say')
♠♠♠♠

♠♠♠♠ Each basket should keep its own purchases, but an item put into one basket shows up in all of them. Find the cause and fix it.
function Basket () {}

Basket.prototype.items = []

Basket.prototype.add = function (item) {
  this.items.push(item)
}

var mine = new Basket()
var yours = new Basket()

mine.add('apple')
console.log(yours.items)
???
? 3 | the other basket is empty
yours.items.length === 0

? 3 | my basket holds one apple
mine.items.length === 1 && mine.items[0] === 'apple'

? 2 | each basket has its own list
Object.hasOwn(mine, 'items') && Object.hasOwn(yours, 'items')

? 2 | the **_add_** method stayed in the prototype
Object.hasOwn(Basket.prototype, 'add') && !Object.hasOwn(mine, 'add')
♠♠♠♠

♠♠♠♠ **_Point_** often gets called without **_new_** — and the coordinates fly off into the global object. Make **_Point(1, 2)_** and **_new Point(1, 2)_** give the same result.
function Point (x, y) {
  this.x = x
  this.y = y
}

var p = Point(1, 2)
console.log(p)
???
? 3 | **_Point(1, 2)_** returns a point
const a = Point(1, 2)
a instanceof Point && a.x === 1 && a.y === 2

? 3 | **_new Point(3, 4)_** still works
const b = new Point(3, 4)
b instanceof Point && b.x === 3 && b.y === 4

? 2 | the coordinates do not end up in the global object
Point(7, 8)
window.x !== 7 && window.y !== 8
♠♠♠♠

♠♠♠♠ The check log should get an entry about today’s state of every service, but the code crashes with an error. Fix it.
var services = { auth: true, search: false, mail: true }

var journal = [
  { service: 'auth', history: [] },
  { service: 'search', history: [] },
  { service: 'mail', history: [] }
]

var today = new Date().toLocaleDateString()

for (var record in journal) {
  record.history.push({ date: today, online: services[record.service] })
}

console.log(journal)
???
? 3 | every service has one entry
journal.every((r) => r.history.length === 1)

? 3 | the entry keeps the state of its own service
journal.every((r) => r.history[0].online === services[r.service])

? 2 | the entry is marked with today’s date
journal.every((r) => r.history[0].date === today)
♠♠♠♠

___

[![ico-20 link] ^^Global_Objects^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
[![ico-20 link] ^^Object-Oriented JavaScript^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Introduction_to_Object-Oriented_JavaScript)
