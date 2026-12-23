# ![ico-30 study] async | await⟪async___await⟫

**ECMAScript 2017**

________________________________________________________________________________________________

[►►►**Конструктор AsyncFunction**►►►](page/async-constructor)

________________________________________________________________________________________________

Два коротких слова, які фантастично змінили нашу реальність.
Два слова, які запускають потужний механізм контролю стихії подій.
Слова, які повністю звільнили нас від рабства подій, дозволили «осідлати» дикого коня асинхронності.
Словом, магія триває... 'Обіцянки' були лише початком.

## ![ico-25 icon] async function⟪async_function⟫

Щоб оголосити асинхронну функцію, використовуйте ключове слово **~_async_~** перед ключовим словом **~_function_~**:

~~~js
async function sigma () {
  ...
}
~~~

Для стрілкових функцій:

~~~js
const sayHello = async () => 'Hello'
~~~

Що це змінює в нашому житті?

![ico-25 warn] **Виклик асинхронної функції повертає екземпляр ~Promise~.**.

Таким чином, асинхронна функція є більш лаконічним способом створення екземплярів **~Promise~**, ніж конструктор **~Promise~**.

Тепер, замість створення проміса традиційним способом (за допомогою конструктора):

~~~js
const createPromise = message => new Promise(resolve => resolve(message))
~~~

ми можемо зробити наш код набагато коротшим і читабельнішим:

~~~js
const createPromise = async message => message
~~~

Функція **~createPromise~** і в першому, і в другому варіанті створює _екземпляр **~Promise~**_, однак у другому варіанті ми обходимося без явного виклику конструктора **~Promise~**.

Чим резолвиться екземпляр **~Promise~**, що повертає асинхронна функція?

~~~js
createPromise('Promise is microtask')
  .then(response => console.log(response))
~~~

![ico-20 warn] Тим, що повертає асинхронна функція за допомогою оператора **~_return_~**.
^^Якщо в асинхронній функції немає оператора **_return_**, то проміс, який вона повертає, буде резолвитися значенням _undefined_.^^

______________________________________________

У наступних прикладах ми будемо будувати графіки функцій асинхронно по точках.
Оскільки ми будемо відображати графіки функцій на сторінці, нам потрібно вирішити, в якому контейнері будуть знаходитися ці графіки.

~~~js
const section = document.body
section.style = 'padding: 120px;'
~~~

Також створюємо допоміжну функцію **~createPoint~**:

~~~js
function createPoint (x, y, color = '#f50') {
  const point = section
    .appendChild(document.createElement('span'))
  point.innerText = '•'
  point.style = `
    position: relative;
    left: ${x.toFixed(2)}px;
    top: ${y.toFixed(2)}px;
    color: ${color};
  `
}
~~~

та ще дві допоміжні функції: **~sin~** і **~cos~**:

~~~js
const step = Math.PI / 10

const sin = num => createPoint(num * step * 30, Math.sin(num * step) * 100, '#09b')
const cos = num => createPoint(num * step * 30, Math.cos(num * step) * 100)
~~~

Зверніть увагу, що досі ми не використовували асинхронну функцію.

А от тепер вона з'явиться:

◘◘![ico-25 cap] ** 1**◘◘
~~~js
const recurse = (times => {
  let counter = 0
  let promise = (async () => sin(0))().then(cos(0))
  return function () {
    promise = promise
      .then(sin.bind(null, counter))
      .then(cos.bind(null, counter))
    counter++ < times && recurse()
  }
})(20)

recurse()
~~~

{{{async-await-01.js}}}

Тут ми бачимо анонімну асинхронну функцію **~async () => sin()~**.
Ми вже знаємо, що вона повертає **~promise~**.

^^^[![ico-30 eyes]]

^^Звісно, для демонстрації ланцюгових обчислень ми могли записати й так:^^

~~~js
const start = () => (async () => sin())().then(cos)

start()
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
  .then(start)
~~~

^^однак використання рекурсивної функції робить код набагато коротшим, хоча й не таким наочним.^^

^^^

У цьому прикладі ми скористалися тим,
що не лише асинхронна функція, а й метод **~then~** повертає **~promise~**.

Завдяки цьому кожна точка кожного графіка будується колбеком промісу (мікротаском), тобто сторінка не втрачає інтерактивність під час побудови графіків.

_________________________________________

