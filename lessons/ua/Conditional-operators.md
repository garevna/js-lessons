# ![ico-30 icon] Умовні оператори⟪Conditional_operators⟫

Сама назва «умовні оператори» вже вказує на те, що вони відрізняються від усіх інших операторів тим, що в них є певна **умова**.

•••• none
Умови часто зустрічаються в нашому повсякденному житті.
«Ти підеш у кіно за умови, що виконаєш домашнє завдання».
Очевидно, що ця фраза передбачає два варіанти: або я піду в кіно, або ні.
І вибір одного з цих двох варіантів залежить від виконання або невиконання умови: виконання домашнього завдання.
••••

Очевидно, ми зіткнулися з [►►►**розгалуженням**►►►](page/Block-diagram#Branching).

Звичайна [►►►послідовність►►►](page/Block-diagram#Sequence) виконання коду відповідає порядку виконання команд:

~~~js
var x = 5            // буде виконана першою
var y = 11           // буде виконана другою
var z = x * y + 5    // буде виконана третьою
~~~

Умовний оператор забезпечує можливість розгалуження скрипта залежно від виконання певної умови.

___

## ![ico-25 icon] Оператор if⟪The_if_statement⟫

~~~js
Якщо (домашнє завдання виконано) {
  йдемо в кіно
} в іншому випадку {
  залишаємося вдома і робимо домашнє завдання
}
~~~

Яке б вираження ви не помістили в круглі дужки, движок обчислить його значення і приведе його до типу ~boolean~, тобто в круглих дужках може бути будь-яке синтаксично правильне вираження, але в результаті обчислення значення цього вираження движок отримає або ** ~true~**, або **~_false_~**.

~~~js
Якщо (!!вираз) {
  тоді робимо так
} в іншому випадку {
  робимо щось інше
}
~~~

Залишилося замінити **~Якщо~** на **~_if_~** та **~в іншому випадку~** на **~_else_~**:

Синтаксис:

~~~js
if (!!вираз) {  
  скрипт 1
} else {
  скрипт 2
}
~~~

У цьому записі з’являються дві гілки коду: _~скрипт 1~_ та _~скрипт 2~_. <span class="first-expression">скрипт 1</span> <span class="second-expression">скрипт 2</span>

Яка гілка коду буде виконана, залежить від логічного значення виразу в круглих дужках оператора **~_if_~**.

| значення виразу в круглих дужках оператора **~_if_~**<br />після приведення до логічного типу **~boolean~**       | виконуватиметься   |
| **~_true_~**    | <span class="first-expression">скрипт 1</span> |
| **~_false_~**   | <span class="second-expression">скрипт 2</span> |

^^^[Примітка:]

^^Якщо в тілі умовного оператора **_if_** лише одна операція, фігурні дужки можна опустити:^^

~~~js
if (i % 2 === 0) console.log(i)

if (i % 2 !== 0) continue
~~~

^^**%** — операція обчислення залишку від ділення^^

^^^

___

◘◘![ico-25 cap] Приклад 1◘◘

~~~js
if (typeof x === 'number') {
  var z = x * 5
  var y = x / 10 - 3
}
else {
  var z = 0
  var y = 0
}
~~~

^^Тут код розгалужується: перша «гілка» коду буде виконана тоді, коли змінна **~ x ~** буде числом.^^

^^У цьому випадку змінній **~ z ~** буде присвоєно значення ~x * 5~,<br />а змінній **~ y ~** — значення виразу ~x / 10 - 3~.^^

^^В іншому випадку (коли **~ x ~** не є числом) змінні **~ z ~** та **~ y ~** отримають значення **0**.^^

___

## ![ico-25 icon] Тернарний оператор⟪The_ternary_operator⟫

Синтаксис:

<span class="condition-expression">Умова</span><span class="ternary-sign">?</span><span class="first-expression">вираз 1</span><span class="ternary-sign">:</span><span class="second-expression">вираз 2</span>

Все правильно

Помилка

![ico-20 warn] Символи **?** та **:** є невід’ємною частиною конструкції тернарного оператора.

Обчислюється значення ~умови~ і приводиться до логічного типу.

| <span class="condition-expression">Умова</span> |  тернарний оператор обчислює та повертає значення                                                       |
| **~_true_~**                                                     | <span class="first-expression">вираз 1</span>  |
| **~_false_~**                                                    | <span class="second-expression">вираз 2</span> |



___

◘◘![ico-25 cap] **1**◘◘

~~~js
var meet = source === 'fruit' ? 'apple' : 'mashroom'
~~~

Тут перший операнд тернарного оператора (умова) є логічним виразом: ~sourse === 'fruit'~.

Змінна **~source~** або дорівнює ~'fruit'~, або ні. Якщо змінна **~source~** є рядком і має значення ~'fruit'~, то ця умова прийме значення **~_true_~**, і змінній **~meet~** буде присвоєно значення 'apple'.

В іншому випадку змінній **~meet~** буде присвоєно значення 'mashroom'.

~~~demo
> var source = 'fruit'
< undefined
> var meet = source === 'fruit' ? 'apple' : 'mashroom'
< undefined
> meet
< 'apple'
> source = null
< null
> meet = source === 'fruit' ? 'apple' : 'mashroom'
< 'mashroom'
~~~

___

◘◘![ico-25 cap] **2**◘◘

~~~js
var result = expresion ? 'Все правильно' : 'Помилка'
~~~

Якщо ~Boolean(expresion)~ має значення **~_true_~**, то значенням змінної **~result~** буде рядок **~"Все правильно"~**.

В іншому випадку значенням змінної **~result~** буде рядок **~"Помилка"~**.

Наприклад, у наступному випадку **~result~** отримає значення **~"Все правильно"~**:

~~~js
var expresion = 'Google'
var result = expresion ? 'Все правильно' : 'Помилка'
~~~

а в цьому випадку **~result~** отримає значення  **~"Помилка"~**:

~~~js
var expresion = null
var result = expresion ? 'Все правильно' : 'Помилка'
~~~

~~~demo
> var x = 8
< undefined
> var expresion = x > 5
< undefined
> var result = expresion ? 'Все правильно' : 'Помилка'
< undefined
> meet
< 'Все правильно'
> expresion = x < 5
< false
> result = expresion ? 'Все правильно' : 'Помилка'
< 'Помилка'
~~~

___

◘◘![ico-25 cap] **3**◘◘

~~~js
var angle = Math.PI / 2

console.log(angle < Math.PI ? Math.sin(angle) : Math.cos(angle))
~~~

У цьому прикладі ми використали вбудовану бібліотеку [%%%**~Math~**%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math), а точніше — константу **~Math.PI~** (це 180° у радіанах), функції **~Math.sin~** (синус кута) та **~Math.cos~** (косинус кута).

___

[![ico-20 link] MDN](external/mdn-expressions-operators)
[![ico-20 link] w3schools](external/w3-if-else)

___

## ![ico-25 hw] Тести⟪Tests⟫

◘◘ ![ico-20 hw] **1** ◘◘

~~~js
if (a > b) {
  console.log(a - b)
}
else {
  console.log(a + b)
}
~~~

Що з'явиться у консолі, якщо:

~~~tests
→→→ a = 5, b = 7 | 5, 7, -2, 12 | 12 →→→
→→→ a = 5, b = -7 | 5, -7, -2, 12 | 12 →→→
→→→ a = 4, b = null | 4, null, undefined, 0, NaN | 4 →→→
→→→ a = null, b = -7 | null, undefined, -7, 7, NaN | 7 →→→
→→→ a = 8, b = undefined | null, undefined, 8, NaN | NaN →→→
→→→ a = true, b = false | true, false, 1, 0, NaN | 1 →→→
→→→ a = false, b = true | true, false, 1, -1, NaN | 1 →→→
→→→ a = null, b = false | true, false, 1, 0, NaN | 0 →→→
→→→ a = 4, b = true | true, 4, 5, 3, NaN | 3 →→→
~~~

◘◘ ![ico-20 hw] **2** ◘◘

~~~js
if (userName) {
  console.log('Ім`я користувача: ' + userName)
} else {
  console.log('Користувач не зареєстрований')
}
~~~

Що з'явиться у консолі, якщо:

~~~tests
→→→ userName === undefined | 'Ім`я користувача: undefined', 'Ім`я користувача:', 'Користувач не зареєстрований', undefined | Користувач не зареєстрований →→→
→→→ userName === null | 'Ім`я користувача: null', 'Ім`я користувача:', 'Користувач не зареєстрований', undefined | Користувач не зареєстрований →→→
→→→ username === 'Robert' | 'Ім`я користувача: Robert', 'Користувач не зареєстрований', undefined | Ім`я користувача: Robert →→→
~~~

◘◘ ![ico-20 hw] **3** ◘◘

~~~js
var c = a > b ? a - b : a + b
~~~

Що з'явиться у консолі, якщо:

~~~tests
→→→ var a = false, b = true | NaN, true, false, 2, 1, -1, 0 | 1 →→→
→→→ var a = true, b = false | NaN, true, false, 2, 1, -1, 0 | 1 →→→
→→→ var a = true, b = true  | NaN, true, false, 2, 1, -1, 0 | 2 →→→
→→→ var a = -true, b = null | NaN, true, false, 2, 1, -1, 0 | -1 →→→
→→→ var a = Infinity, b = Infinity | NaN, 0, 1, -1, Infinity | Infinity →→→
→→→ var a = '$', b = 5 | NaN, 0, 5, -5, '$5' | $5 →→→
→→→ var a = 'welcome ', b = typeof a | NaN, 'welcome', 'welcome string' | NaN →→→
→→→ var a = 'hello ', b = typeof a | NaN, 'hello', 'string', 'number', 'hello string' | hello string →→→
~~~
