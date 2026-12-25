# ![ico-30 study] Оператор in⟪The_in_operator⟫

•••• none
Пам’ятаєте «родовід» об’єктів? У кожного об’єкта є свої, особисті властивості, а є спадок: те, що дісталося йому від предків, аж до першопредка **Object.prototype**. Іноді нам не потрібне значення властивості — потрібно лише дізнатися, чи вона взагалі є. Саме для цього існує оператор **_in_**. Він ставить рушію одне запитання: «Чи є в об’єкта властивість з таким ім’ям — у нього самого або в когось із його предків?» І рушій відповідає коротко: **_true_** або **_false_**.
••••

Ви вже знаєте, як запитати лише про особисті властивості: **~hasOwnProperty~** зазирає в сам об’єкт і далі не йде. А оператор **~in~** іде далі: вгору по всьому ланцюжку прототипів, ланка за ланкою, поки не знайде властивість або поки ланцюжок не скінчиться.

Де це знадобиться? Наприклад, коли треба відрізнити «властивості немає» від «властивість є, але в ній лежить ~_undefined_~». Просте читання властивості цього не вміє, а **~in~** — вміє. Про це нижче.

___

Першим операндом оператора **~in~** є _ім’я властивості_ (рядок)

Другий операнд — _об’єкт_, який перевіряють на наявність такої властивості

Оператор **~in~** повертає логічне значення

• **~_true_~**, якщо така властивість в об’єкта є
• **~_false_~**, якщо такої властивості немає

Наявність властивості, вказаної першим операндом, перевіряється по всьому ланцюжку прототипів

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

У цьому прикладі метод **_~valueOf~_** успадкований, проте оператор **~in~** повертає **~_true_~**

А **~hasOwnProperty~** про успадкований **~valueOf~** скаже **~_false_~**: у самому об’єкті його немає.

~~~demo
> sample.hasOwnProperty('type')
< true
> sample.hasOwnProperty('valueOf')
< false
~~~

Ось як рушій шукає відповідь у кожному випадку:

![](illustrations/in-path-ua.svg)

А що відповість «сирота» без предків? Ми вже створювали таких в уроці [Модель успадкування в JS](page/inheritance-model):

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

У «сироти» немає родоводу: ланцюжок закінчується на ньому самому. Успадкованому **~valueOf~** просто нізвідки взятися.

___

## ![ico-25 icon] Властивість є, а значення немає⟪The_property_is_there,_the_value_is_not⟫

Звернутися до властивості, якої немає, — не помилка: рушій просто поверне ~_undefined_~. Але ~_undefined_~ можна й записати у властивість самому. Як тоді відрізнити одне від іншого?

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

Читання властивості в обох випадках відповідає однаково: ~_undefined_~. А **~in~** розрізняє: властивість **~phone~** у гостя є, просто номер телефону ще не записаний. А властивості **~email~** немає зовсім.

![ico-25 warn] Щоб запитати «властивості немає?», візьміть вираз з **~in~** у дужки:

~~~demo
> !('email' in guest)
< true
> !'email' in guest
< false
~~~

Без дужок рушій спершу обчислює **~!'email'~**: непорожній рядок перетворюється на **~_true_~**, а **~!~** дає **~_false_~**. Потім рушій запитує, чи є в гостя властивість з ім’ям **~'false'~**. Такої немає — звідси й **~_false_~**.

___

## ![ico-25 icon] Масиви⟪Arrays⟫

Масив — теж об’єкт, а отже, з ним теж працює оператор **~in~**:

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

У масиву імена властивостей — це індекси. Тому **~in~** перевіряє _індекси_, а не значення: **~0 in arr~** запитує «чи є елемент з індексом 0?». Число рушій перетворює на рядок: **~0 in arr~** — те саме, що **~'0' in arr~**.

~~~demo
> 3 in arr
< false
> 2 in arr
< true
> 'length' in arr
< true
~~~

Значення 3 в масиві **~[1, 2, 3]~** є, а індексу 3 немає: індекси — 0, 1 і 2. А **~length~** — теж властивість масиву.