А тепер покажемо наочніше, як мікротаски пропускають один одного по черзі в стек викликів, від чого складається враження, що графіки функцій малюються одночасно, хоча насправді спочатку малюється одна точка графіка функції синус, за нею - одна точка графіка косинуса, потім знову одна точка синуса, і т.д.

Для того, щоб зробити процес наочнішим, скористаємося методом глобального об'єкта **~requestAnimationFrame~**.

◘◘![ico-25 cap] ** 2**◘◘

~~~js
const recurseSin = (times => {
  let counter = 0
  let promise = (async () => sin(0))()
  return function () {
    promise = promise.then(sin.bind(null, counter))
    counter++ < times && requestAnimationFrame(recurseSin)
  }
})(20)

const recurseCos = (times => {
  let counter = 0
  let promise = (async () => cos(0))()
  return function () {
    promise = promise.then(cos.bind(null, counter))
    counter++ < times && requestAnimationFrame(recurseCos)
  }
})(20)

recurseSin()
recurseCos()
~~~

{{{async-await-02.js}}}

________________________

Для більшої переконливості додамо ще анімовану фігуру:

~~~js
const start = Date.now()

function createFigure () {
  const figure = section
    .appendChild(document.createElement('div'))
  return Object.assign(figure, {
    style: `
      position: absolute;
      top: 108px;
      left: 48px;
      width: 100px;
      height: 100px;
      border-radius: 4px;
      background: #fa0;
    `,
    move () {
      const { left } = figure.style
      Object.assign(figure.style, {
        left: parseInt(left) + 2 + 'px'
      })
      Date.now() - start < 5000 && requestAnimationFrame(figure.move)
    }
  })
}
~~~

і переконаємося, що у нашому прикладі малювання графіків функцій не блокує анімацію фігури:

◘◘![ico-25 cap] ** 3**◘◘

~~~js
recurseSin()
recurseCos()
const figure = createFigure()
figure.move()
~~~

{{{async-await-03.js}}}

Ваші алодисменти, панове! Асинхронна функція їх точно заслужила.
І це лише початок.

________________________________________________________________________________________________

## ![ico-25 icon] await⟪await⟫

![ico-20 warn] Ключове слово **~_await_~** можна використовувати лише всередині **асинхронних функцій**.

^^В іншому випадку буде згенеровано виняток:^^

~~~error
    Uncaught SyntaxError: await is only valid in async function
~~~

Давайте розберемося, що робить двигун, коли зустрічає ключове слово **~_await_~**.
По-перше, за ключовим словом **~_await_~** завжди слідує якийсь вираз.
Ми знаємо, що коли двигун натрапляє на вираз у нашому коді, він обчислює його значення і замінює цей вираз на обчислене значення.
Отже, розберемося, що може слідувати за ключовим словом **~_await_~**, і як поводитиметься двигун у кожному випадку.

Ми розглянемо варіанти, коли за ключовим словом **~_await_~** слідує:
1. проміс (наша "магічна коробка з двома дірками");
2. об'єкт, що має метод **~then~**;
3. будь-який вираз, значенням якого буде посилання на масив чи об'єкт, рядок, чи число, чи логічне значення, а також ~_null_~ і ~_undefined_~.

Чому ми окремо розглядаємо ці варіанти?
Тому що поведінка движка буде різною в кожному з цих випадків.

_____________________________________

### ![ico-20 icon] await &lt;promise>⟪await_promise_⟫

Насамперед подивимося, що станеться, якщо після ключового слова **~_await_~** знаходиться посилання на нашу "магічну коробку з двома дірками".

Створимо дві допоміжні функції:

◘◘![ico-25 cap] ** 4**◘◘

~~~js
const random = num => Math.round(Math.random() * num)

const func = (message, resolve) => setTimeout(() => resolve(message), random(5000))

const createPromise = message => new Promise(func.bind(null, message))
~~~

Отже, ми можемо створити "магічну коробку з двома дірками" методом **~createPromise~**.
Потім ми можемо використовувати метод **~then()~** цієї "коробки" (промісу) для передачі колбека (функції зворотного виклику), який "забере" результат, яким резолвується проміс.

~~~js
createPromise('Resolved!').then(console.log)
~~~
~~~console
Resolved!
~~~

А тепер подивимося, як можна використовувати ключове слово **~_await_~**, і чим відрізняється його робота від роботи методу **~then()~** промісу.

~~~js
const asyncFunc = async () => console.log(await createPromise('Resolved!'))

asyncFunc()
~~~

~~~console
Resolved!
~~~

Або так:

~~~js
(async () => console.log(await createPromise('Resolved!')))()
~~~

~~~console
Resolved!
~~~

Поки що жодних відмінностей не спостерігається.
Тобто ключове слово **~_await_~** призводить до виклику методу **~then()~** екземпляра **~Promise~**, який стоїть після **~_await_~**.
Але виникає питання: метод **~then()~** екземпляра **~Promise~** повинен отримати як аргументи посилання на колбек-функції.
Проте вираз:
~~~js
await createPromise('Resolved!')
~~~
жодної колбек-функції не містить. Навіть натяку.
Давайте розберемося, що там відбувається.

~~~js
new Promise((resolve, reject) => {
  console.log('resolve:\n', resolve)
  console.log('reject:\n', reject)
})
~~~

~~~console
resolve:
 ƒ () { [native code] }
reject:
 ƒ () { [native code] }
~~~

При виклику конструктора **~Promise~** йому було передано функцію з двома формальними параметрами.
Вона була викликана, і отримала при виклику як аргументи два колбеки.
Як бачимо, це деякі дефолтні колбеки.
Вони "забирають" результат і поміщають його в нашу "магічну коробку з двома дірками".

Тому логічно припустити, що ці колбеки мають такий код:

~~~js
result => result
~~~

Подивимося, що робить **~_await_~**:
◘◘resolve◘◘
~~~js
const test = async () => console.log('Result: ', await Promise.resolve('Success.'))
test()
~~~

~~~console
Result:  Success.
~~~

◘◘reject◘◘
~~~js
const test = async () => console.log('Result: ', await Promise.reject('Failure.'))
test()
~~~

~~~error
    Uncaught (in promise) Failure.
~~~

Порівняємо цю поведінку з явним викликом методу **~then~** промісу з передачею йому двох колбеків:

~~~js
Promise.reject('Failure.')
  .then(console.log, console.warn)
~~~

~~~warn
    Failure.
~~~

Як бачите, **~_await_~** викликає метод **~then~**, але передає йому лише один колбек (**~resolve~**).
У разі реджекту управління буде "перехоплено" двигуном, який викине в консоль виняток.

Тому для "перехоплення" винятків варто використати метод **~_catch_~**:

~~~js
const test = async () => {
  const result = await Promise.reject('Failure.')
    .catch(console.warn)
  result && console.log('Result: ', result)
}
test()
~~~

~~~warn
    Failure.
~~~
_____________________________________________

Нехай у нас є така функція:

~~~js
const func = (resolve, reject) => Math.random() > 0.5 ? resolve('Success.') : reject('Failure.')
~~~

Якщо ми скористаємося методом **~then~** промісу для передачі другого колбека **~reject~**:

◘◘**~Promise~**◘◘

~~~js
new Promise(func)
  .then(console.log, console.warn)
~~~

то виняток буде "перехоплено", і в консолі буде попередження.

Якщо ж ми скористаємося ключовим словом **~_await_~**:

◘◘**^^async function^^**◘◘

~~~js
async function test () {
  console.log(await new Promise(func))
}
~~~

тоді у разі "відмови" промісу буде згенеровано виняток:

~~~error
    Uncaught (in promise) Failure.
~~~

Таким чином, якщо за ключовим словом **~_await_~** слідує _проміс_, то двигун викличе метод **~then~** цього _промісу_, але ![ico-20 warn] без передачі другого колбека  (**~reject~**).

~~~js
new Promise(func).then(console.log)
~~~

________________________________________

А якщо після ключового слова **~_await_~** буде не _проміс_, а будь-який інший об'єкт?
Чи навіть не об'єкт, а якийсь рядок, чи число, чи логічне значення?

_____________________________________

### ![ico-20 icon] Об'єкт з методом then⟪An_object_with_a_then_method⟫

Давайте створимо об'єкт, який має метод **~then()~**:

◘◘![ico-25 cap] ** 5**◘◘

~~~js
const user = {
  name: 'Polina',
  then (callback) {
    callback(this.name)
  }
}

user.then(console.log)
console.log('finish')
~~~
~~~console
Polina
finish
~~~

Очевидно, що об'єкт **~user~**  **не**  є _промісом_, і жодної асинхронщини поки що не спостерігається.

Однак подивимося, що станеться під час виконання коду:

~~~js
const test = async () => console.log(await user)
test()
console.log('finish')
~~~
~~~console
finish
Polina
~~~

