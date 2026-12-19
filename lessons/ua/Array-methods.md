# ![ico-30 study] Методи масивів⟪Array_methods⟫

Методів у масиву більше, ніж у рядка, і є одна важлива відмінність: рядок незмінний, а масив — ще й який змінний. Одні методи змінюють сам масив (кажуть, **мутують** його), інші повертають новий масив чи значення і оригінал не чіпають.
Знати, хто з них хто, — половина успіху. Не знати — половина багів. Тому в кожного методу нижче стоїть позначка: ▲▲змінює масив▲▲ або △△не змінює масив△△.

___

## ![ico-25 icon] Додати й прибрати з краю⟪Adding_and_removing_at_the_ends⟫

![](illustrations/array-ends.svg)

### ![ico-20 icon] push • pop⟪push_•_pop⟫

▲▲змінює масив▲▲

**~push~** додає елементи в кінець масиву і повертає його **нову довжину** — не сам масив, на цьому спотикаються всі. **~pop~** знімає останній елемент і повертає його. Працюють як стос тарілок: кладемо зверху, беремо зверху.

~~~demo
> var playlist = ['Intro', 'Hit']
< undefined
> playlist.push('Banger', 'Outro')
< 4
> playlist
< (4) ['Intro', 'Hit', 'Banger', 'Outro']
> playlist.pop()
< 'Outro'
> playlist
< (3) ['Intro', 'Hit', 'Banger']
~~~

___

### ![ico-20 icon] unshift • shift⟪unshift_•_shift⟫

▲▲змінює масив▲▲

Те саме, тільки з початку масиву: **~unshift~** додає елементи на початок і повертає нову довжину, **~shift~** забирає перший елемент. Як черга в кав’ярні: хто прийшов першим, того **~shift~** першим і обслужить.
^^Після цих методів рушій перенумеровує всі інші елементи, тож на величезних масивах вони повільніші за **~push~** і **~pop~**.^^

~~~demo
> var queue = ['Ann', 'Bob']
< undefined
> queue.push('Kate')
< 3
> queue.shift()
< 'Ann'
> queue.unshift('VIP')
< 3
> queue
< (3) ['VIP', 'Bob', 'Kate']
~~~

___

## ![ico-25 icon] Вирізати й вставити⟪Cutting_and_inserting⟫

### ![ico-20 icon] splice⟪splice⟫

▲▲змінює масив▲▲

Швейцарський ніж серед методів: видаляє, вставляє і замінює — усе одним викликом. **~splice(start, deleteCount, ...items)~** означає: починаючи з індексу **~start~**, видалити **~deleteCount~** елементів і вставити на їхнє місце **~items~**. Повертає масив видалених елементів, а сам масив змінює.

![](illustrations/array-splice.svg)

~~~demo
> var todo = ['wake up', 'code', 'scroll memes', 'sleep']
< undefined
> todo.splice(2, 1, 'refactor', 'deploy')
< ['scroll memes']
> todo
< (5) ['wake up', 'code', 'refactor', 'deploy', 'sleep']
> todo.splice(1, 0, 'coffee')
< []
> todo
< (6) ['wake up', 'coffee', 'code', 'refactor', 'deploy', 'sleep']
> todo.splice(-1)
< ['sleep']
~~~

Без елементів для вставки **~splice~** лише видаляє, з нулем у другому аргументі — лише вставляє. Від’ємний **~start~** рахується з кінця, а якщо **~deleteCount~** не вказати, видалиться все до кінця масиву. Так, сон видалено. Дедлайн же.

___

### ![ico-20 icon] slice⟪slice⟫

△△не змінює масив△△

Той самий **~slice~**, що й у рядків: копіює шматок від **~start~** до **~end~** (сам **~end~** не входить) у новий масив. Від’ємні індекси рахуються з кінця. Без аргументів робить копію всього масиву — знадобиться, коли хочеться поекспериментувати, не зіпсувавши оригінал.

