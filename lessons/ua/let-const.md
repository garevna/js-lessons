# ![ico-30 study] let | const⟪let___const⟫

**ES6 (2015)**

________________________

## ![ico-25 icon] let⟪let⟫

### ![ico-25 icon] Функціональна та блокова області видимості⟪Functional_and_block_scope⟫

Обмежити область видимості змінних, оголошених за допомогою директиви **~_var_~**, можна лише «загортанням» їх у функцію

![ico-25 pin] Блокова область видимості — це обмеження області видимості в межах фігурних дужок

◘◘![ico-25 cap] **1**◘◘

~~~js
var x = 5

{
  let x = 15
  console.log(x) // 15
}

console.log(x)  // 5
~~~

Завдяки цьому збирач сміття звільняє пам’ять від непотрібних змінних при виході з блокової області видимості

![ico-25 pin] Наслідком блокової області видимості змінних, оголошених за допомогою директиви **~_let_~**, є фіксація значення змінної циклу на кожній ітерації блоку **~_for_~**:

◘◘![ico-25 cap] **2**◘◘

~~~js
for (let i of [1, 2, 3, 4, 5]) {
  setTimeout(function () {
    console.log(i), 1000 * i
  })
}
~~~

___

![ico-20 warn] Зверніть увагу, що відсутність явних фігурних дужок не змінює принцип поведінки змінних, оголошених за допомогою директиви **~_let_~**

◘◘![ico-25 cap] **~_var_~**◘◘

~~~js
const funcs = []

for (var item of ['alpha', 'sigma', 'omega']) {
  funcs.push(function () {
    console.log(item)
  })
}
funcs[0]()  // omega
funcs[1]()  // omega
funcs[2]()  // omega
~~~

~~~console
omega
omega
omega
~~~

◘◘![ico-25 cap] **~_let_~**◘◘

~~~js
const funcs = []

for (const item of ['alpha', 'sigma', 'omega']) {
  funcs.push(function () {
    console.log(item)
  })
}

funcs[0]()  // alpha
funcs[1]()  // sigma
funcs[2]()  // omega
~~~

~~~console
alpha
sigma
omega
~~~

___

### ![ico-25 icon] Hoisting і «тимчасова мертва зона»⟪Hoisting_and_the_‘temporary_dead_zone’⟫

**Hoisting** полягає в тому, що змінні «піднімаються» від місця їх оголошення в коді до початку їхньої області видимості

**Hoisting** має таке саме значення для змінних, оголошених за допомогою директиви **~_let_~**, як і для оголошених за допомогою **~_var_~**

![ico-20 warn] Однак змінні, оголошені за допомогою **~_let_~**, будуть недоступні доти, доки виконання коду не дійде до місця фактичного оголошення змінної

Так виникає **_тимчасова мертва зона_**

Тому в результаті виконання коду:

◘◘![ico-25 cap] **3**◘◘

~~~js
{
  console.log(x)
  // [тимчасова мертва зона]
  let x = 10
}
~~~

буде згенеровано виняток

~~~console
! ReferenceError: Cannot access 'x' before initialization
~~~

___

![ico-25 pin] Неможливо повторно оголосити змінну з таким самим ідентифікатором у тій самій області видимості:

◘◘![ico-25 cap] **4**◘◘

~~~js
function sample () {
  let figure = {
    name: 'Radius',
    size: 50
  }

  console.log(figure)

  let figure = 10
  console.log(figure)
}
sample ()
~~~

буде згенеровано виняток

~~~console
! Uncaught SyntaxError: Identifier 'figure' has already been declared.
~~~

у циклі спрацює, оскільки явно присутній блок {...}

~~~js
const sample = { a: 'img', b: 'div', c: 'p' }

for (const prop in sample) {
  const elem = document.body
    .appendChild(document.createElement(sample[prop]))
  console.log(elem)
}
~~~

![ico-25 pin] **~_let_~** не створює властивостей у глобальному об’єкті

◘◘![ico-25 cap] **5**◘◘

~~~js
var x = 25
let z = 15
window.x    //  25
window.z    //  undefined
~~~

___

## ![ico-25 icon] const⟪const⟫

![ico-20 pin] Блокова область видимості (як у **~_let_~**)
![ico-20 pin] Неможливе дублювання оголошення (як у **~_let_~**)
![ico-20 pin] Загалом, усе, як у **~_let_~**, тільки:
![ico-20 warn] Змінити значення не можна

◘◘![ico-25 cap] **6**◘◘

~~~js
const XXX = 11
XXX = 55
~~~

буде згенеровано виняток

~~~console
! Uncaught TypeError: Assignment to constant variable.
~~~

![ico-20 warn] Обов’язково під час оголошення ініціалізувати значення

◘◘![ico-25 cap] **7**◘◘

~~~js
const XXX
~~~

буде згенеровано виняток

