# ![ico-30 study] Proxy

{{p1}}
~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: false,
  config: false
}))
~~~
{{p2}}

{{p3}}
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

{{p4}}
~~~js
const user = new Proxy({
  name: 'Piter',
  age: 30,
  hobby: 'football',
}, handler)
~~~

{{p5}}

{{p6}}

{{p7}}

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: false
}))
~~~

{{p8}}

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: true
}))
~~~

{{common.note}}
{{p9}}

• setPrototypeOf
• defineProperty
• construct

__________________________________

## ![ico-25 icon] {{constructHead}}

{{constructWhat}}

{{constructTarget}}
{{constructArgs}}
{{constructNewTarget}}

{{constructLogLead}}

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

{{constructRules}}
{{constructOnlyFunctions}}

___

### ![ico-20 icon] Reflect.construct

{{reflectWhat}}

{{reflectConstruct}}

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

{{reflectTwoThings}}

{{reflectNoConstruct}}

___

{{singletonLead}}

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

{{singletonNote}}

__________________________________

[%%%MDN%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)