~~~demo
> var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
< undefined
> days.slice(1, 3)
< (2) ['Tue', 'Wed']
> days.slice(-2)
< (2) ['Thu', 'Fri']
> days.slice(4, 3)
< []
> var copy = days.slice()
< undefined
> copy === days
< false
> days
< (5) ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
~~~

![ico-20 warn] Не плутайте **~slice~** і **~splice~**: різниця в одну літеру, а наслідки — як у «копіювати» і «вирізати».

___

## ![ico-25 icon] Знайти⟪Finding⟫

### ![ico-20 icon] indexOf • lastIndexOf⟪indexOf_•_lastIndexOf⟫

△△не змінює масив△△

Як у рядків: шукають елемент і повертають його індекс, а не знайшли — **~-1~**. **~lastIndexOf~** шукає з кінця. Порівнюють строго, як **~===~**: рядок **~'10'~** — це не число **~10~**.

~~~demo
> var scores = [10, 20, 10, 30]
< undefined
> scores.indexOf(10)
< 0
> scores.lastIndexOf(10)
< 2
> scores.indexOf('10')
< -1
> scores.indexOf(99)
< -1
~~~

___

### ![ico-20 icon] includes⟪includes⟫

△△не змінює масив△△ ◇◇ES2016◇◇

Відповідь «є чи немає» без мороки з **~-1~**. Порівнює майже як **~===~**, з одним винятком: **~NaN~** він знаходить, а **~indexOf~** — ні (адже **~NaN === NaN~** — це **~false~**, пам’ятаєте?).

~~~demo
> var stack = ['html', 'css', 'js']
< undefined
> stack.includes('js')
< true
> stack.includes('JS')
< false
> [NaN].includes(NaN)
< true
> [NaN].indexOf(NaN)
< -1
~~~

![ico-20 warn] Якщо елементи масиву — об’єкти чи масиви, **~includes~** і **~indexOf~** порівнюють не вміст, а посилання. Два однакові на вигляд масиви — це два різні масиви в пам’яті, тому «такий самий» не знайдеться. Знайдеться лише той самий, на який у вас є посилання.

~~~demo
> var points = [[100, 20], [200, 150]]
< undefined
> points.includes([100, 20])
< false
> var first = points[0]
< undefined
> points.includes(first)
< true
~~~

___

### ![ico-20 icon] at⟪at⟫

△△не змінює масив△△ ◇◇ES2022◇◇

Як у рядків: приймає від’ємні індекси, і **~at(-1)~** — це останній елемент, без жодних **~arr[arr.length - 1]~**. А квадратні дужки з **~-1~** повернуть **~undefined~**: для них **~-1~** — просто ім’я властивості, якої немає.

~~~demo
> var versions = ['v1', 'v2', 'v3']
< undefined
> versions.at(-1)
< 'v3'
> versions.at(0)
< 'v1'
> versions[-1]
< undefined
~~~

___

## ![ico-25 icon] Склеїти й розгладити⟪Joining_and_flattening⟫

### ![ico-20 icon] concat⟪concat⟫

△△не змінює масив△△

Склеює масиви (і окремі значення) в новий масив, вихідні не чіпає. Масив, переданий аргументом, він розкладає на елементи, але лише на один рівень: масив усередині масиву так і лишиться масивом.

~~~demo
> var frontend = ['html', 'css']
< undefined
> var backend = ['node', 'sql']
< undefined
> frontend.concat(backend, 'git')
< (5) ['html', 'css', 'node', 'sql', 'git']
> frontend
< (2) ['html', 'css']
> [1].concat([2, [3]])
< (3) [1, 2, Array(1)]
~~~

___

### ![ico-20 icon] join⟪join⟫

△△не змінює масив△△

Склеює елементи масиву в один рядок через роздільник (за замовчуванням — кома). Це близнюк рядкового **~split~**: **~split~** ріже рядок у масив, **~join~** склеює назад.

~~~demo
> var tags = ['js', 'css', 'html']
< undefined
> tags.join(' | ')
< 'js | css | html'
> tags.join()
< 'js,css,html'
> tags.join('')
< 'jscsshtml'
> 'a-b-c'.split('-').join('+')
< 'a+b+c'
~~~