~~~console
! Uncaught SyntaxError: Missing initializer in const declaration.
~~~

Якщо константа є об’єктом, то значення її властивостей можна змінити:

◘◘![ico-25 cap] **8**◘◘

~~~js
const user = {
  login: 'admin',
  role: 'admin',
  status: 'active',
  rights: ['read', 'write', 'delete']
}

user.login = 'student'
user.role = 'user'
user.rights = ['read']
~~~

Аналогічно з масивами:

◘◘![ico-25 cap] **9**◘◘

~~~js
const rights = ['read', 'write', 'delete']
rights[1] = null
rights[2] = null
~~~

___

### ![ico-25 hw] Тести⟪Tests⟫

~~~js
let getPrivate, setPrivate
{
  let privateVar
  setPrivate = function (newValue) {
    privateVar = newValue
  }
  getPrivate = function () {
    return privateVar
  }
}

setPrivate('exist')
~~~

~~~tests
→→→ getPrivate() | 'exist', ReferenceError, undefined | exist →→→
→→→ console.log(privateVar)  | 'exist', ReferenceError, undefined | ReferenceError →→→
~~~

___

~~~js
let Sample

{
  let privateScope = {}
  Sample = function () {
    privateScope.name = 'Приховані властивості'
  }
  Sample.prototype.addHiddenProperty = function (newPropName, newPropValue) {
    privateScope[newPropName] = newPropValue
  }
  Sample.prototype.getHiddenProperties = function () {
    return privateScope
  }             
  Sample.prototype.getHiddenProperty = function (prop) {
    return privateScope[prop]
  }
}

var sample = new Sample()
~~~

~~~tests
→→→ sample.getHiddenProperties()     | Масив, Об’єкт, Рядок, Приховані властивості, ReferenceError, undefined | Об’єкт →→→
→→→ sample.getHiddenProperty()       | Масив, Об’єкт, Рядок, Приховані властивості, ReferenceError, undefined | undefined →→→
→→→ sample.getHiddenProperty('name') | Масив, Об’єкт, Рядок, "'Приховані властивості'", ReferenceError, undefined | 'Приховані властивості' →→→
~~~

___

~~~js
switch (figure) {
  case 'circle':
    let elem = createElement('div')
    break
  case 'picture':
    let elem = createElement('img')
    break
  default:
    let elem = undefined
    break
}
~~~

→→→ Що відбудеться в результаті виконання коду? | значення elem буде посиланням на елемент DOM, значення elem буде undefined, ReferenceError, SyntaxError | SyntaxError →→→

___

~~~js
function test (varName) {
  {
    var x = 55
    let y = 17
  }
  if (varName === 'x') {
    console.log(x)
  } else if (varName === 'y') {
    console.log(y)
  } else {
    console.error('Invalid variable name.')
  }
}
~~~

~~~tests
→→→ test('x') | 55, 17, ReferenceError, SyntaxError, '"Invalid variable name."' | 55 →→→
→→→ test('y') | 55, 17, ReferenceError, SyntaxError, '"Invalid variable name."' | ReferenceError →→→
~~~

___

~~~js
function test (varName) {
  console.log(varName === 'x' ? x : varName === 'y' ? y : 'Invalid variable name.')
  var x = 55
  let y = 17
}
~~~

~~~tests
→→→ test('x') | 55, 17, ReferenceError, SyntaxError, undefined | undefined →→→
→→→ test('y') | 55, 17, ReferenceError, SyntaxError, undefined | ReferenceError →→→
~~~

___

~~~js
let s = 0
for (let x of [1, 2, 3]) {
  s += x++
}
~~~

→→→ console.log(x) | 3, 4, ReferenceError, SyntaxError, undefined | ReferenceError →→→

___

## ![ico-25 hw] Тести⟪Tests_2⟫

♣♣♣♣
? Цикл по трьох рядках складає в масив три функції, кожна друкує **item**. З **var** усі три друкують **omega**, з **let** — **alpha**, **sigma**, **omega**. Чому?

- **let** копіює значення в кожну функцію, а **var** передає його за посиланням.
= Неправильно. Ні та, ні інша директива нічого не копіює у функцію: функція запам’ятовує не значення, а змінну. Річ у тім, скільки цих змінних.

+ З **let** на кожній ітерації створюється власна змінна, а з **var** вона одна на весь цикл.
= Правильно! Це і є наслідок блокової області видимості: блок циклу — власна область на кожному проході, і кожна функція замикає свою змінну. З **var** змінна одна, усі три функції замкнули її, а на момент виклику в ній лежить останнє значення.

- **setTimeout** і **push** по-різному працюють із **var** і **let**.
= Неправильно. Ні **push**, ні **setTimeout** про директиви оголошення нічого не знають — різниця виникає раніше, під час створення змінної.

