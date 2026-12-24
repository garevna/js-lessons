# ![ico-30 study] Объекты JS⟪JS_objects⟫

___

## ![ico-25 icon] Нативные и хост-объекты JS⟪Native_and_host_JS_objects⟫

Вспомним театр из урока [Стек и куча](page/stack-and-heap): функции — актёры, стек вызовов — сцена. Труппа гастролирует: играет то в одном театре, то в другом. Свой реквизит она возит с собой в чемодане, а здание, свет и занавес в каждом театре свои.

**Нативные** объекты — реквизит из чемодана. Они описаны в спецификации языка, и движок приносит их готовыми в любую среду: в браузер, в Node.js. Такие готовые объекты называют **встроенными**. Нативными будут и объекты, которые создаёт наш код.

^^^[Встроенные объекты]
**Объекты**
     **~Math~**
     ~JSON~
**Конструкторы**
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

**Хост-объекты** — здание театра. Их даёт среда, в которой работает код: host по-английски — «хозяин», тот, кто принимает труппу. В браузере это объекты BOM и DOM:

^^^[Хост-объекты]
**Объекты**
     **~window~**
     **~document~**
     ~history~
     ~location~
     **~console~**
     ...
**Конструкторы**
     ~Event~
     ~HTMLElement~
     ~XMLHttpRequest~
     ~FormData~
     ...
^^^

![](illustrations/native-host-ru.svg)

~~~demo
> typeof Math
< 'object'
> typeof window
< 'object'
~~~

Обе строки дали **~'object'~**. Но запустите их в Node.js — вторая даст **~'undefined'~**: в этом театре **~window~** нет. А **~Math~** есть везде: он приехал в чемодане.

![ico-20 warn] Конструкторы — это функции, поэтому **~console.log~** покажет лишь **~ƒ Promise() { [native code] }~**. Чтобы развернуть дерево их свойств, используйте **~console.dir~**:

~~~js
console.dir(Promise)
console.dir(XMLHttpRequest)
~~~

Создать объект можно двумя способами:

![ico-20 green-ok] литералом объекта
![ico-20 green-ok] конструктором

___

## ![ico-25 icon] Литерал объекта⟪Object_literal⟫

