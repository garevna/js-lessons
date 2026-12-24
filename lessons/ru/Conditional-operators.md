# ![ico-30 icon] Условные операторы⟪Conditional_operators⟫

Само название "условные операторы" уже говорит нам о том, что они отличаются от всех остальных операторов тем, что в них будет какое-то **условие**.

•••• none
Условия часто встречаются в нашей повседневной жизни.
"Ты пойдешь в кино при условии, что выполнишь домашнее задание".
Очевидно, что эта фраза предполагает два варианта: либо я пойду в кино, либо нет.
И выбор одного из двух этих вариантов зависит от выполнения или невыполнения условия: выполнение домашнего задания.
••••

Очевидно, мы столкнулись с [►►►**ветвлением**►►►](page/Block-diagram#Branching).

Обычная [►►►последовательность►►►](page/Block-diagram#Sequence) выполнения кода соответствует порядку следования команд:

~~~js
var x = 5            // будет выполнена первой
var y = 11           // будет выполнена второй
var z = x * y + 5    // будет выполнена третьей
~~~

Условный оператор обеспечивает возможность ветвления скрипта в зависимости от выполнения определенного условия.

___

## ![ico-25 icon] Оператор if⟪The_if_statement⟫

~~~js
Если (домашнее задание выполнено) {
  идем в кино
} в противном случае {
  остаемся дома и делаем домашку
}
~~~

Какое бы выражение вы не поместили в круглые скобки, движок вычислит его значение и приведет его к типу ~boolean~, т.е. в круглых скобках может быть любое синтаксически верное выражение, но в результате вычисления значения этого выражения движок получит либо **~_true_~**, либо **~_false_~**.

~~~js
Если (!!выражение) {
  делаем так
} в противном случае {
  делаем что-то другое
}
~~~

Осталось заменить **~Если~** на **~_if_~** и **~в противном случае~** на **~_else_~**:

Синтаксис:

~~~js
if (!!выражение) {  
  скрипт 1
} else {
  скрипт 2
}
~~~

В этой записи появляется две ветки кода: <span class="first-expression">скрипт 1</span> <span class="second-expression">скрипт 2</span>

Какая ветка кода будет выполнена, зависит от логического значения выражения в круглых скобках оператора **~_if_~**.

| значение выражения в круглых скобках оператора **~_if_~**<br />после приведения к логическому типу **~boolean~**       | выполняться будет   |
| **~_true_~**    | <span class="first-expression">скрипт 1</span> |
| **~_false_~**   | <span class="second-expression">скрипт 2</span> |

^^^[Примечание:]

^^Если в теле условного оператора **_if_** всего одна операция, фигурные скобки можно опустить:^^

~~~js
if (i % 2 === 0) console.log(i)

if (i % 2 !== 0) continue
~~~

^^**%** - операция взятия остатка от деления^^

^^^

___

◘◘![ico-25 cap] Пример 1◘◘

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

^^Здесь код разветвляется: первая "ветка" кода будет выполнена тогда, когда переменная **~ x ~** будет числом.^^

^^В этом случае переменной **~ z ~** будет присвоено значение ~x * 5~,<br />а переменной **~ y ~** значение выражения ~x / 10 - 3~^^

^^В противном случае (когда **~ x ~** не является числом) переменные **~ z ~** и **~ y ~** получат значение **0**.^^

___

## ![ico-25 icon] Тернарный оператор⟪The_ternary_operator⟫

Синтаксис:

<span class="condition-expression">Условие</span><span class="ternary-sign">?</span><span class="first-expression">выражение 1</span><span class="ternary-sign">:</span><span class="second-expression">выражение 2</span>

Все правильно

Ошибка

![ico-20 warn] Символы **~?~** и **~:~** являются неотъемлемой частью конструкции тернарного оператора.

Вычисляется значение ~условия~ и приводится к логическому типу.

| <span class="condition-expression">Условие</span> |  тернарный оператор вычисляет и возвращает значение                                                       |
| **~_true_~**                                                     | <span class="first-expression">выражение 1</span>  |
| **~_false_~**                                                    | <span class="second-expression">выражение 2</span> |



___

◘◘![ico-25 cap] **1**◘◘

~~~js
var meet = source === 'fruit' ? 'apple' : 'mashroom'
~~~

Здесь первый операнд тернарного оператора (условие) является логическим выражением: ~sourse === 'fruit'~.

Переменная **~source~** либо равна ~'fruit'~, либо нет. Если переменная **~source~** является строкой и имеет значение ~'fruit'~, то это условие примет значение **~_true_~**, и переменной **~meet~** будет присвоено значение 'apple'

В противном случае переменной **~meet~** будет присвоено значение 'mashroom'.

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
var result = expresion ? 'Все правильно' : 'Ошибка'
~~~

Если Boolean(expresion) имеет значение **~_true_~**, то значением переменной **~result~** будет строка **~"Все правильно"~**.

В противном случае значением переменной **~result~** будет строка **~"Ошибка"~**.

Например, в следующем случае **~result~** получит значение **~"Все правильно"~**:

~~~js
var expresion = 'Google'
var result = expresion ? 'Все правильно' : 'Ошибка'
~~~

а в этом случае **~result~** получит значение  **~"Ошибка"~**:

~~~js
var expresion = null
var result = expresion ? 'Все правильно' : 'Ошибка'
~~~

~~~demo
> var x = 8
< undefined
> var expresion = x > 5
< undefined
> var result = expresion ? 'Все правильно' : 'Ошибка'
< undefined
> meet
< 'Все правильно'
> expresion = x < 5
< false
> result = expresion ? 'Все правильно' : 'Ошибка'
< 'Ошибка'
~~~

___

◘◘![ico-25 cap] **3**◘◘

~~~js
var angle = Math.PI / 2

console.log(angle < Math.PI ? Math.sin(angle) : Math.cos(angle))
~~~

В этом примере мы использовали встроенную библиотеку [%%%**~Math~**%%%](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math), а точнее - константу **~Math.PI~** (это 180° в радианах), функции **~Math.sin~** (синус угла) и **~Math.cos~** (косинус угла).

___

[![ico-20 link] MDN](external/mdn-expressions-operators)
[![ico-20 link] w3schools](external/w3-if-else)

___

## ![ico-25 hw] Тесты⟪Tests⟫

◘◘ ![ico-20 hw] **1** ◘◘

~~~js
if (a > b) {
  console.log(a - b)
}
else {
  console.log(a + b)
}
~~~

Что будет выведено в консоль, если:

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
  console.log('Имя пользователя: ' + userName)
} else {
  console.log('Пользователь не зарегистрирован')
}
~~~

Что будет выведено в консоль, если:

~~~tests
→→→ userName === undefined | 'Имя пользователя: undefined', 'Имя пользователя:', 'Пользователь не зарегистрирован', undefined | Пользователь не зарегистрирован →→→
→→→ userName === null | 'Имя пользователя: null', 'Имя пользователя:', 'Пользователь не зарегистрирован', undefined | Пользователь не зарегистрирован →→→
→→→ username === 'Robert' | 'Имя пользователя: Robert', 'Пользователь не зарегистрирован', undefined | Имя пользователя: Robert →→→
~~~

◘◘ ![ico-20 hw] **3** ◘◘

~~~js
var c = a > b ? a - b : a + b
~~~

Что будет выведено в консоль, если:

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