Пам’ятаєте [«розріджений» масив](page/for-of-for-in)? Тут **~in~** теж відповідає чесно:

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

Довжина масиву — 3, але на місці індексу 1 — «дірка»: елемента там немає зовсім. Читання **~holes[1]~** дає ~_undefined_~, а **~in~** відповідає: такого елемента немає.

___

## ![ico-25 icon] Рядки, числа та логічні значення⟪Strings,_numbers_and_booleans⟫

Рядок, число та логічне значення — примітиви, а не об’єкти. А оператору **~in~** потрібен об’єкт.

Тож їх треба «загорнути» в об’єкт так:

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

або так:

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

![ico-20 warn] Якщо не «загорнути» рядок, число чи логічне значення в об’єкт, то при спробі використати оператор **~in~** рушій повідомить про помилку ![ico-20 err] **^^_TypeError_^^**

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

«Загорнути» в об’єкт можна також ~_null_~ і ~_undefined_~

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

Вийшли звичайні порожні об’єкти: **~valueOf~** дістався їм від **~Object.prototype~**. А без «обгортки» рушій повідомить про помилку:

~~~demo
> 'valueOf' in null
! Uncaught TypeError: Cannot use 'in' operator to search for 'valueOf' in null
~~~

___

## ![ico-25 icon] in і for...in⟪in_and_for...in⟫

Слово **~in~** ви вже зустрічали в циклі **~for...in~**. Цикл перебирає лише [перелічувані](page/native-and-host-objects) властивості, а оператор **~in~** бачить усі: і перелічувані, і неперелічувані.

~~~js
var cat = { name: 'Tom' }
~~~

~~~demo
> for (var key in cat) console.log(key)
< name
> 'toString' in cat
< true
~~~

Цикл показав лише **~name~**: вбудований **~toString~** неперелічуваний, і цикл його пропустив. А **~in~** знайшов його в **~Object.prototype~**.

___

## ![ico-25 hw] Тести⟪Tests⟫

♣♣♣♣
? Що виведе в консоль цей код?

~~~js
console.log('toString' in {})
~~~

+ **~true~**
= Правильно! У порожньому об’єкті **~toString~** немає, але рушій знаходить його в предка — в **~Object.prototype~**.

- **~false~**
= Неправильно. Об’єкт порожній, але **~in~** дивиться й на предків: **~toString~** лежить в **~Object.prototype~**.

- **~undefined~**
= Неправильно. **~in~** завжди відповідає **~true~** або **~false~**.

- **~TypeError~**
= Неправильно. **~{}~** — об’єкт, а з об’єктами **~in~** працює без помилок.

? Що виведе в консоль цей код?

~~~js
var colors = ['red', 'green', 'blue']
console.log('red' in colors)
~~~

- **~true~**
= Неправильно. **~'red'~** — значення, а **~in~** перевіряє імена властивостей, тобто індекси: 0, 1, 2.

+ **~false~**
= Правильно! У масиву немає властивості з ім’ям **~'red'~**: його властивості — індекси 0, 1, 2 і **~length~**.

- **~0~**
= Неправильно. **~in~** не шукає позицію значення, він відповідає лише **~true~** або **~false~**.

- **~TypeError~**
= Неправильно. Масив — об’єкт, помилки не буде.

? Що виведе в консоль цей код?

~~~js
var user = { age: undefined }
console.log('age' in user, user.age)
~~~

- **~false undefined~**
= Неправильно. Властивість **~age~** є, просто в ній лежить **~undefined~**. **~in~** це бачить.

+ **~true undefined~**
= Правильно! Властивість є, а значення немає: **~in~** дає **~true~**, читання дає **~undefined~**.

- **~true true~**
= Неправильно. **~user.age~** читає значення властивості, а це **~undefined~**.

- **~false false~**
= Неправильно. Властивість **~age~** записана в об’єкт, тож **~in~** дасть **~true~**. А читання поверне **~undefined~**, а не **~false~**.

? Що виведе в консоль цей код?

~~~js
console.log('length' in 'hello')
~~~