___

### ![ico-20 icon] flat⟪flat⟫

△△не змінює масив△△ ◇◇ES2019◇◇

Розгладжує вкладені масиви. За замовчуванням — на один рівень, глибину можна передати аргументом, а **~Infinity~** розгладить усе, як праска на максимумі.

~~~demo
> var nested = [1, [2, [3, [4]]]]
< undefined
> nested.flat()
< (3) [1, 2, Array(2)]
> nested.flat(2)
< (4) [1, 2, 3, Array(1)]
> nested.flat(Infinity)
< (4) [1, 2, 3, 4]
~~~

___

## ![ico-25 icon] Перевернути й заповнити⟪Reversing_and_filling⟫

### ![ico-20 icon] reverse⟪reverse⟫

▲▲змінює масив▲▲

Перевертає масив задом наперед — просто на місці, тобто змінює сам масив і його ж повертає. У рядків **~reverse~** немає, але є відомий трюк: розрізати, перевернути, склеїти.

~~~demo
> var countdown = [1, 2, 3]
< undefined
> countdown.reverse()
< (3) [3, 2, 1]
> countdown
< (3) [3, 2, 1]
> 'hello'.split('').reverse().join('')
< 'olleh'
~~~

___

### ![ico-20 icon] fill⟪fill⟫

▲▲змінює масив▲▲ ◇◇ES6 (2015)◇◇

Заливає масив одним значенням — повністю або від **~start~** до **~end~** (не включаючи **~end~**, як завжди).

~~~demo
> var seats = ['free', 'free', 'free', 'free']
< undefined
> seats.fill('taken', 1, 3)
< (4) ['free', 'taken', 'taken', 'free']
> [1, 2, 3].fill(0)
< (3) [0, 0, 0]
~~~

___

## ![ico-25 icon] Копії замість мутацій⟪Copies_instead_of_mutations⟫

### ![ico-20 icon] toReversed • toSpliced • with⟪toReversed_•_toSpliced_•_with⟫

△△не змінює масив△△ ◇◇ES2023◇◇

Мутуючі методи зручні рівно до моменту, коли з’ясовується, що цей самий масив потрібен комусь іще у вихідному вигляді. Тому в них з’явилися «ввічливі» двійники: **~toReversed~** і **~toSpliced~** роблять те саме, що **~reverse~** і **~splice~**, але повертають новий масив, а **~with(index, value)~** — це **~arr[index] = value~**, тільки в копії.

![](illustrations/array-mutate.svg)

~~~demo
> var levels = ['easy', 'normal', 'hard']
< undefined
> levels.toReversed()
< (3) ['hard', 'normal', 'easy']
> levels.with(1, 'nightmare')
< (3) ['easy', 'nightmare', 'hard']
> levels.toSpliced(0, 1)
< (2) ['normal', 'hard']
> levels
< (3) ['easy', 'normal', 'hard']
~~~

___

## ![ico-25 icon] Array.isArray⟪Array.isArray⟫

Це метод не масиву, а самого конструктора **~Array~**. Потрібен він тому, що **~typeof~** на питання про масив чесно відповідає **~'object'~** — і користі з такої відповіді небагато.

~~~demo
> typeof [1, 2, 3]
< 'object'
> Array.isArray([1, 2, 3])
< true
> Array.isArray('not an array')
< false
~~~

___

## ![ico-25 icon] Шпаргалка⟪Cheat_sheet⟫

| ▲▲змінює масив▲▲ | **~push~** **~pop~** **~unshift~** **~shift~** **~splice~** **~reverse~** **~fill~** |
| △△не змінює масив△△ | **~slice~** **~concat~** **~join~** **~flat~** **~indexOf~** **~lastIndexOf~** **~includes~** **~at~** **~toReversed~** **~toSpliced~** **~with~** |

___

## ![ico-25 hw] Тести⟪Tests⟫

♣♣♣♣
? Що виведе консоль?