- З **var** функції викликаються до завершення циклу, а з **let** — після.
= Неправильно. Викликаються вони в обох випадках однаково — після циклу. Відрізняється те, яку змінну кожна з них пам’ятає.

? Що з цього дозволено з **const user = { login: 'admin' }**?

- Дозволено все: **const** — це лише підказка читачеві коду.
= Неправильно. Це не підказка, а заборона: присвоєння константі кидає **TypeError** і у звичайному коді, і в строгому режимі.

- Нічого: об’єкт, оголошений через **const**, незмінний цілком.
= Неправильно. **const** забороняє змінювати змінну, а не об’єкт, на який вона вказує. Заморозити сам об’єкт — це **Object.freeze()**, інша робота.

+ **user.login = 'student'** — можна, **user = {}** — ні.
= Правильно! Константа — це посилання, яке не можна перепризначити. Те, що лежить за цим посиланням, змінюється вільно: властивості об’єкта, елементи масиву. Спроба присвоїти нове значення самій константі дає **TypeError: Assignment to constant variable**.

- **user = {}** — можна, **user.login = 'student'** — ні.
= Неправильно, усе навпаки: заборонене саме присвоєння самій константі, а властивості змінюються вільно.

? Чим **let** відрізняється від **var** під час hoisting?

- Різниці немає: обидві до оголошення дорівнюють **undefined**.
= Неправильно. **undefined** до оголошення — це поведінка **var**. Звернення до **let** до її рядка — виняток, а не значення.

- **let** піднімається лише всередині функцій, а в блоках — ні.
= Неправильно. Піднімається вона до верху своєї області видимості, а для **let** область — це саме блок.

- Змінні **let** не піднімаються взагалі, тому до оголошення їх не існує.
= Неправильно — і різниця тонка, але помітна. Якби змінної не існувало, звернення до неї дало б **ReferenceError: x is not defined**. А воно дає **Cannot access 'x' before initialization** — отже, рушій про змінну знає.

+ Піднімаються обидві, але **let** недоступна до рядка оголошення — це тимчасова мертва зона.
= Правильно! Змінна піднята, але не ініціалізована, і до свого рядка чіпати її не можна: **ReferenceError: Cannot access 'x' before initialization**. У **var** на тому ж місці було б **undefined** — тихо і тому небезпечніше.

? На верхньому рівні скрипта: **var x = 25; let z = 15**. Чому дорівнюють **window.x** і **window.z**?

+ **25** і **undefined**
= Правильно! **var** на верхньому рівні кладе змінну в глобальний об’єкт, **let** — ні: вона живе в області видимості скрипта, а не у **window**. Сама **z** при цьому чудово доступна за іменем.

- **undefined** і **15**
= Неправильно, навпаки: до глобального об’єкта потрапляє саме **var**.

- Обидва **undefined**
= Неправильно. **var** властивість створює — саме за це його й лають: так до глобального об’єкта потрапляє все підряд.

- **25** і **15**
= Неправильно. Властивість глобального об’єкта створює лише **var**; **let** цього не робить.

? Що буде з **const XXX** без присвоєння значення?

- Нічого: оголошення без значення припустиме.
= Неправильно. Припустиме воно у **var** і **let** — їм значення можна присвоїти пізніше. Константі не можна, тому й оголошувати її без значення безглуздо.

- Константа отримає **undefined**.
= Неправильно. **undefined** було б значенням — а константі значення потім не присвоїти, тож із такої константи не було б жодного пуття. Мова й не дає її оголосити.

+ **SyntaxError**
= Правильно! **Missing initializer in const declaration** — і це помилка розбору, тобто не виконається весь скрипт, а не лише цей рядок.

- **TypeError** під час першого звернення
= Неправильно. **TypeError** кидає присвоєння вже оголошеній константі. Тут до виконання справа не доходить узагалі.

? Чому **for (const item of ['alpha', 'sigma', 'omega'])** працює, хоча **item** на кожному проході інший?

- **for...of** не присвоює, а передає значення в блок.
= Неправильно. Присвоєння є, інакше в **item** нічого б не опинилося. Важливо, що воно щоразу дістається новій змінній — перше і єдине для неї.

- Масив рядків незмінний, тому **const** не порушується.
= Неправильно. **const** узагалі не про те, що лежить у змінній, а про те, чи можна присвоїти їй інше значення. Масив тут ні до чого.

- У циклі **const** поводиться як **let** — це виняток із правила.
= Неправильно. Жодного винятку немає: правило дотримано повністю — просто кожна константа живе один прохід.

+ На кожній ітерації створюється нова константа, і жодна не перепризначається.
= Правильно! Це та сама блокова область видимості, що й у **let**: тіло циклу — власна область на кожному проході, і **item** у ній оголошується наново. А от **for (const i = 0; i < 3; i++)** не запрацює: там змінна одна і її збільшують.

♣♣♣♣