- **~true~**
= Неправильно. У рядків справді є **~length~**, але **~'hello'~** — примітив, а оператору **~in~** потрібен об’єкт.

- **~5~**
= Неправильно. **~in~** не читає властивість, а відповідає, чи вона є. Але тут він не відповість зовсім: **~'hello'~** — примітив.

+ **~TypeError~**
= Правильно! **~'hello'~** — примітив. Щоб запитати про його властивості, його треба «загорнути»: **~'length' in new String('hello')~**.

- **~false~**
= Неправильно. Рушій не відповість **~false~**: для примітива він повідомить про помилку.

? Який вираз дасть **~true~** лише для власної властивості **~name~** об’єкта **~obj~**?

- **~'name' in obj~**
= Неправильно. **~in~** дивиться й на предків: успадкована властивість теж дасть **~true~**.

+ **~obj.hasOwnProperty('name')~**
= Правильно! **~hasOwnProperty~** зазирає лише в сам об’єкт.

- **~obj.name !== undefined~**
= Неправильно. Читання теж іде по ланцюжку прототипів. А якщо у власній властивості лежить **~undefined~**, вираз дасть **~false~**.

- **~'name' in Object.prototype~**
= Неправильно. Це запитання до **~Object.prototype~**, а не до **~obj~**.

? Що виведе в консоль цей код?

~~~js
var orphan = Object.create(null)
console.log('toString' in orphan)
~~~

- **~true~**
= Неправильно. У «сироти» немає предків, а отже, немає й успадкованого **~toString~**.

+ **~false~**
= Правильно! **~Object.create(null)~** створює об’єкт без прототипу: ланцюжок закінчується на ньому самому.

- **~TypeError~**
= Неправильно. «Сирота» — все одно об’єкт, і **~in~** з ним працює.

- **~undefined~**
= Неправильно. **~in~** завжди відповідає **~true~** або **~false~**.

? Що виведе в консоль цей код?

~~~js
var guest = { name: 'Ivan' }
console.log(!'email' in guest)
~~~

- **~true~**
= Неправильно. Так було б із дужками: **~!('email' in guest)~**. Без дужок рушій спершу обчислює **~!'email'~**.

+ **~false~**
= Правильно! **~!'email'~** дає **~false~**, і рушій запитує, чи є в гостя властивість **~'false'~**. Її немає.

- **~TypeError~**
= Неправильно. Помилки немає: **~guest~** — об’єкт.

- **~'email'~**
= Неправильно. І **~!~**, і **~in~** дають логічне значення.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Функція **~getVolume~** бере гучність із налаштувань, а якщо її там немає, ставить 50. Але налаштування **~{ volume: 0 }~** — «тиша» — теж перетворюється на 50: число 0 в умові перетворюється на **~false~**. Нехай функція запитує, _чи є_ властивість **~volume~**, а не яке в ній значення.
function getVolume (settings) {
  if (settings.volume) return settings.volume
  return 50
}

console.log(getVolume({ volume: 0 }))
???
? 4 | тиша залишається тишею: **~{ volume: 0 }~** дає 0
getVolume({ volume: 0 }) === 0

? 2 | без налаштування гучність — 50
getVolume({}) === 50

? 1 | гучність 80 залишається 80
getVolume({ volume: 80 }) === 80

? 2 | функція запитує через **~in~**
/\bin\s+settings\b/.test(SOURCE)
♠♠♠♠

♠♠♠♠ Функція **~hasItem~** має відповідати, чи є товар на полиці. Але **~hasItem(shelf, 'bread')~** дає **~false~**, хоча хліб на полиці лежить. Знайди помилку.
var shelf = ['milk', 'bread', 'cheese']

function hasItem (list, item) {
  return item in list
}

console.log(hasItem(shelf, 'bread'))
???
? 3 | хліб на полиці знаходиться
hasItem(shelf, 'bread') === true

? 2 | яєць на полиці немає
hasItem(shelf, 'eggs') === false

? 3 | індекси й **~length~** — не товари
hasItem(shelf, 1) === false && hasItem(shelf, 'length') === false
♠♠♠♠