~~~js
var numbers = [1, 2, 3]
var result = numbers.push(4)

console.log(result)
~~~

- [1, 2, 3, 4]
= Неправильно. Так виглядає сам масив **~numbers~**. А **~push~** повертає його нову довжину.

+ 4
= Правильно! Рушій додав **~4~** у кінець, і масив став довжиною 4. Цю довжину **~push~** і повернув.

- undefined
= Неправильно. **~push~** повертає значення — нову довжину масиву.

- 3
= Неправильно. **~3~** — довжина до виклику. **~push~** повертає довжину після.

? Що виведе консоль?

~~~js
var letters = ['a', 'b', 'c', 'd']
letters.splice(1, 2)

console.log(letters)
~~~

- ['b', 'c']
= Неправильно. **~['b', 'c']~** — це те, що **~splice~** повернув. А в самому масиві лишилися інші елементи.

+ ['a', 'd']
= Правильно! З індексу 1 рушій видалив два елементи, **~b~** і **~c~**. У масиві лишилися **~a~** і **~d~**.

- ['a', 'b', 'c', 'd']
= Неправильно. Це був би **~slice~**. **~splice~** змінює масив.

- ['a', 'c', 'd']
= Неправильно. Другий аргумент — скільки видалити, а не до якого індексу. Видалено два елементи.

? Що виведе консоль?

~~~js
var numbers = [1, 2, 3, 4, 5]
numbers.slice(1, 3)

console.log(numbers.length)
~~~

- 2
= Неправильно. **~2~** — довжина шматка, який повернув **~slice~**. Але його нікуди не зберегли, а сам масив не змінювався.

- 3
= Неправильно. Так було б, якби рушій вирізав два елементи з масиву. **~slice~** лише копіює.

+ 5
= Правильно! **~slice~** не змінює масив: він повернув копію шматка, а в **~numbers~** і далі п’ять елементів.

- undefined
= Неправильно. Масив завжди має **~length~**.

? Що виведе консоль?

~~~js
console.log([1, 2, 3].includes('2'))
~~~

- true
= Неправильно. У масиві число **~2~**, а шукаємо рядок **~'2'~**. **~includes~** типи не зводить.

+ false
= Правильно! Порівняння строге: рядок **~'2'~** не дорівнює числу **~2~**.

- 1
= Неправильно. Індекс повернув би **~indexOf~**, та й то **~-1~**. **~includes~** відповідає **~true~** або **~false~**.

- -1
= Неправильно. **~-1~** — це відповідь **~indexOf~**.

? Що виведе консоль?

~~~js
var nums = [3, 1, 2]
nums.reverse()

console.log(nums)
~~~

- [3, 1, 2]
= Неправильно. **~reverse~** змінює сам масив, навіть якщо результат нікуди не зберігали.

+ [2, 1, 3]
= Правильно! Рушій перевернув масив на місці: останній став першим.

- [1, 2, 3]
= Неправильно. **~reverse~** не сортує, він лише перевертає порядок.

- [3, 2, 1]
= Неправильно. Це масив, відсортований за спаданням. **~reverse~** просто читає його задом наперед: **~2, 1, 3~**.

? Що виведе консоль?

~~~js
console.log(['a', 'b'].join())
~~~

+ a,b
= Правильно! Без аргументу **~join~** ставить між елементами кому.

- a b
= Неправильно. Пробіл з’явився б із **~join(' ')~**. За замовчуванням — кома.

- ab
= Неправильно. Так склеює **~join('')~** з порожнім рядком.

- ['a', 'b']
= Неправильно. **~join~** завжди повертає рядок, а не масив.

? Що виведе консоль?

~~~js
var x = [1, 2, 3]

console.log(x.at(-1) + x[-1])
~~~

- 6
= Неправильно. **~x[-1]~** — не останній елемент, а неіснуюча властивість з іменем **~-1~**.

- 3
= Неправильно. **~x.at(-1)~** справді **~3~**, але до нього додається **~undefined~**.

