# ![ico-30 study] Оператор in⟪The_in_operator⟫

•••• none
Помните «родословную» объектов? У каждого объекта есть свои, личные свойства, а есть наследство: то, что досталось ему от предков, вплоть до первопредка **Object.prototype**. Иногда нам не нужно значение свойства — нужно только узнать, есть ли оно вообще. Для этого и существует оператор **_in_**. Он задаёт движку один вопрос: «Есть ли у объекта свойство с таким именем — у него самого или у кого-нибудь из его предков?» И движок отвечает коротко: **_true_** или **_false_**.
••••

Вы уже знаете, как спросить только про личные свойства: **~hasOwnProperty~** заглядывает в сам объект и дальше не идёт. А оператор **~in~** идёт дальше: вверх по всей цепочке прототипов, звено за звеном, пока не найдёт свойство или пока цепочка не кончится.

Где это пригодится? Например, когда нужно отличить «свойства нет» от «свойство есть, но в нём лежит ~_undefined_~». Простое чтение свойства этого не умеет, а **~in~** — умеет. Об этом ниже.

___

Первым операндом оператора **~in~** является _имя свойства_ (строка)

Второй операнд — _объект_, проверяемый на наличие такого свойства

Оператор **~in~** возвращает логическое значение

• **~_true_~**, если такое свойство у объекта есть
• **~_false_~**, если такого свойства нет

Наличие указанного первым операндом свойства проверяется по всей цепочке прототипов

♦♦♦1♦♦♦

~~~js
var sample = {
  type: 'figure',
  class: 'circle',
  color: 'red'
}
~~~

~~~demo
> 'type' in sample
< true
> 'valueOf' in sample
< true
~~~

В данном примере метод **_~valueOf~_** является унаследованным, однако оператор **~in~** возвращает **~_true_~**

А **~hasOwnProperty~** про унаследованный **~valueOf~** скажет **~_false_~**: в самом объекте его нет.

~~~demo
> sample.hasOwnProperty('type')
< true
> sample.hasOwnProperty('valueOf')
< false
~~~

Вот как движок ищет ответ в каждом случае:

![](illustrations/in-path-ru.svg)

А что ответит «сирота» без предков? Мы уже создавали таких в уроке [Модель наследования JS](page/inheritance-model):

♦♦♦2♦♦♦

~~~js
var orphan = Object.create(null)
orphan.name = 'Piter'
~~~

~~~demo
> 'name' in orphan
< true
> 'valueOf' in orphan
< false
~~~

У «сироты» нет родословной: цепочка заканчивается на нём самом. Унаследованному **~valueOf~** просто неоткуда взяться.

___

## ![ico-25 icon] Свойство есть, а значения нет⟪The_property_is_there,_the_value_is_not⟫

Обратиться к свойству, которого нет, — не ошибка: движок просто вернёт ~_undefined_~. Но ~_undefined_~ можно и записать в свойство самому. Как тогда отличить одно от другого?

♦♦♦3♦♦♦

~~~js
var guest = {
  name: 'Ivan',
  phone: undefined
}
~~~

~~~demo
> guest.phone
< undefined
> guest.email
< undefined
> 'phone' in guest
< true
> 'email' in guest
< false
~~~

Чтение свойства в обоих случаях отвечает одинаково: ~_undefined_~. А **~in~** различает: свойство **~phone~** у гостя есть, просто номер телефона ещё не записан. А свойства **~email~** нет вовсе.

![ico-25 warn] Чтобы спросить «свойства нет?», возьмите выражение с **~in~** в скобки:

~~~demo
> !('email' in guest)
< true
> !'email' in guest
< false
~~~

Без скобок движок сначала вычисляет **~!'email'~**: непустая строка превращается в **~_true_~**, а **~!~** даёт **~_false_~**. Потом движок спрашивает, есть ли у гостя свойство с именем **~'false'~**. Такого нет — отсюда и **~_false_~**.

___

## ![ico-25 icon] Массивы⟪Arrays⟫

Массив — тоже объект, а значит, и с ним работает оператор **~in~**:

♦♦♦4♦♦♦

~~~js
var arr = [1, 2, 3]
~~~

~~~demo
> 'valueOf' in arr
< true
> 'valueOf' in [1, 2, 3]
< true
> 0 in [1, 2, 3]
< true
> 5 in [1, 2, 3]
< false
~~~

У массива имена свойств — это индексы. Поэтому **~in~** проверяет _индексы_, а не значения: **~0 in arr~** спрашивает «есть ли элемент с индексом 0?». Число движок превращает в строку: **~0 in arr~** — то же самое, что **~'0' in arr~**.

