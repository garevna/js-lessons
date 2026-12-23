# ![ico-30 study] Proxy⟪Proxy⟫

Let’s put a symbol ~permissions~ into the global symbol registry, describing the current user’s permissions:
~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: false,
  config: false
}))
~~~
With this symbol we shall control access to the properties of the proxied object

To proxy access to some object ~target~ we need an object ~handler~ with a set of access methods:
~~~js
const handler = {
  get(target, key) {
    if (JSON.parse(Symbol.keyFor(permissions)).read) {
      return target[key]
    }
    return null
  },
  set(target, key, value) {
    if (JSON.parse(Symbol.keyFor(permissions)).write) {
      target[key] = value
      return true
    }
    return false
  },
  deleteProperty(target, key) {
    if (JSON.parse(Symbol.keyFor(permissions)).config) {
      delete target[key]
      return true
    }
    return false
  }
}
~~~

And now let’s create the proxied object:
~~~js
const user = new Proxy({
  name: 'Piter',
  age: 30,
  hobby: 'football',
}, handler)
~~~

Now the contents of the user object can be ‘read’, but nothing in it can be changed

However, by changing the symbol ~permissions~ we can grant the right to change the object’s contents

For example, we can allow its properties to be overwritten:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: false
}))
~~~

or full access to the object:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: true
}))
~~~

Note:
to proxy the object completely, it is worth adding to ~handler~:

• setPrototypeOf
• defineProperty
• construct

__________________________________

## ![ico-25 icon] Intercepting new: the construct trap⟪Intercepting_new:_the_construct_trap⟫

The **~construct~** trap fires when the proxy is called with **~_new_~**. It intercepts the internal ~_[[Construct]]_~ method — work the engine would otherwise do (the lesson ‘The JS inheritance model’). Now our code decides. The trap’s parameters:

![ico-20 green-ok] **~target~** — the function wrapped in the proxy;
![ico-20 green-ok] **~args~** — an array of the arguments **~_new_~** was called with;
![ico-20 green-ok] **~newTarget~** — whatever stood after **~_new_~**: usually the proxy itself.

Here is a proxy that reports every new instance and passes the work on:

◘◘![ico-25 cap] **1**◘◘

~~~js
function User (name) {
  this.name = name
}

const LoggedUser = new Proxy(User, {
  construct (target, args, newTarget) {
    console.log(`new ${target.name}(${args.join(', ')})`)
    return Reflect.construct(target, args, newTarget)
  }
})

const ann = new LoggedUser('Ann')
~~~

~~~console
new User(Ann)
~~~

~~~demo
> ann
< ► User {name: 'Ann'}
> ann instanceof User
< true
~~~

![ico-20 warn] the trap must return an object: a primitive gets a **^^_TypeError_^^** from the proxy — ^^'construct' on proxy: trap returned non-object^^;
![ico-20 warn] a proxy gets ~_[[Construct]]_~ only from its target. Wrapped round an arrow function — or round a plain object, like our **~user~** from the start of the lesson — it cannot be called with **~_new_~**: there is a **^^_TypeError_^^**, and the trap never even fires.

___

### ![ico-20 icon] Reflect.construct⟪Reflect.construct⟫

Inside the trap the instance was made by **~Reflect.construct~**. The **~Reflect~** object gathers methods named like the proxy traps — **~get~**, **~set~**, **~deleteProperty~**, **~construct~** and the rest — and each hands the engine the work it would have done without the interception. That is why it is handy to call it inside a trap instead of redoing the engine’s work by hand.

**~Reflect.construct(target, args, newTarget)~** is **~new target(...args)~**, except that the arguments come as an array, and the optional third parameter says whose **~_prototype_~** the new object gets:

◘◘![ico-25 cap] **2**◘◘

~~~js
function User (name) {
  this.name = name
}

function Admin () {}

Admin.prototype.rights = function () {
  return 'all'
}

const root = Reflect.construct(User, ['root'], Admin)
~~~

~~~demo
> root
< ► Admin {name: 'root'}
> root instanceof Admin
< true
> root instanceof User
< false
> root.rights()
< 'all'
~~~

This shows clearly that the engine, carrying out ~_[[Construct]]_~, does two separate things: it takes the prototype from **~newTarget~** and leaves filling the object to the **~target~** function. Usually they are one and the same function — which is why we never noticed the difference. The engine works the same way with **~super()~** in a subclass: the parent fills the object, and its prototype is the subclass’s.

A function without ~_[[Construct]]_~ is refused by **~Reflect.construct~**: ^^**_TypeError_**: … is not a constructor^^.

___

And here is the kind of thing **~construct~** is written for in practice — a singleton: a class that can have only one instance. However many times **~_new_~** is called, the same object comes back:

◘◘![ico-25 cap] **3**◘◘

~~~js
const Config = new Proxy(class Config {}, {
  construct (target, args, newTarget) {
    if (!this.instance) this.instance = Reflect.construct(target, args, newTarget)
    return this.instance
  }
})
~~~

~~~demo
> new Config() === new Config()
< true
~~~

~_this_~ inside a trap is the handler object itself, so the instance that has been made is kept right in it.

__________________________________

[%%%MDN%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)