Объект в фигурных скобках мы уже записывали в уроке [Структуры данных](page/data-structures#Objects): свойства через запятую, каждое — **~имя: значение~**, доступ — через точку или в квадратных скобках. Такая запись называется **литералом объекта**: объект записан прямо в коде. Встретив литерал, движок создаёт объект в куче и возвращает ссылку на него:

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

Здесь нам важно другое: прочитать и изменить свойство может любой код, у которого есть ссылка на **~figure~**.

Такие свойства называют **публичными**: они открыты всем, у кого есть ссылка на объект. Как спрятать данные от чужих глаз, разберём в разделе [Публичные и приватные свойства](page/native-and-host-objects#Public_and_private_properties).

___

### ![ico-20 icon] Собственные свойства⟪Own_properties⟫

Каждый объект — как капсула: его свойства лежат внутри и принадлежат только ему. Создадим вторую капсулу — с теми же именами свойств, но с другими значениями:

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

Имена у **~figure~** и **~figure2~** одинаковые, а значения у каждой капсулы свои: поменяем **~radius~** у **~figure2~** — у **~figure~** ничего не изменится. Свойства, которые лежат в самом объекте, называются **собственными**.

___

### ![ico-20 icon] Унаследованные свойства⟪Inherited_properties⟫

А теперь фокус ![ico-25 smile] Мы не писали в **~figure~** ни одного метода. Но вызовем:

~~~demo
> figure.toString()
< '[object Object]'
~~~

Метода **~toString~** в самом **~figure~** нет — и всё же движок его нашёл. Не найдя свойство среди собственных, движок идёт по скрытой ссылке ~_[[Prototype]]_~ к другому объекту — **прототипу** — и ищет там. Свойства, найденные так, называются **унаследованными**. Ссылку ~_[[Prototype]]_~ видно в консоли, если развернуть объект. Это та самая строчка, которую мы видели ещё в уроке [Структуры данных](page/data-structures#Objects) и обещали разобраться позже:

~~~console
▼ {type: 'circle', radius: 100, color: 'blue'}
    color: "blue"
    radius: 100
    type: "circle"
  ► [[Prototype]]: Object
~~~

Даже у пустого объекта то же самое:

~~~demo
> var empty = {}
< undefined
> empty.toString()
< '[object Object]'
~~~

Ба! Знакомые все лица! ![ico-25 smile] Откуда это наследство, кто его оставил и где оно хранится — тема следующего урока, [Модель наследования JS](page/inheritance-model). В старом коде вы встретите **~&#95;&#95;proto&#95;&#95;~** — это способ добраться до той же ссылки ~_[[Prototype]]_~.

Как узнать, лежит ли свойство в самом объекте? У каждого объекта есть метод **~hasOwnProperty~**: он отвечает **~_true_~**, если свойство с таким именем — собственное. И присмотритесь к последней строке ![ico-25 smile]

~~~demo
> figure.hasOwnProperty('radius')
< true
> figure.hasOwnProperty('toString')
< false
> figure.hasOwnProperty('hasOwnProperty')
< false
~~~

**~hasOwnProperty~** и сам унаследованный: в **~figure~** его нет, движок находит его по ссылке ~_[[Prototype]]_~ — так же, как **~toString~**.

___

### ![ico-20 icon] Перечислимые свойства⟪Enumerable_properties⟫

Цикл **~for...in~** перебирает свойства объекта по именам. Но показывает не все, а только **перечислимые**:

~~~demo
> for (var key in figure) console.log(key)
< type
< radius
< color
~~~

Свойства, которые создаём мы сами, по умолчанию перечислимые. А встроенные методы вроде **~toString~** — неперечислимые, поэтому цикл их и не показал. ![ico-20 warn] **~for...in~** заглядывает и в унаследованные свойства — но только в перечислимые. У **~figure~** таких нет.

Как сделать свойство неперечислимым, разберём в уроке [Статические методы конструктора Object](page/Object-static-props#Object.defineProperty).

Итак, у каждого свойства три признака: где оно лежит, видит ли его **~for...in~** и кто может до него дотянуться. Литерал создаёт свойства **собственные, перечислимые и публичные**:

![](illustrations/property-traits-ru.svg)

___

## ![ico-25 icon] Конструктор⟪Constructor⟫

Второй способ — конструктор. Это обычная функция, которую вызывают с ключевым словом **~_new_~**. Встретив **~_new_~**, движок создаёт новый пустой объект и вызывает функцию так, что ~_this_~ внутри неё ссылается на этот объект. Когда тело функции выполнено, движок возвращает новый объект — **~_return_~** писать не нужно. Подробно, по шагам, — в разделе [Что делает new](page/inheritance-model#What_new_does) следующего урока.

![ico-20 warn] Имена конструкторов принято начинать с заглавной буквы: так сразу видно, что функцию вызывают с **~_new_~**.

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

Всё, что конструктор записал в ~_this_~, стало собственными свойствами нового объекта — публичными и перечислимыми, как в литерале. Объекты, созданные одним конструктором, называют его **экземплярами**: **~circle~** и **~dot~** — экземпляры **~Figure~**.

§§**~_this_~ в конструкторе**: при вызове с new this ссылается на новый объект, который движок вернёт после выполнения тела функции.§§

^^^[Конструктор Function]

Даже функцию можно создать конструктором — встроенным конструктором **~Function~**. Последний аргумент — тело функции строкой, остальные — имена параметров:

◘◘![ico-25 cap] **4**◘◘

~~~js
var hello = new Function('name', "return 'Hello, ' + name")
~~~

~~~demo
> hello('baby')
< 'Hello, baby'
~~~

![ico-20 warn] Так почти не пишут: тело в строке движок разбирает только тогда, когда вызывают **~new Function~**, и опечатку в нём заранее не увидеть. Но это хорошее напоминание: функция — тоже объект, и у неё есть свой конструктор.

^^^

___

## ![ico-25 icon] Публичные и приватные свойства⟪Public_and_private_properties⟫

Конструктор — это функция. А функция, как мы знаем из урока [Функция как объект](page/function-object#The_effect_of_closure), умеет хранить свои переменные так, что снаружи их не видно. Этим и пользуются, чтобы спрятать данные:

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

**~name~**, **~age~** и **~changeName~** конструктор записал в ~_this_~ — это публичные свойства **~lena~**: их видно снаружи. А **~showName~** — просто функция, объявленная внутри конструктора. В объект она не попала: **~lena.showName~** — ~_undefined_~.

Как же **~changeName~** до неё дотягивается? Это замыкание. При вызове **~new Girl('Helen', 18)~** движок создаёт **^^Lexical Environment^^** этого вызова, и **~showName~** лежит в его **^^Environment Record^^**. Функция **~changeName~** создана во время того же вызова, поэтому её ~_[[Environment]]_~ ссылается на этот **^^Lexical Environment^^**. Вызов завершён, а **^^Lexical Environment^^** остаётся в памяти: на него есть ссылка. По ней движок и находит **~showName~**, когда выполняет **~changeName~**.

Такие переменные и функции по привычке называют **приватными** свойствами. Строго говоря, это не свойства объекта: в самом объекте их нет, они лежат в **^^Lexical Environment^^** вызова конструктора.

§§**Публичное и приватное**: то, что конструктор записал в ~_this_~, — публичные свойства экземпляра. Переменные и функции, объявленные внутри конструктора, — приватные: до них дотягиваются только методы, созданные во время того же вызова.§§

![ico-20 warn] Ещё одна деталь. **~showName~** вызвана без точки: **~showName(this.name)~**. Значит, её контекст вызова — **~window~**, а не **~lena~**, и ~_this_~ внутри неё на экземпляр не указывает. Поэтому имя ей передают аргументом.

___

А теперь — дамская сумочка ![ico-25 smile] Деньги, документы и всякие мелочи лежат во внутреннем кармане на молнии. Снаружи видно только то, что хозяйка выложила сама:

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

Сумочка создана с ключевой фразой **~keyword~**. Конструктор её запомнил: **~keyword~** — параметр, а параметры тоже лежат в **^^Lexical Environment^^** вызова. Попробуем заглянуть внутрь:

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

**~money~**, **~documents~**, **~accessories~** и **~getMoney~** — во внутреннем кармане: снаружи **~myCase.money~** — ~_undefined_~. Публичных свойств три: **~content~**, пока ~_null_~, и два метода. **~payment~** — оплата: сверяет пароль с **~keyword~** и только тогда вызывает **~getMoney~**, которая уменьшает **~money~**. **~rummage~** — таможенный досмотр: выкладывает содержимое в публичное **~content~** на обозрение.

![](illustrations/handbag-ru.svg)

Ключ от внутреннего кармана есть только у методов самой сумочки: они созданы во время вызова **~new Bag(...)~** и через замыкание видят всё, что в нём объявлено.

___

Так публичные и приватные свойства и методы оказываются в одной капсуле — объекте. Это и есть **инкапсуляция** (encapsulation).

Под одним именем — именем объекта — собрано всё, что описывает его состояние и меняет его. А имена внутри капсулы не мешают таким же именам снаружи: у каждой капсулы своё пространство имён.

___

## ![ico-25 icon] Глоссарий⟪Glossary⟫

| Нативные объекты | объекты, описанные в спецификации языка: встроенные и те, что создаёт наш код. Есть в любой среде — в браузере, в Node.js | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Встроенные объекты | нативные объекты, которые движок приносит готовыми: **~Math~**, **~JSON~**, **~Array~**, **~Date~**, **~Promise~**… | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Хост-объекты | объекты среды, в которой работает код. В браузере — **~window~**, **~document~**, **~console~**, **~XMLHttpRequest~**…; в другой среде они другие | [![ico-20 link]](page/native-and-host-objects#Native_and_host_JS_objects) |
| Литерал объекта | объект, записанный прямо в коде: **~{ имя: значение }~** | [![ico-20 link]](page/native-and-host-objects#Object_literal) |
| Собственное свойство | свойство, которое лежит в самом объекте. Проверка — **~объект.hasOwnProperty('имя')~** | [![ico-20 link]](page/native-and-host-objects#Own_properties) |
| Унаследованное свойство | свойство, которого в объекте нет, но движок находит его в прототипе по ссылке ~_[[Prototype]]_~ | [![ico-20 link]](page/native-and-host-objects#Inherited_properties) |
| ~_[[Prototype]]_~ | скрытая ссылка объекта на его прототип — объект, у которого он наследует свойства. В старом коде до неё добираются через **~&#95;&#95;proto&#95;&#95;~** | [![ico-20 link]](page/native-and-host-objects#Inherited_properties) |
| Перечислимое свойство | свойство, которое показывает цикл **~for...in~**. Свойства, созданные нами, перечислимы; встроенные методы — нет | [![ico-20 link]](page/native-and-host-objects#Enumerable_properties) |
| Конструктор | функция, которую вызывают с **~_new_~**: движок создаёт новый объект, ~_this_~ внутри функции ссылается на него, а после выполнения тела движок возвращает этот объект | [![ico-20 link]](page/native-and-host-objects#Constructor) |
| Экземпляр | объект, созданный конструктором: **~circle~** — экземпляр **~Figure~** | [![ico-20 link]](page/native-and-host-objects#Constructor) |
| Публичное свойство | свойство, записанное в сам объект — в литерале или через ~_this_~. Его видит и может изменить любой код, у которого есть ссылка на объект | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |
| Приватное свойство | переменная или функция, объявленная внутри конструктора. Строго говоря, не свойство: лежит в **^^Lexical Environment^^** вызова конструктора, и до неё дотягиваются только методы, созданные во время того же вызова, — через замыкание | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |
| Инкапсуляция | объединение в одной капсуле — объекте — данных и методов, которые с ними работают; приватное при этом спрятано от кода снаружи | [![ico-20 link]](page/native-and-host-objects#Public_and_private_properties) |

___

## ![ico-25 hw] Тесты⟪Tests⟫

♣♣♣♣
? Какой из этих объектов — хост-объект?

- **~Math~**
= Неверно. **~Math~** описан в спецификации языка: это встроенный объект, он есть в любой среде.

- **~Array~**
= Неверно. **~Array~** — встроенный конструктор: его движок приносит с собой.

+ **~document~**
= Верно! **~document~** даёт браузер: это объект DOM. В Node.js его нет.

- **~Promise~**
= Неверно. **~Promise~** описан в спецификации языка — это встроенный конструктор.

? Что выведет консоль?

~~~js
var a = { x: 1 }
var b = { x: 1 }
b.x = 2

console.log(a.x)
~~~

+ **~1~**
= Верно! **~a~** и **~b~** — две разные капсулы. Изменили **~x~** у **~b~** — у **~a~** осталось 1.

- **~2~**
= Неверно. Так было бы, если бы **~a~** и **~b~** ссылались на один объект. Но каждый литерал создаёт новый объект.

- **~undefined~**
= Неверно. Свойство **~x~** у **~a~** есть: оно собственное.

- **~ReferenceError~**
= Неверно. Переменная **~a~** объявлена, ошибки нет.

? Что выведет консоль?

~~~js
var cat = { name: 'Tom' }

console.log(typeof cat.toString, cat.hasOwnProperty('toString'))
~~~

- **~undefined false~**
= Неверно. **~toString~** в **~cat~** нет, но движок находит его в прототипе по ссылке **~[[Prototype]]~**: **~typeof~** даёт **~'function'~**.

+ **~function false~**
= Верно! Метод унаследованный: он есть, но лежит не в самом **~cat~**, поэтому **~hasOwnProperty~** отвечает false.

- **~function true~**
= Неверно. Метод найден, но не в самом **~cat~**: **~hasOwnProperty~** проверяет только собственные свойства.

- **~undefined true~**
= Неверно. Если бы метода не было совсем, **~hasOwnProperty~** тем более ответил бы false.

? Что выведет цикл?

~~~js
var cat = { name: 'Tom', age: 3 }

for (var key in cat) console.log(key)
~~~

- **~name~**, **~age~**, **~toString~**
= Неверно. **~toString~** унаследованный и неперечислимый: **~for...in~** его не показывает.

- **~toString~**
= Неверно. Как раз **~toString~** цикл и не покажет, а свои свойства **~cat~** — покажет.

+ **~name~**, **~age~**
= Верно! **~name~** и **~age~** созданы литералом — они собственные и перечислимые.

- ничего
= Неверно. Свойства, созданные литералом, перечислимы — цикл их покажет.

? Что выведет консоль?

~~~js
function Cup (color) {
  this.color = color
  var size = 'big'
}

var cup = new Cup('red')

console.log(cup.color, cup.size)
~~~

- **~red big~**
= Неверно. **~size~** — переменная внутри конструктора, в объект она не попала.

+ **~red undefined~**
= Верно! **~color~** записан в **~this~** — публичное свойство. **~size~** лежит в Lexical Environment вызова конструктора, у **~cup~** такого свойства нет.

- **~undefined undefined~**
= Неверно. **~color~** конструктор записал в **~this~**, это свойство у **~cup~** есть.

- **~ReferenceError~**
= Неверно. Обращение к несуществующему свойству объекта ошибки не даёт — только undefined.

? Что выведет консоль?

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
= Неверно. **~next~** вызывали дважды, а **~count~** — не свойство объекта.

- **~2 2~**
= Неверно. **~count~** лежит не в объекте, а в Lexical Environment вызова конструктора: **~counter.count~** — undefined.

+ **~2 undefined~**
= Верно! Второй вызов **~next~** даёт 2: **~count~** хранится в замыкании и между вызовами не пропадает. А в самом объекте свойства **~count~** нет.

- **~1 undefined~**
= Неверно. Первый вызов уже увеличил **~count~** до 1, второй даёт 2.

? Где лежит переменная, объявленная через var внутри конструктора?

- в объекте, как неперечислимое свойство
= Неверно. В объекте её нет совсем — ни перечислимой, ни неперечислимой.

- в прототипе объекта
= Неверно. В прототипе лежит наследство, а не переменные конструктора.

+ в Lexical Environment вызова конструктора
= Верно! Её видят методы, созданные во время того же вызова: их [[Environment]] ссылается на этот Lexical Environment.

- в глобальном объекте **~window~**
= Неверно. В **~window~** попадают глобальные переменные, а эта объявлена внутри функции.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Копилка **~PiggyBank~** честно считает монеты — но кто угодно может переписать **~coins~** напрямую: **~pig.coins = 1000~**, и копилка поверит. Спрячь монеты так, чтобы класть и считать их можно было только методами **~put~** и **~total~**.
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
? 3 | монет не видно снаружи
new PiggyBank().coins === undefined

? 3 | **~put~** и **~total~** работают
(function () { var p = new PiggyBank(); p.put(2); p.put(3); return p.total() === 5 })()

? 2 | у каждой копилки свои монеты
(function () { var a = new PiggyBank(); var b = new PiggyBank(); a.put(4); return b.total() === 0 })()
♠♠♠♠

♠♠♠♠ Питомец **~Pet~** должен представляться: **~'Tom: meow'~**. Сейчас он говорит **~'Tom: undefined'~**, а если его переименовать — по-прежнему называет старое имя. Почини.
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
? 3 | Tom говорит meow
new Pet('Tom', 'meow').speak() === 'Tom: meow'

? 2 | звук — публичное свойство
new Pet('Rex', 'woof').sound === 'woof'

? 2 | после переименования звучит новое имя
(function () { var p = new Pet('Tom', 'meow'); p.name = 'Kitty'; return p.speak() === 'Kitty: meow' })()
♠♠♠♠