~~~demo
> 3 in arr
< false
> 2 in arr
< true
> 'length' in arr
< true
~~~

Значение 3 в массиве **~[1, 2, 3]~** есть, а индекса 3 нет: индексы — 0, 1 и 2. А **~length~** — тоже свойство массива.

Помните [«дырявый» массив](page/for-of-for-in)? Здесь **~in~** тоже отвечает честно:

♦♦♦5♦♦♦

~~~js
var holes = [1, , 3]
~~~

~~~demo
> holes.length
< 3
> holes[1]
< undefined
> 1 in holes
< false
~~~

Длина массива — 3, но на месте индекса 1 — «дырка»: элемента там нет вовсе. Чтение **~holes[1]~** даёт ~_undefined_~, а **~in~** отвечает: такого элемента нет.

___

## ![ico-25 icon] Строки, числа и логические значения⟪Strings,_numbers_and_booleans⟫

Строка, число и логическое значение — примитивы, а не объекты. А оператору **~in~** нужен объект.

Их нужно «завернуть» в объект так:

♦♦♦6♦♦♦

~~~js
var sample = new String('Welcome to the hell')
var number = new Number(5)
var bool = new Boolean('5')
~~~

~~~demo
> 'length' in sample
< true
> 'valueOf' in number
< true
> 'valueOf' in bool
< true
~~~

или так:

~~~js
var sample = Object('Welcome to the hell')
var number = Object(5)
var bool = Object(false)
~~~

~~~demo
> 'length' in sample
< true
> 'valueOf' in number
< true
> 'valueOf' in bool
< true
~~~

![ico-20 warn] Если не «завернуть» строку, число или логическое значение в объект, то при попытке использовать оператор **~in~** движок сообщит об ошибке ![ico-20 err] **^^_TypeError_^^**

~~~js
var sample = 'Welcome to the hell'
var number = 5
var bool = true
~~~

~~~demo
> 'length' in sample
! Uncaught TypeError: Cannot use 'in' operator to search for 'length' in Welcome to the hell
> 'valueOf' in number
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in 5
> 'valueOf' in bool
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in true
~~~

___

## ![ico-25 icon] null | undefined⟪null___undefined⟫

«Завернуть» в объект можно также ~_null_~ и ~_undefined_~

~~~js
var fromNull = Object(null)
var fromUndefined = Object(undefined)
~~~

~~~demo
> 'valueOf' in fromNull
< true
> 'valueOf' in fromUndefined
< true
~~~

Получились обычные пустые объекты: **~valueOf~** достался им от **~Object.prototype~**. А без «обёртки» движок сообщит об ошибке:

~~~demo
> 'valueOf' in null
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in null
~~~

___

## ![ico-25 icon] in и for...in⟪in_and_for...in⟫

Слово **~in~** вы уже встречали в цикле **~for...in~**. Цикл перебирает только [перечислимые](page/native-and-host-objects) свойства, а оператор **~in~** видит все: и перечислимые, и неперечислимые.

~~~js
var cat = { name: 'Tom' }
~~~

~~~demo
> for (var key in cat) console.log(key)
< name
> 'toString' in cat
< true
~~~

Цикл показал только **~name~**: встроенный **~toString~** неперечислимый, и цикл его пропустил. А **~in~** нашёл его в **~Object.prototype~**.

___

## ![ico-25 hw] Тесты⟪Tests⟫

♣♣♣♣
? Что выведет в консоль этот код?

~~~js
console.log('toString' in {})
~~~

+ **~true~**
= Верно! В пустом объекте **~toString~** нет, но движок находит его у предка — в **~Object.prototype~**.

- **~false~**
= Неверно. Объект пустой, но **~in~** смотрит и на предков: **~toString~** лежит в **~Object.prototype~**.

- **~undefined~**
= Неверно. **~in~** всегда отвечает **~true~** или **~false~**.

- **~TypeError~**
= Неверно. **~{}~** — объект, а с объектами **~in~** работает без ошибок.

? Что выведет в консоль этот код?

~~~js
var colors = ['red', 'green', 'blue']
console.log('red' in colors)
~~~

- **~true~**
= Неверно. **~'red'~** — значение, а **~in~** проверяет имена свойств, то есть индексы: 0, 1, 2.

+ **~false~**
= Верно! У массива нет свойства с именем **~'red'~**: его свойства — индексы 0, 1, 2 и **~length~**.

- **~0~**
= Неверно. **~in~** не ищет позицию значения, он отвечает только **~true~** или **~false~**.

- **~TypeError~**
= Неверно. Массив — объект, ошибки не будет.

? Что выведет в консоль этот код?

~~~js
var user = { age: undefined }
console.log('age' in user, user.age)
~~~

