# ![ico-30 study] Proxy⟪Proxy⟫

Поместим в глобальный реестр символов символ ~permissions~, в котором будут описаны права текущего пользователя:
~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: false,
  config: false
}))
~~~
С помощью этого символа мы будем контролировать доступ к свойствам проксируемого объекта

Для проксирования доступа к некоему объекту ~target~ нам нужен объект ~handler~ с набором методов доступа:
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

А теперь создадим проксируемый объект:
~~~js
const user = new Proxy({
  name: 'Piter',
  age: 30,
  hobby: 'football',
}, handler)
~~~

Теперь можно "читать" содержимое объекта user, но изменить что-то в этом объекте нельзя

Однако если изменить символ ~permissions~, то можно предоставить права на изменение содержимого объекта

Например, можно предоставить доступ на перезапись свойств:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: false
}))
~~~

или полный доступ к объекту:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: true
}))
~~~

Примечание:
для обеспечения полного проксирования объекта стоит включить в ~handler~:

• setPrototypeOf
• defineProperty
• construct

__________________________________

## ![ico-25 icon] Перехват new: ловушка construct⟪Intercepting_new:_the_construct_trap⟫

Ловушка **~construct~** срабатывает, когда прокси вызывают с **~_new_~**. Она перехватывает внутренний метод ~_[[Construct]]_~ — работу, которую иначе выполнил бы движок (урок «Модель наследования JS»). Теперь решает наш код. Параметры ловушки:

![ico-20 green-ok] **~target~** — функция, которую обернули в прокси;
![ico-20 green-ok] **~args~** — массив аргументов, с которыми вызвали **~_new_~**;
![ico-20 green-ok] **~newTarget~** — то, что стояло после **~_new_~**: обычно сам прокси.

Вот прокси, который сообщает о каждом новом экземпляре и передаёт работу дальше:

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

![ico-20 warn] ловушка обязана вернуть объект: на примитив прокси ответит **^^_TypeError_^^** — ^^'construct' on proxy: trap returned non-object^^;
![ico-20 warn] ~_[[Construct]]_~ прокси получает только от своей цели. Обёрнутый вокруг стрелочной функции — или вокруг обычного объекта, как наш **~user~** из начала урока, — он с **~_new_~** не вызывается: будет **^^_TypeError_^^**, а ловушка даже не сработает.

___

### ![ico-20 icon] Reflect.construct⟪Reflect.construct⟫

Экземпляр внутри ловушки создал **~Reflect.construct~**. Объект **~Reflect~** собирает методы с теми же именами, что и ловушки прокси — **~get~**, **~set~**, **~deleteProperty~**, **~construct~** и другие, — и каждый поручает движку ту работу, которую тот выполнил бы без перехвата. Поэтому внутри ловушки удобно вызывать его, а не повторять работу движка руками.

**~Reflect.construct(target, args, newTarget)~** — это **~new target(...args)~**, только аргументы передаются массивом, а необязательный третий параметр говорит, чей **~_prototype_~** получит новый объект:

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

Здесь хорошо видно, что движок, выполняя ~_[[Construct]]_~, делает две разные вещи: прототип берёт у **~newTarget~**, а заполнять объект поручает функции **~target~**. Обычно это одна и та же функция — поэтому разницы мы и не замечали. Так же движок работает и с **~super()~** в классе-наследнике: объект заполняет родитель, а прототип у него — наследника.

Функцию без **[[Construct]]** **~Reflect.construct~** не примет: ^^**_TypeError_**: … is not a constructor^^.

___

А вот пример, ради которого **~construct~** пишут на практике, — одиночка (_singleton_): класс, у которого может быть только один экземпляр. Сколько ни вызывай **~_new_~**, вернётся один и тот же объект:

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

~_this_~ внутри ловушки — сам объект-обработчик, поэтому созданный экземпляр мы храним прямо в нём.

__________________________________

[%%%MDN%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)