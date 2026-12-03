# ![ico-30 study] The JS inheritance model⟪The_JS_inheritance_model⟫

••••
The **_JS_** inheritance model is based on the concept of a **prototype**

A **prototype** is an **_object_**
••••

@@@@
The predecessor to JavaScript in terms of the prototype-based inheritance model is the language [<img src="images/self-logo.png" width="80"/>](http://www.selflanguage.org/)
<img src="images/self-logo.png"/>
@@@@

The wish to make JavaScript’s syntax look like **Java**’s brought the keyword **~new~** into the language, and with it the illusion of classes. There are no classes, though — only functions and objects.
What **~new~** really does we shall work out in this lesson.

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
![ico-25 yes] **In JS, inheritance occurs from an _object_, not a _class_**,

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

When we do this, our object ‘magically’ acquires a property called **_~[[Prototype]]~_**:

~~~console
▼ { name: "master" }
    name: "master"
  ► [[Prototype]]: Object
~~~

This property is a reference to the object **~prototype~**, which actually exists within the built-in native constructor **~Object~**.

In essence, this is a reference to the "chest of inheritance" that all descendants of constructor receive.

___

@@@@

![](illustrations/cat-no.gif)
In my view, this corresponds quite well with reality:<br /><br />![ico-20 question] Is it possible to inherit from abstract “grandfather”?<br /><br />Even a cat would understand that only a **specific** grandfather can leave you an inheritance

@@@@

___

Thus, **~sample~** inherited from **~Object~**.

To see what exactly **~sample~** inherited from **~Object~**, let’s expand its property **_~[[Prototype]]~_** in the console:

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

![ico-20 green-ok] We assert that our instance **~sample~** of the chest **_~[[Prototype]]~_** was inherited from its ‘grandfather’ **~Object~**.

![ico-20 green-ok] We also assert that the “grandfather’s” inheritance is stored in its property **~prototype~**.

Let’s prove this.

••••warn
The property of the instance **sample**, which we see in the console as **_[[Prototype]]_**, is accessible from the code as **_&#95;&#95;proto&#95;&#95;_**.
••••

~~~demo
> sample.__proto__ === Object.prototype
< true
~~~

Please note that we are comparing two objects. Objects are a reference data type, so comparing objects means comparing the references to them. In other words, the inheritance obtained by the instance is a reference to the inheritance chest, which is stored in the **~prototype~** property of ‘grandfather’.

So, we have confirmed that the ‘inheritance’ has been successfully obtained although it is in the form of a reference. ![ico-25 smile]

This reference will be received by all instances of the constructor **~sample~**.

•••• question
Why do we even need the keyword **_new_**?

Good question. We have just got an heir with no **_new_** at all: we wrote a literal, and grandad’s chest is ours already. That would not work in **Java**: there **_new_** is the only way to ‘give birth’ to an object from a class. In _JS_, **_new_** is a jacket at a family party: put on to look like **Java**, and very respectable it looks too. There is no class behind it — only the same objects and references to the chest. What work **_new_** does after all, we shall honestly work out below, in the section ‘What new does’ ![ico-25 smile]
••••

So, let’s summarise:

••••
![ico-20 green-ok] ‘inheritance’ is stored in the **_prototype_** property of the ‘grandfather’;
![ico-20 green-ok] the ‘heir’ receives the _&#95;&#95;proto&#95;&#95;_ property (which appears in the console as _[[Prototype]]_);
![ico-20 green-ok] the property _&#95;&#95;proto&#95;&#95;_ is a reference to the ‘inheritance chest’;
![ico-20 green-ok] The prototype object is a reference data type; therefore, both the **_prototype_** property of the ‘grandfather’ and the _&#95;&#95;proto&#95;&#95;_ property of all its ‘descendants’ are references to the same object (‘the chest of inheritance’).
••••

![](illustrations/prototype.svg)

___

## ![ico-25 icon] constructor⟪constructor⟫

Let’s declare a function called **~User~** and call it using the keyword **~new~**:

◘◘![ico-25 cap] **2**◘◘

~~~js
function User () {}

var user = new User()

user.name = 'Piter'

console.dir(User)

console.log(user)
~~~

Now let’s pay attention to the first thing we see in the object ~_prototype_~ of the **~User~** function and in the _~[[Prototype]]~_ property of the instance **~user~**: it is the property **~constructor~**:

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

That is, the function **~User~** is the **~constructor~**.

We also see that the function has a property **~prototype~**, and in this property there is a reference to the object **~constructor~**, i.e. to the function **~User~** itself.

Similarly, in the _~[[Prototype]]~_ property of the **~user~** instance there is a reference to the object **~constructor~**, i.e. to the function **~User~**.

Let’s check that both references point to the same function:

~~~demo
> User.prototype.constructor === user.__proto__.constructor
< true
~~~

So, the **~user~** instance has a reference to both the **~User~** function and its prototype. The paradox is that now each instance can create new instances using the reference to the constructor function that is stored in its prototype.:

~~~js
const clone = new user.__proto__.constructor()
~~~

Let’s ensure that the _~[[Prototype]]~_ property of the **~clone~** instance is a reference to the **~prototype~** object of the **~User~** function:

~~~demo
> user.__proto__ === User.prototype
< true
> clone.__proto__ === User.prototype
< true
~~~

^^Thus, our ‘grandfather’ is a **_function_**, i.e. an acting agent, not some kind of scheme. In addition, in the ‘inheritance chest’ (the **~prototype~** object) there is a reference to the ‘grandfather’ from whom the inheritance was obtained.^^

••••
Such references are called **cyclical**, since the **_prototype_** object refers to the _constructor_ object, which in turn refers back to the **_prototype_** object.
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
^^Both instances received the property **_~&#95;&#95;proto&#95;&#95;~_** (~_[[Prototype]]_~), which is a reference to the **_~prototype~_** property of the constructor, i.e., a certain function declared using the functional expression **_~(function Sigma () {})~_**.^^
^^![ico-25 warn] As a result of evaluating the two functional expressions used when creating the instances **~sigma~** and **~sample~**, two references to different functions were created, and these references were stored in the **_~&#95;&#95;proto&#95;&#95;.constructor~_** property of each instance.^^

^^^
___

## ![ico-25 icon] Delegation instead of inheritance⟪Delegation_instead_of_inheritance⟫

In the class-based inheritance model, objects are assembled according to class blueprints. All their properties and methods are hardcoded in the class and copied into the new object during creation.
In JavaScript, things are different: here we deal only with objects, not blueprints. Even a constructor function is an object. It has a special property called **~_prototype_~**.

••••
When a new instance is created (via **_new_**), the engine creates an empty object and gives it a reference to the _prototype_ of the constructor function. It is thanks to this reference that the newly created empty object becomes an **instance** of the constructor function. This reference is what we see in the console as _[[Prototype]]_.
••••

What happens when we access a property that doesn't exist in the instance itself? The instance doesn't go to the constructor — it directly accesses the prototype via its hidden reference: 'I don't have this, check your own.'
If the prototype finds the property — it returns its value; if not — it continues along the prototype chain until it hits null, and then returns undefined.

••••
Therefore, **delegation** is a much more accurate name for this model than _inheritance_: objects don't copy anything from each other, but simply delegate the search for missing properties to their prototype.
••••

___

### ![ico-20 icon] Object.setPrototypeOf⟪Object.setPrototypeOf⟫

With the help of the **~_Object.setPrototypeOf()_~** method, you can establish such a connection between objects without using the **~new~** keyword.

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

^^The console output of the name of the original function _~Developer {name: 'Piter'}~_ is confusing: where does the engine get this name from if we completely replaced the reference to the prototype, and the code further clearly shows that _~dev.&#95;&#95;proto&#95;&#95;~_ is _~undefined~_.^^
^^The object **~dev~** no longer stores or 'remembers' the name ~_Developer_~ in JavaScript — this is information exclusively from the engine's debug metadata (e.g., V8), which is displayed by the browser console or Node.js.^^
^^This happens due to the internal C++ structures of V8's memory, which are not accessible from JavaScript code.^^
^^So you shouldn't expect the object **_~dev~_** to still remember the name of the function that created it. On the contrary, the object doesn't remember this function:^^

~~~demo
> dev.__proto__.constructor
! Uncaught TypeError: Cannot read properties of undefined (reading 'constructor')
~~~

There are also other ways to create objects without a constructor and inheritance through its ~_prototype_~ property. These include factory methods, which we will discuss later, and other approaches.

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

^^With **OLOO**, we eliminate the confusion with **~new~**, the lost context ~_this_~ when forgetting **~new~**, and the properties ~_.prototype_~ and ~_.constructor_~. The chain of connections is maximally transparent:^^

•••• none
_dev_ → **_Developer_** → **_Employee_** → **_Object.prototype_**
••••

___

### ![ico-20 icon] Object.getPrototypeOf()⟪Object.getPrototypeOf⟫

•••• warn
The property _&#95;&#95;proto&#95;&#95;_ is considered deprecated in modern JavaScript: it depends on the presence of **Object.prototype** in the chain and can be easily broken or overwritten (for example, when parsing JSON with the key '_&#95;&#95;proto&#95;&#95;_'). Instead, static methods **_Object.getPrototypeOf()_** and **_Object.setPrototypeOf()_** are always used, which directly access the internal slot _[[Prototype]]_ bypassing the inheritance chain.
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

^^because in reality, the object **~user~**, just like the object **~proto~**, doesn't remember anything about **~_Object_~**:^^

^^As you can see, the property **~_&#95;&#95;proto&#95;&#95;_~** is not in either the object **~user~** or the object **~proto~**. However, inheritance occurs, and all properties and methods that are in the object **~proto~** will be available to the object **~user~**.^^

___

Добавим объекту **~user~** из предыдущего примера свойство **~_name_~**:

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

Свойство **~_name_~** объекта **~user~** является _собственным_ свойством, а свойство **~_role_~** - _унаследованным_, поскольку это свойство принадлежит объекту **~[[Prototype]]~**, однако мы получаем доступ к этому свойству так же, как и к свойству **~_name_~**.

•••• warn
Since the prototype is an object, instances ‘inherit’ a set of properties and methods from it. What this means is that all properties and methods present in the prototype object will be accessible to every instance, and the instance will be able to access them in the same way as its own properties; however, these properties and methods are not the instance’s own properties. These are _inherited_ properties and methods.
The difference between own and inherited properties of instances is very significant: while own properties have unique values for each instance, such as color or sizes, inherited properties are shared by all instances. If one instance changes the value of an inherited property, the new value will appear in all other instances!
This is a very dangerous consequence of the fact that inherited properties are passed to instances **_by reference_**, even if they are not data of a reference type.
••••



___

### ![ico-25 warn] Anti-pattern⟪Anti-pattern⟫

Anti-pattern of inheritance without **~new~**

◘◘![ico-25 cap] **7**◘◘

~~~js
function Sigma () {}

Sigma.prototype.say = function () {
  console.log('I\'m the instance of Sigma: ', this instanceof Sigma)
}
var obj = {}
obj.__proto__ = Sigma.prototype
~~~

At the language and syntax level, this code will run without errors and output ~true~, but in modern development it is considered an unacceptable anti-pattern for four reasons: engine performance, skipping constructor initialization, deprecated API, and insecurity.

•••• error
![ico-20 error] Critical hit to performance: Changing the prototype of an already created object is one of the most expensive operations in modern JS engines;
![ico-20 error] The prototype (methods) binding was performed, but the state initialization step (own properties of the instance) was skipped;
![ico-20 error] Use of the deprecated **__proto__** API, which is considered unsafe in modern engines and may be removed in the future;
![ico-20 error] Direct writing to **__proto__** is a classic vector for Prototype Pollution attacks if the key or value comes from untrusted data. Modern linters (e.g., ESLint with the no-proto rule) strictly prohibit such syntax.
••••

___

## ![ico-25 icon] this⟪this⟫

![](illustrations/call-context.svg)

Once again about the call context of a function: when a function is called, it receives a reference to the call context through the Lexical Environment. Inside the function body, we access this reference through the keyword ~_this_~.

As mentioned above, when a function is called as a constructor, the call context will be the created **instance**.

The instance is created by the engine when we call the function using the **~new~** keyword. It creates it before the function body is executed and passes a reference to it as the call context of the constructor function.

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
< 'Piter'
> post2.getAuthor()
< 'Helen'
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
If we had used **~_this_~** directly, we would have set the value of the **^^_own_^^**, not the **^^_inherited_^^** property of the instance. Then each instance would have its own **~_publisher_~** property, rather than a shared inherited one.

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

Notice that the property **_~^^[[Prototype]]^^~_** appears twice. In the first **_~^^[[Prototype]]^^~_**, we see ~constructor: ƒ Post(author)~, and in the second — ~constructor: ƒ Object()~.

This is the **_^^prototype chain^^_** of the instance **_~post2~_**.

^^Although, to be honest, this chain resembles a matryoshka doll, since each object in it is a container for the next object.^^

Each property and method in this chain is accessible to any instance via a reference to the prototype. No matter how long the chain is, the instance will always have access to all properties and methods present in this chain.
Let's check that the instance **_~post2~_** has access to inherited methods from the second **_~^^[[Prototype]]^^~_**, i.e., methods inherited from the **_~Object~_** constructor:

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

Each time we access a property or method of an instance, the engine first looks for it in the instance itself, and then traverses down the prototype chain. If the property or method is not found in the chain, **~undefined~** is returned.

Note that if the instance's own property **_~author~_** of **~post2~** is **^^enumerable^^**, then the **_~constructor~_** property in both the first and second **_~^^[[Prototype]]^^~_** is already **^^non-enumerable^^**.

![ico-20 warn] All properties and methods that we create ourselves without calling **~_^^Object.defineProperty()^^_~** or **~_^^Object.defineProperties()^^_~** will be **^^enumerable^^**. And all properties and methods that are created by the engine (for example, **_~constructor~_**), will be **^^non-enumerable^^**.

![ico-20 warn] By default, all built-in properties and methods of the standard (both native and host objects) are **^^non-enumerable^^** — regardless of whether they are in the prototype (~Array.prototype.push~), on the constructor itself (~Object.keys~), or on the instance (~arr.length~).





^^![ico-25 pin] Из метода объекта до его прототипа можно дотянуться и напрямую —
ключевым словом **~super~**, без всяких классов:^^

[%%%super в литералах объектов%%%](page/super-in-object-literals)

___

## ![ico-25 icon] What new does⟪What_new_does⟫

So far, we have obtained an inheritor in three ways: we called a function with the keyword **~new~**, used the method **_~Object.setPrototypeOf()~_** to set the prototype, or used the method **_~Object.create()~_**. The result is similar, but **~new~** does more. Let’s break down what exactly.

You have already seen **~_^^[[Prototype]]^^_~** in the console, in double square brackets. That is how the language specification marks **^^internal^^** properties and methods. It is the **^^JavaScript engine^^** itself that works with them: an object has them ‘under the bonnet’, but our code cannot reach them by name.

•••• none
A function declared with **_function_** has two such internal methods:

![ico-20 pin] **_[[Call]]_** — the engine carries it out on an ordinary call: _User('Ann')_
![ico-20 pin] **_[[Construct]]_** — the engine carries it out on a call with **new**: _new User('Ann')_
••••

It is **~_^^[[Construct]]^^_~** that makes a function a constructor: if the function has it, the engine lets it be called with **~new~**.

**~new User('Ann')~** is an **expression**. To get its value, the engine goes through a sequence of actions: most of them it performs itself, one it hands to our function:

![](illustrations/block-scheme-new-eng.svg)

•••• none
1. the engine evaluates _User_: it looks up the name and finds its value — a function object. No such name — a **ReferenceError**;
2. the engine evaluates the arguments, left to right: **_'Ann'_**;
3. the engine checks whether _User_ has the internal method **_[[Construct]]_**. If not, evaluation ends in a **TypeError: User is not a constructor**;
4. the engine carries out **_[[Construct]]_**: it takes **_User.prototype_** and makes a new, empty object whose internal slot **_[[Prototype]]_** holds a reference to **_User.prototype_** from birth — as with **_Object.create(User.prototype)_**. No constructor is called for this — not _Object_, not any other: the engine makes the object itself;
5. the engine calls _User_ with the arguments, with **_this_** inside it pointing at the new object. This is where _our code_ works: the function fills the ready-made object with properties;
6. the engine decides what the value of the expression is: if the function returned an object, that object; otherwise the object made in step 4.
••••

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

var byHand = Object.create(User.prototype)   // 4

byHand.init = User                           // 5
byHand.init('Ann')                           // 5
delete byHand.init
~~~

And now the same thing in one line, with **~new~**:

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

The result is the same. The only difference: the engine hands the object to the function as **~this~** directly, without a temporary **~init~** property. In substance, though, this is exactly what happens.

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

var fake = Object.create(Date.prototype)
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

___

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

___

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

___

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

___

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

___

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

___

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

___

※※※exercises https://docs.google.com/forms/d/e/1FAIpQLSf-i0cr7AEXzSJrggqS1AgZz-OBW5ES-l_ntO1R4Q7XZqZaEw/viewform※※※

___

[![ico-20 link] ^^Global_Objects^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
[![ico-20 link] ^^Object-Oriented JavaScript^^](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Introduction_to_Object-Oriented_JavaScript)