- **~false undefined~**
= Неверно. Свойство **~age~** есть, просто в нём лежит **~undefined~**. **~in~** это видит.

+ **~true undefined~**
= Верно! Свойство есть, а значения нет: **~in~** даёт **~true~**, чтение даёт **~undefined~**.

- **~true true~**
= Неверно. **~user.age~** читает значение свойства, а это **~undefined~**.

- **~false false~**
= Неверно. Свойство **~age~** записано в объект, значит, **~in~** даст **~true~**. А чтение вернёт **~undefined~**, а не **~false~**.

? Что выведет в консоль этот код?

~~~js
console.log('length' in 'hello')
~~~

- **~true~**
= Неверно. У строк действительно есть **~length~**, но **~'hello'~** — примитив, а оператору **~in~** нужен объект.

- **~5~**
= Неверно. **~in~** не читает свойство, а отвечает, есть ли оно. Но тут он не ответит вовсе: **~'hello'~** — примитив.

+ **~TypeError~**
= Верно! **~'hello'~** — примитив. Чтобы спросить про его свойства, его нужно «завернуть»: **~'length' in new String('hello')~**.

- **~false~**
= Неверно. Движок не ответит **~false~**: для примитива он сообщит об ошибке.

? Какое выражение даст **~true~** только для собственного свойства **~name~** объекта **~obj~**?

- **~'name' in obj~**
= Неверно. **~in~** смотрит и на предков: унаследованное свойство тоже даст **~true~**.

+ **~obj.hasOwnProperty('name')~**
= Верно! **~hasOwnProperty~** заглядывает только в сам объект.

- **~obj.name !== undefined~**
= Неверно. Чтение тоже идёт по цепочке прототипов. А если в собственном свойстве лежит **~undefined~**, выражение даст **~false~**.

- **~'name' in Object.prototype~**
= Неверно. Это вопрос к **~Object.prototype~**, а не к **~obj~**.

? Что выведет в консоль этот код?

~~~js
var orphan = Object.create(null)
console.log('toString' in orphan)
~~~

- **~true~**
= Неверно. У «сироты» нет предков, а значит, нет и унаследованного **~toString~**.

+ **~false~**
= Верно! **~Object.create(null)~** создаёт объект без прототипа: цепочка заканчивается на нём самом.

- **~TypeError~**
= Неверно. «Сирота» — всё равно объект, и **~in~** с ним работает.

- **~undefined~**
= Неверно. **~in~** всегда отвечает **~true~** или **~false~**.

? Что выведет в консоль этот код?

~~~js
var guest = { name: 'Ivan' }
console.log(!'email' in guest)
~~~

- **~true~**
= Неверно. Так было бы со скобками: **~!('email' in guest)~**. Без скобок движок сначала вычисляет **~!'email'~**.

+ **~false~**
= Верно! **~!'email'~** даёт **~false~**, и движок спрашивает, есть ли у гостя свойство **~'false'~**. Его нет.

- **~TypeError~**
= Неверно. Ошибки нет: **~guest~** — объект.

- **~'email'~**
= Неверно. И **~!~**, и **~in~** дают логическое значение.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Функция **~getVolume~** берёт громкость из настроек, а если её там нет, ставит 50. Но настройка **~{ volume: 0 }~** — «тишина» — тоже превращается в 50: число 0 в условии превращается в **~false~**. Пусть функция спрашивает, _есть ли_ свойство **~volume~**, а не какое в нём значение.
function getVolume (settings) {
  if (settings.volume) return settings.volume
  return 50
}

console.log(getVolume({ volume: 0 }))
???
? 4 | тишина остаётся тишиной: **~{ volume: 0 }~** даёт 0
getVolume({ volume: 0 }) === 0

? 2 | без настройки громкость — 50
getVolume({}) === 50

? 1 | громкость 80 остаётся 80
getVolume({ volume: 80 }) === 80

? 2 | функция спрашивает через **~in~**
/\bin\s+settings\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ Функция **~hasItem~** должна отвечать, есть ли товар на полке. Но **~hasItem(shelf, 'bread')~** даёт **~false~**, хотя хлеб на полке лежит. Найди ошибку.
var shelf = ['milk', 'bread', 'cheese']

function hasItem (list, item) {
  return item in list
}

console.log(hasItem(shelf, 'bread'))
???
? 3 | хлеб на полке находится
hasItem(shelf, 'bread') === true

? 2 | яиц на полке нет
hasItem(shelf, 'eggs') === false

? 3 | индексы и **~length~** — не товары
hasItem(shelf, 1) === false && hasItem(shelf, 'length') === false
♠♠♠♠
