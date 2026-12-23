# ![ico-30 study] Proxy⟪Proxy⟫

Покладемо в глобальний реєстр символів символ ~permissions~, у якому будуть описані права поточного користувача:
~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: false,
  config: false
}))
~~~
За допомогою цього символу ми контролюватимемо доступ до властивостей об’єкта, що проксіюється

Щоб проксіювати доступ до певного об’єкта ~target~, нам потрібен об’єкт ~handler~ з набором методів доступу:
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

А тепер створимо об’єкт, що проксіюється:
~~~js
const user = new Proxy({
  name: 'Piter',
  age: 30,
  hobby: 'football',
}, handler)
~~~

Тепер можна «читати» вміст об’єкта user, але змінити щось у цьому об’єкті не можна

Однак, якщо змінити символ ~permissions~, можна надати права на зміну вмісту об’єкта

Наприклад, можна надати доступ на перезапис властивостей:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: false
}))
~~~

або повний доступ до об’єкта:

~~~js
const permissions = Symbol.for(JSON.stringify({
  read: true,
  write: true,
  config: true
}))
~~~

Примітка:
для повного проксіювання об’єкта варто додати до ~handler~:

• setPrototypeOf
• defineProperty
• construct

__________________________________

## ![ico-25 icon] Перехоплення new: пастка construct⟪Intercepting_new:_the_construct_trap⟫

Пастка **~construct~** спрацьовує, коли проксі викликають із **~_new_~**. Вона перехоплює внутрішній метод ~_[[Construct]]_~ — роботу, яку інакше виконав би рушій (урок «Модель успадкування в JS»). Тепер вирішує наш код. Параметри пастки:

![ico-20 green-ok] **~target~** — функція, яку обгорнули в проксі;
![ico-20 green-ok] **~args~** — масив аргументів, із якими викликали **~_new_~**;
![ico-20 green-ok] **~newTarget~** — те, що стояло після **~_new_~**: зазвичай сам проксі.

Ось проксі, який повідомляє про кожен новий екземпляр і передає роботу далі:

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

![ico-20 warn] пастка мусить повернути об’єкт: на примітив проксі відповість **^^_TypeError_^^** — ^^'construct' on proxy: trap returned non-object^^;
![ico-20 warn] ~_[[Construct]]_~ проксі отримує лише від своєї цілі. Обгорнутий навколо стрілкової функції — або навколо звичайного об’єкта, як наш **~user~** з початку уроку, — він із **~_new_~** не викликається: буде **^^_TypeError_^^**, а пастка навіть не спрацює.

___

### ![ico-20 icon] Reflect.construct⟪Reflect.construct⟫

Екземпляр усередині пастки створив **~Reflect.construct~**. Об’єкт **~Reflect~** збирає методи з тими самими іменами, що й пастки проксі, — **~get~**, **~set~**, **~deleteProperty~**, **~construct~** та інші, — і кожен доручає рушію ту роботу, яку той виконав би без перехоплення. Тому всередині пастки зручно викликати його, а не повторювати роботу рушія вручну.

**~Reflect.construct(target, args, newTarget)~** — це **~new target(...args)~**, тільки аргументи передаються масивом, а необов’язковий третій параметр каже, чий **~_prototype_~** отримає новий об’єкт:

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

Тут добре видно, що рушій, виконуючи ~_[[Construct]]_~, робить дві різні речі: прототип бере в **~newTarget~**, а заповнювати об’єкт доручає функції **~target~**. Зазвичай це та сама функція — тому різниці ми й не помічали. Так само рушій працює й із **~super()~** у класі-нащадку: об’єкт заповнює батько, а прототип у нього — нащадка.

Функцію без **[[Construct]]** **~Reflect.construct~** не прийме: ^^**_TypeError_**: … is not a constructor^^.

___

А ось приклад, заради якого **~construct~** пишуть на практиці, — одинак (_singleton_): клас, у якого може бути лише один екземпляр. Скільки не викликай **~_new_~**, повернеться той самий об’єкт:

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

~_this_~ усередині пастки — сам об’єкт-обробник, тому створений екземпляр ми зберігаємо просто в ньому.

__________________________________

[%%%MDN%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)