Як бачимо, двигун, виявивши ключове слово **~_await_~**, не сильно напружувався з тим, що за вираз слідує за ним, і його анітрохи не збентежило те, що це не _проміс_.
Двигун виявив, що це об'єкт, який має метод **~then()~**.

І що ми бачимо? Метод **~then()~** об'єкта **~user~** був викликаний!

Але тут є одна загадка:
Метод **~then()~** об'єкта **~user~** є **функцією вищого порядку**,
тобто він очікує під час виклику отримати один обов'язковий аргумент - **функцію**.
Але ми не передавали жодного аргументу методу **~then()~** об'єкта **~user~**.
Більше того, ми його взагалі не викликали!

Виходить, що двигун не тільки сам викликав метод **~then()~** об'єкта **~user~**,
але ще й передав йому якусь функцію як аргумент.

Питання: який колбек передав двигун методу **~then()~** об'єкта **~user~**?

Судячи з поведінки методу **~then()~**, він отримав такий колбек:

~~~js
response => response
~~~

тобто колбек, який діє за принципом: "Що отримав - те й віддаю".

Як бачите, зустрівши одне мале слово **~_await_~**, двигун розвиває досить бурхливу діяльність.

Останній "штрих": у попередньому прикладі метод **~then~** об'єкта **~user~** був функцією вищого порядку, тобто приймав як аргумент функцію.
Давайте подивимося, що станеться, якщо метод **~then~** буде звичайною функцією:

~~~js
const user = {
  name: 'Polina',
  then () {
    console.log(this.name)
  }
}

;(async () => {
  await user
  console.log('Hi from Event Loop')
})()

console.log('finish')
~~~

~~~console
finish
Polina
~~~

Як бачите, рядок

~~~js
console.log('Hi from Event Loop')
~~~

так і не було виконано.
Це означає, що асинхронна функція так і не дочекалася повернення колбека (бо його не було), і не змогла відновити своє виконання після **~_await_~**.
Тобто асинхронна функція могла повернутися з циклу подій лише після повернення звідти колбека, відправленого туди методом **~then~**.
Але метод **~then~** не надіслав нічого до циклу подій.
Будьте уважні!

_____________________________________

### ![ico-20 icon] Згадаймо обіцянки⟪Let-s_recall_promises⟫

Ми з вами вже говорили, що екземпляр конструктора **~Promise~** - це магічна коробка з двома дірками.
Методи **~then()~** та **~catch()~** - це і є "дірки" в коробці.
Через ці "дірки" ми всовуємо свої колбеки, і коробка "обіцяє" нам, що як тільки в ній з'явиться вміст, один з наших колбеків його отримає.

@@@@ 2
Коли у коробці з'явиться вміст – невідомо.<br>Яким буде цей вміст - "білою кулею" (**response**) або "чорною кулею" (**error**) - теж невідомо.
![](illustrations/white-and-black.png)
@@@@

~~~~js
const getStatus = async () => Math.random() > .5 ? 'white' : 'black'

const func = ((startTime, callback) => {
  const time = Math.round(Math.random() * 30000)
  return async timeStamp => {
    const interval = timeStamp - startTime
    if (interval < time) requestAnimationFrame(func)
    else callback(await getStatus())
  }
})(0, console.log)

requestAnimationFrame(func)
~~~~

Треба відзначити, що коробка промісу знає, що їй потрібно "зловити" білу або чорну кулю, коли вона прилетить.

І магічна коробка відправляє свої власні колбеки за білою та чорною кулею у **Event Loop**.

Колбеки вже "сидять" у таблиці евентів "у засідці".
Вони "ловлять кулі" за нас.
Коли спіймають, то покладуть у магічну коробку екземпляра **~Promise~**.
Вони прив'язані відповідно до таких подій:

1. "Прилетіла біла куля" (response)

2. "Прилетіла чорна куля" (error)

Назад з **Event Loop** повернеться лише один із них.
У коробці екземпляра **~Promise~** з'явиться вміст.

{{{async-await-05.js}}}

Тепер магічна коробка з двома дірками чекає, коли ви всунете в ці дірки свої "руки" (колбеки **~resolve~** і **~reject~**), яким можна буде віддати кулю, що прилетіла.

Можливо, ви вже "всунули руки" раніше, тоді ви отримаєте кулю, як тільки вона з'явиться в коробці екземпляра **~Promise~**.
В іншому випадку куля лежатиме в коробці, поки ви не скористаєтеся методами **~then()~** і **~catch()~**, тобто поки ви не "всунете руки", щоб забрати кулю.