+ NaN
= Правильно! **~at(-1)~** дає **~3~**, а **~x[-1]~** — **~undefined~**. Число плюс **~undefined~** — це **~NaN~**.

- TypeError
= Неправильно. Звернення до неіснуючої властивості — не помилка, а **~undefined~**.

? Що виведе консоль?

~~~js
console.log([1, [2, [3]]].flat().length)
~~~

- 2
= Неправильно. Це довжина до **~flat~**. Після нього зовнішній рівень розгладжено.

+ 3
= Правильно! **~flat()~** розгладжує один рівень: **~[1, 2, [3]]~**. Три елементи.

- 1
= Неправильно. **~flat~** не склеює елементи в один, він розкладає вкладені масиви.

- 4
= Неправильно. Чотирьох елементів тут немає взагалі, а **~[3]~** без аргументу лишиться масивом.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Функція **~lastThree~** має повернути три останні сповіщення, не чіпаючи сам список. Зараз вона повертає правильні елементи, але після неї в списку **~notifications~** лишається тільки два.
var notifications = ['like', 'comment', 'follow', 'like', 'repost']

function lastThree (list) {
  return list.splice(-3)
}

console.log(lastThree(notifications))
console.log(notifications)
???
? 3 | повертає три останні елементи
lastThree(['a', 'b', 'c', 'd']).join() === 'b,c,d'

? 4 | вихідний список не змінюється
var list = ['a', 'b', 'c', 'd']
lastThree(list)
list.join() === 'a,b,c,d'

? 1 | короткий список повертається цілим
lastThree(['x']).join() === 'x'
♠♠♠♠

♠♠♠♠ Черга до кав’ярні: **~addToQueue~** ставить людину в кінець черги, **~addVip~** — на самий початок, **~serveNext~** обслуговує того, хто стоїть першим, і повертає його ім’я. Зараз усі три функції переплутали кінці масиву.
function addToQueue (line, name) {
  line.unshift(name)
}

function addVip (line, name) {
  line.push(name)
}

function serveNext (line) {
  return line.pop()
}

var queue = []
addToQueue(queue, 'Ann')
addToQueue(queue, 'Bob')
addVip(queue, 'Star')
console.log(queue)
console.log(serveNext(queue))
???
? 3 | звичайні гості стають у кінець по черзі
var line = []
addToQueue(line, 'a')
addToQueue(line, 'b')
line.join() === 'a,b'

? 2 | VIP опиняється першим
var line = ['a', 'b']
addVip(line, 'v')
line.join() === 'v,a,b'

? 3 | обслуговують того, хто стоїть першим
var line = ['v', 'a', 'b']
serveNext(line) === 'v' && line.join() === 'a,b'
♠♠♠♠

♠♠♠♠ Функція **~removeItem~** має видалити зі списку покупок один зазначений товар і повернути список. Зараз вона видаляє зайве, а якщо товару в списку немає, викреслює останній.
function removeItem (list, item) {
  var index = list.indexOf(item)
  list.splice(index)
  return list
}

console.log(removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread'))
???
? 4 | видаляється лише зазначений товар
removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread').join() === 'milk,eggs,cheese'

? 3 | якщо товару немає, список не змінюється
removeItem(['a', 'b'], 'zzz').join() === 'a,b'

? 1 | змінюється той самий список, який передали
var list = ['a', 'b']
removeItem(list, 'a')
list.join() === 'b'
♠♠♠♠

♠♠♠♠ Функція **~isPalindrome~** має відповідати, чи читається слово однаково в обидва боки, причому регістр не важливий: **~'Level'~** — паліндром. Зараз вона завжди відповідає **~false~**.
function isPalindrome (word) {
  return word === word.split('').reverse()
}

console.log(isPalindrome('Level'))
???
? 3 | racecar — паліндром
isPalindrome('racecar') === true

? 3 | регістр не заважає: Level — паліндром
isPalindrome('Level') === true

? 2 | hello — не паліндром
isPalindrome('hello') === false
♠♠♠♠

___

※※※tests quiz/arrayMethods※※※