![ico-30 point_up] Звідси випливає, що магічна коробка синхронізує два автономні асинхронні процеси.
У цьому полягає магічна сила коробки з двома дірками.

Тобто магічна коробка _промісу_ посилає "збігати за кулькою" свої власні колбеки, а потім чекає, коли ви всунете руки (колбеки) в дірки **~then()~** і **~catch()~**, щоб віддати кулька, що знаходиться на зберіганні.

^^Причому в одну дірку **~then()~** ви можете всунути обидві руки (**~resolve~** і **~reject~**), хоча використання другої дірки **~catch()~** у деяких випадках позбавляє вас від повідомлень про помилку в консолі.^^

_________________________________________

### ![ico-20 icon] await &lt;expression>⟪await_expression_⟫

Отже, движок натрапляє на вираз ~**await** &lt;expression>~.
Йому потрібно обчислити значення цього виразу.
![ico-25 warn] Доки він не обчислить його та не замінить вираз ~await &lt;expression>~ на отримане (обчислене) значення, він не перейде до наступного рядка коду асинхронної функції.

Якщо значенням ~<expression>~ буде посилання на екземпляр **~Promise~**, то движок викличе метод **~then()~** цього екземпляра та передасть йому колбек:

~~~js
response => response
~~~
і призупинить виконання коду асинхронної функції до тих пір, поки колбек не повернеться з **Event Loop** з "кулям" результату (~response~) і не покладе його в коробку промиса.

Після того, як результат з'явиться в коробці, движок витягне його з коробки і вставить на місце виразу ~await &lt;expression>~.

Ми вже задалися питанням, що робитиме движок, якщо ~&lt;expression>~ не буде промісом.
І ми вже розібралися, що буде робити движок, якщо ~&lt;expression>~ буде об'єктом, у якого є метод **~then()~**.

Тепер подивимося, що робитиме движок, якщо ~&lt;expression>~ буде рядком, числом або іншим значенням.

◘◘![ico-25 cap] ** 6**◘◘
~~~js
console.log('Start')
;(async function () {
  console.log('Async function starts')
  console.log(await 'Hello!')
  console.log('Async function finished')
})()
console.log('Finish')
~~~

У цьому прикладі потрібно уважно стежити за послідовністю виведення повідомлень у консоль:

~~~console
Start
Async function starts
Finish
Hello!
Async function finished
undefined
~~~

Усе, що виводиться в консоль після повідомлення **_Finish_**, — це функції зворотного виклику, які «пройшли» через **Event Loop**.
Якщо вони виведені до ~_undefined_~ — це **microtasks**.

Отже, движок успішно вивів у консоль ^^**_Start_**^^, потім натрапив на функціональний вираз ([IIFE](page/Closure#IIFE)) і почав «обчислювати» значення виразу в круглих дужках. А в круглих дужках — оголошення анонімної асинхронної функції. Рушій передає управління конструктору, який створює цю функцію та повертає посилання на неї. Рушій, отримавши посилання на функцію, викликає її, оскільки далі йдуть круглі дужки (виклик функції).
Анонімна асинхронна функція починає виконуватися, і в консолі виводиться повідомлення ^^**_Async function starts_**^^.
Однак уже в наступному рядку коду функції движок «натрапив» на вираз:
~~~js
console.log(await 'Hello!')
~~~
Тут движок розуміє, що потрібно відправити колбек ~() => 'Hello!'~ у **Event Loop**, і функція повинна дочекатися його повернення, щоб завершити виконання цього рядка коду. Далі код функції не може виконуватися, поки не повернеться колбек. А повернутися він може лише тоді, коли стек викликів буде вільним.
Отже, движку потрібно на деякий час «позбутися» цієї функції, але так, щоб після повернення колбека ~() => 'Hello!'~ можна було відновити її виконання.
Як це можна зробити?

Наприклад, замінивши залишковий невиконаним код функції:

~~~js
console.log(await 'Hello!')
console.log('Async function finished')
~~~

на такий код:

~~~js
Promise.resolve('Hello!')
  .then(message => {
    console.log(message)
    console.log('Async function finished')
  })
~~~

І далі движок продовжує виконувати код скрипта з рядка:

~~~js
console.log('Finish')
~~~

після чого стек викликів звільняється, і з **Event Loop** повертається зворотний виклик:

~~~js
message => {
  console.log(message)
  console.log('Async function finished')
}
~~~

який отримав повідомлення з значенням 'Привіт!'.

Таким чином, поява ключового слова **~_await_~** призводить до того, що невиконаний залишок коду асинхронної функції перетворюється на зворотний виклик.

_____________________________________________

## ![ico-20 icon] Приклади⟪Examples⟫

### ![ico-25 cap] 7⟪7⟫

◘◘![ico-25 cap] ** 7**◘◘

~~~js
console.log('Start')

;(async function test (callback) {
  const inputs = []
  inputs.push(await 5)
  inputs.push(await 7)
  inputs.push(await 9)
  const result = inputs
    .reduce((res, num) => res += num)
  callback(await result)
})(console.log)

console.log('Finish')
~~~

Отже, двигун стикається з виразом ~**await** &lt;expression>~.

![](illustrations/async-await-7.gif)

__________________________________________________________________________

### ![ico-25 cap] 8⟪8⟫

У цьому прикладі код основного потоку відпрацює при значенні **5** змінної ~num~.
Однак виклик асинхронної функції ~sample()~ призведе до того, що після завершення роботи коду основного потоку значення змінної ~num~ буде вже 10.

◘◘![ico-25 cap] ** 8**◘◘

~~~js
let num = 5

async function sample (arg) {
  num = await arg
}

sample(10)
  .then(() => console.log(`Finish value: ${num}`))

console.log('Start value: ', num)
~~~

••Start value:  5••
••Finish value: 10••

_________________________________

### ![ico-25 cap] 9⟪9⟫

◘◘![ico-25 cap] ** 9**◘◘

~~~js
async function getUser (userNum) {
  return (await (await fetch(`https://api.github.com/users/${userNum}`)).json()).name
}

getUser(5)
  .then(console.log)
~~~

**Output**:

••Yuriy Semchyshyn••

_____________________________________

### ![ico-25 cap] 10⟪10⟫

◘◘![ico-25 cap] **10**◘◘

~~~js
const browsers = ['Chrome', 'Mozilla', 'Safari', 'IE']

browsers.then = (function () {
  let current = 0

  return function (resolve) {
    const response = {
      value: this[current++],
      done: current > this.length
    }

    setTimeout(() => resolve.call(null, response), 1000)
  }
})()

async function showBrowsers () {
  do {
    var { done, value } = await browsers

    console.log(`{ value: ${value}, done: ${done} }`)
  } while (!done)
}

showBrowsers ()
~~~

{{{async-await-6.js}}}

____________________________________________________________

### ![ico-25 cap] 11⟪11⟫

◘◘![ico-25 cap] **11**◘◘

~~~js
(function demo (maxValue) {
  const placeholder = document.body
    .appendChild(document.createElement('h3'))

  while (maxValue--) {
    const number = maxValue
    setTimeout(async () => Object.assign(placeholder, {
      innerText: await number
    }), number * 1000)
  }
})(10)
~~~

{{{async-await-11.js}}}

____________________________________________________________

### ![ico-25 cap] 12⟪12⟫

◘◘![ico-25 cap] **12**◘◘

~~~js
;(async () => await 'async-await')().then(console.log)

Promise.resolve('promise').then(console.log)

;(async () => 'async')().then(console.log)
~~~

~~~console
promise
async
async-await
~~~

Зверніть увагу, що:

1. Промис, повернений функцією ~async () => await 'async-await'~, розрізольвався останнім, навіть якщо це перший рядок коду.
2. Першим розрізольвався ~Promise.resolve('promise')~ (другий рядок коду).
3. Другим розрізольвався промис, повернений функцією ~async () => 'async'~ (третій рядок коду).

Зробивши "рокіровку" другого та третього рядків коду:

~~~js
;(async () => await 'async-await')().then(console.log)

;(async () => 'async')().then(console.log)

Promise.resolve('promise').then(console.log)
~~~

Ми побачимо, що порядок виведення в консоль змінився відповідним чином:

~~~console
async
promise
async-await
~~~

Тобто їхні колбеки потрапляють у чергу мікротасків у тій же послідовності, в якій вони з'явилися в коді.

А ось з функцією ~async () => await 'async-await'~ все інакше.

Покажемо, що код:

~~~js
;(async () => await 'async-await-1')().then(console.log)
~~~

працює ідентично коду:

~~~js
new Promise(resolve => resolve('async-await-2'))
  .then(response => response)
  .then(console.log)
~~~

Для цього запустимо їх спочатку в такій послідовності:

~~~js
;(async () => await 'async-await-1')().then(console.log)

new Promise(resolve => resolve('async-await-2'))
  .then(response => response)
  .then(console.log)
~~~

~~~console
async-await-1
async-await-2
~~~

а потім поміняємо порядок їх слідування:

~~~js
new Promise(resolve => resolve('async-await-2'))
  .then(response => response)
  .then(console.log)

;(async () => await 'async-await-1')().then(console.log)
~~~

~~~console
async-await-2
async-await-1
~~~

Як ми бачимо, вони розрізольвлюються строго в порядку їх слідування в коді.
Тобто поява ключового слова **~_await_~** подовжує ланцюжок колбеків, що проходять через **Event Loop**, на 1, що і призводить до того, що в прикладі 12 останнім "приходить до фінішу" ~;(async () => await 'async-await')().then(console.log)~.

Як ми вже говорили раніше, сама асинхронна функція переривається в точці, де зустрічається **~_await_~**, і залишок коду цієї функції, який не був виконаний до цього, сам стає колбеком і "йде" в **Event Loop**, щоб звільнити стек викликів і дати можливість колбеку повернутися з результатом. Тому ланцюжок подовжується на 1 мікротаск.

______________________________________________

### ![ico-25 cap] 13⟪13⟫

◘◘![ico-25 cap] **13**◘◘

~~~js
const promise = message => new Promise(resolve => {
  const time = Math.round(Math.random() * 3000)
  setTimeout(() => resolve(`${message}: ${time}`), time)
})

const test = async () => await promise(await promise(await promise('start')))

test().then(response => console.log(response))
~~~

{{{async-await-13.js}}}

______________________________________________

### ![ico-25 cap] 14⟪14⟫

Оголосимо допоміжну функцію:

~~~js
const createElem = tag => document.body.appendChild(document.createElement(tag))
~~~

◘◘![ico-25 cap] **14**◘◘

~~~js
const promise = message => new Promise(resolve => Object.assign(createElem('input'), {
  placeholder: message,
  style: `
    padding: 8px 16px;
    border-radius: 4px;
  `,
  onchange: event => resolve(event.target.value)
}))

const func = async () => Object.assign({}, {
  name: await promise('Your name'),
  hobby: await promise('Your hobby'),
  speciality: await promise('Your speciality')
})

func().then(response => console.log(response))
~~~

{{{async-await-9.js}}}

______________________________________________

### ![ico-25 cap] 15⟪15⟫

◘◘![ico-25 cap] **15**◘◘

~~~JS
const promise = message => new Promise(resolve => Object.assign(createElem('input'), {
  placeholder: message,
  onchange: event => resolve(event.target.value)
}))

const func = async () => {
  const user = {}
  const messages = ['name', 'hobby', 'speciality']

  const responses = await Promise.all(messages.map(message => promise(message)))

  responses.forEach((val, index) => Object.assign(user, { [messages[index]]: val }))
  return user
}

func().then(console.log)
~~~

{{{async-await-10.js}}}

______________________________________________

### ![ico-25 cap] 16⟪16⟫

Зафіксуємо значення поточного часу в мілісекундах у змінній **~start~** та оголосимо допоміжні функції **~getRandom~** і **~test~**:

~~~js
const start = Date.now()

const getRandom = () => Math.round(Math.random() * 5000)

const test = ms => Date.now() - start >= ms
~~~

Тепер оголосимо функції **~func~** і **~createPromise~**:

~~~js
function func (name, time, callback) {
  test(time)
    ? callback(`${name}: ${time}`)
    : requestAnimationFrame(func.bind(null, name, time, callback))
}

function createPromise (name, time) {
  return new Promise(func.bind(null, name, time))
}
~~~

Тепер виконаємо код:

◘◘![ico-25 cap] **16**◘◘

~~~js
;['First', 'Second', 'Third']
  .forEach(name => createPromise(name, getRandom()).then(console.log))
~~~

{{{async-await-16.js}}}

Як ви можете переконатися, повідомлення виводяться у випадковому порядку, залежно від того, яке значення повернула функція **~getRandom~** для кожного промісу.

Завдання - синхронізувати потрапляння колбеків у стек викликів так, щоб першим у консоль було виведено "**_First_**", потім "**_Second_**", а потім "**_Third_**".

◘◘**ланцюг промисів**◘◘

~~~js
createPromise('First', getRandom())
  .then(console.log)
  .then(() => createPromise('Second', getRandom()).then(console.log))
  .then(() => createPromise('Third', getRandom()).then(console.log))
~~~

◘◘**асинхронна функція**◘◘

~~~js
const showResults = async () => {
  const promises = ['First', 'Second', 'Third']
    .map(name => createPromise(name, getRandom()))

  for (const promise of promises) console.log(await promise)
}

showResults()
~~~

Отже, асинхронна функція може слугувати «оболонкою» для кількох асинхронних операцій, виконання яких можна впорядкувати в часі, тобто зробити так, щоб їхні колбеки виконувалися у заданій послідовності.

________________________________

### ![ico-25 cap] 17⟪17⟫

Розглянемо суто гіпотетичний варіант
(на практиці так робити не слід):

◘◘![ico-25 cap] **17**◘◘

~~~js
const origin = 'https://js-lessons-sandbox.garevna-dev.workers.dev/json-server'

const users = ['Stephan', 'Andry']
  .reduce(async (result, item) => {
    const data = await (await fetch(`${origin}/users?name=${item}`)).json()
    result = await result
    result.push(data[0])
    return result
  }, [])
~~~

На що тут слід звернути увагу:

методу **reduce** передається асинхронна функція, яка повертає проміс.
Тому після кожної ітерації змінна **result** буде промісом,
і її треба резолвити за допомогою **~_await_~**.

У результаті роботи скрипта у змінній **users** буде проміс.
Витягнемо результат із промісу:

~~~js
users.then(console.log)
~~~

![ico-20 yes] Увага: щоб скоротити кількість звернень до сервера, краще зробити так:

~~~js
fetch(`${origin}/users?name=Stephan&name=Andry`)
  .then(response => response.json())
  .then(console.log)
~~~

або так:

~~~js
const origin = 'https://js-lessons-sandbox.garevna-dev.workers.dev/json-server'

const getEndpoint = userList => userList
  .reduce((result, item, index) => result += `${index > 0 ? '&' : ''}name=${item}`, '')

const getUsers = async userList => await (await fetch(`${origin}/users?${getEndpoint(userList)}`)).json()

getUsers(['Stephan', 'Andry'])
  .then(console.log)
~~~

___________________________________________

### ![ico-25 cap] 18⟪18⟫

~~~js
const origin = 'https://api.github.com'

const addElem = tagName => document.body
  .appendChild(document.createElement(tagName))
~~~

◘◘![ico-25 cap] **18**◘◘

~~~js
async function getUsersData (userName) {
  const userData = await (await fetch(`${origin}/users/${userName}`)).json()

  addElem('img').src = userData.avatar_url

  const userRepos = await (await fetch(userData.repos_url)).json()

  for (const item of userRepos) addElem('div').innerText = item.events_url

  return 'Ready'
}

getUsersData('garevna').then(console.log)
~~~

_________________________________________

### ![ico-25 cap] 19⟪19⟫

Розширимо прототип конструктора **~Object~** методом **~addElem~**:

◘◘**~Object~**◘◘
~~~js
Object.prototype.addElem = function (tagName) {
  const elem = document.body
    .appendChild(document.createElement(tagName))
  Object.assign(elem, {
    addChar (char) {
      elem.textContent += char
    },
    replace (text) {
      elem.textContent = text
    }
  })
  return elem
}
~~~

Як бачимо, доданий елемент матиме два методи: **~addChar~** та **~replace~**, що дозволяють модифікувати текстовий вміст елемента.

Тепер розширимо прототип конструкторів **~String~** і **~Number~** методом **~then~**:

◘◘**~String~**◘◘
~~~js
String.prototype.then = function () {
  const placeholder = this.addElem('div')
  this
    .split('')
    .forEach((char, index) => setTimeout(() => placeholder.addChar(char), 1000 * index))
}
~~~

◘◘**~Number~**◘◘

~~~js
Number.prototype.then = function () {
  const placeholder = this.addElem('div')
  for (let ind = 0; ind <= this; ind++) {
    setTimeout(() => placeholder.replace(ind), 1000 * ind)
  }
}
~~~

Тепер можна створити «простенькі» функції **~typeWritter~** та **~showNumber~**:

◘◘![ico-25 cap] **19**◘◘

~~~js
const typeWritter = async string => await Object(string)
const showNumber = async number => await Object(number)

typeWritter('Welcome')
showNumber(11)
~~~

_________________________________________

[:::**20**:::](https://plnkr.co/edit/3JMiqa1CFLK55hgx/)

_______________________
[![ico-30 hw] Quiz](quiz/async)
