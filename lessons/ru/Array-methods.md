# ![ico-30 study] Методы массивов⟪Array_methods⟫

Методов у массива больше, чем у строки, и есть одно важное отличие: строка неизменяема, а массив — очень даже изменяем. Одни методы меняют сам массив (говорят, **мутируют** его), другие возвращают новый массив или значение и оригинал не трогают.
Знать, кто из них кто, — половина успеха. Не знать — половина багов. Поэтому у каждого метода ниже стоит метка: ▲▲меняет массив▲▲ или △△не меняет массив△△.

___

## ![ico-25 icon] Добавить и убрать с краю⟪Adding_and_removing_at_the_ends⟫

![](illustrations/array-ends.svg)

### ![ico-20 icon] push • pop⟪push_•_pop⟫

▲▲меняет массив▲▲

**~push~** добавляет элементы в конец массива и возвращает его **новую длину** — не сам массив, на этом спотыкаются все. **~pop~** снимает последний элемент и возвращает его. Работают как стопка тарелок: кладём сверху, берём сверху.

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

▲▲меняет массив▲▲

То же самое, только с начала массива: **~unshift~** добавляет элементы в начало и возвращает новую длину, **~shift~** забирает первый элемент. Как очередь в кофейне: кто пришёл первым, того **~shift~** первым и обслужит.
^^После этих методов движок перенумеровывает все остальные элементы, так что на огромных массивах они медленнее, чем **~push~** и **~pop~**.^^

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

## ![ico-25 icon] Вырезать и вставить⟪Cutting_and_inserting⟫

### ![ico-20 icon] splice⟪splice⟫

▲▲меняет массив▲▲

Швейцарский нож среди методов: удаляет, вставляет и заменяет — всё одним вызовом. **~splice(start, deleteCount, ...items)~** означает: начиная с индекса **~start~**, удалить **~deleteCount~** элементов и вставить на их место **~items~**. Возвращает массив удалённых элементов, а сам массив меняет.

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

Без элементов для вставки **~splice~** только удаляет, с нулём во втором аргументе — только вставляет. Отрицательный **~start~** считается с конца, а если **~deleteCount~** не указать, удалится всё до конца массива. Да, сон удалён. Дедлайн же.

___

### ![ico-20 icon] slice⟪slice⟫

△△не меняет массив△△

Тот самый **~slice~**, что и у строк: копирует кусок от **~start~** до **~end~** (сам **~end~** не входит) в новый массив. Отрицательные индексы считаются с конца. Без аргументов делает копию всего массива — пригодится, когда хочется поэкспериментировать, не испортив оригинал.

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

![ico-20 warn] Не путайте **~slice~** и **~splice~**: разница в одну букву, а последствия — как у «копировать» и «вырезать».

___

## ![ico-25 icon] Найти⟪Finding⟫

### ![ico-20 icon] indexOf • lastIndexOf⟪indexOf_•_lastIndexOf⟫

△△не меняет массив△△

Как у строк: ищут элемент и возвращают его индекс, а не нашли — **~-1~**. **~lastIndexOf~** ищет с конца. Сравнивают строго, как **~===~**: строка **~'10'~** — это не число **~10~**.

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

△△не меняет массив△△ ◇◇ES2016◇◇

Ответ «есть или нет» без возни с **~-1~**. Сравнивает почти как **~===~**, с одним исключением: **~NaN~** он находит, а **~indexOf~** — нет (ведь **~NaN === NaN~** — это **~false~**, помните?).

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

![ico-20 warn] Если элементы массива — объекты или массивы, **~includes~** и **~indexOf~** сравнивают не содержимое, а ссылки. Два одинаковых на вид массива — это два разных массива в памяти, поэтому «такой же» не найдётся. Найдётся только тот самый, на который у вас есть ссылка.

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

△△не меняет массив△△ ◇◇ES2022◇◇

Как у строк: принимает отрицательные индексы, и **~at(-1)~** — это последний элемент, без всяких **~arr[arr.length - 1]~**. А квадратные скобки с **~-1~** вернут **~undefined~**: для них **~-1~** — просто имя свойства, которого нет.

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

## ![ico-25 icon] Склеить и разгладить⟪Joining_and_flattening⟫

### ![ico-20 icon] concat⟪concat⟫

△△не меняет массив△△

Склеивает массивы (и отдельные значения) в новый массив, исходные не трогает. Массив, переданный аргументом, он раскладывает на элементы, но только на один уровень: массив внутри массива так и останется массивом.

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

△△не меняет массив△△

Склеивает элементы массива в одну строку через разделитель (по умолчанию — запятая). Это близнец строкового **~split~**: **~split~** режет строку в массив, **~join~** склеивает обратно.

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

△△не меняет массив△△ ◇◇ES2019◇◇

Разглаживает вложенные массивы. По умолчанию — на один уровень, глубину можно передать аргументом, а **~Infinity~** разгладит всё, как утюг на максимуме.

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

## ![ico-25 icon] Перевернуть и заполнить⟪Reversing_and_filling⟫

### ![ico-20 icon] reverse⟪reverse⟫

▲▲меняет массив▲▲

Переворачивает массив задом наперёд — прямо на месте, то есть меняет сам массив и его же возвращает. У строк **~reverse~** нет, но есть известный трюк: разрезать, перевернуть, склеить.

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

▲▲меняет массив▲▲ ◇◇ES6 (2015)◇◇

Заливает массив одним значением — целиком или от **~start~** до **~end~** (не включая **~end~**, как обычно).

~~~demo
> var seats = ['free', 'free', 'free', 'free']
< undefined
> seats.fill('taken', 1, 3)
< (4) ['free', 'taken', 'taken', 'free']
> [1, 2, 3].fill(0)
< (3) [0, 0, 0]
~~~

___

## ![ico-25 icon] Копии вместо мутаций⟪Copies_instead_of_mutations⟫

### ![ico-20 icon] toReversed • toSpliced • with⟪toReversed_•_toSpliced_•_with⟫

△△не меняет массив△△ ◇◇ES2023◇◇

Мутирующие методы удобны ровно до момента, когда выясняется, что этот же массив нужен кому-то ещё в исходном виде. Поэтому у них появились «вежливые» двойники: **~toReversed~** и **~toSpliced~** делают то же, что **~reverse~** и **~splice~**, но возвращают новый массив, а **~with(index, value)~** — это **~arr[index] = value~**, только в копии.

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

Это метод не массива, а самого конструктора **~Array~**. Нужен он потому, что **~typeof~** на вопрос о массиве честно отвечает **~'object'~** — и толку от такого ответа немного.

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

| ▲▲меняет массив▲▲ | **~push~** **~pop~** **~unshift~** **~shift~** **~splice~** **~reverse~** **~fill~** |
| △△не меняет массив△△ | **~slice~** **~concat~** **~join~** **~flat~** **~indexOf~** **~lastIndexOf~** **~includes~** **~at~** **~toReversed~** **~toSpliced~** **~with~** |

___

## ![ico-25 hw] Тесты⟪Tests⟫

♣♣♣♣
? Что выведет консоль?

~~~js
var numbers = [1, 2, 3]
var result = numbers.push(4)

console.log(result)
~~~

- [1, 2, 3, 4]
= Неверно. Так выглядит сам массив **~numbers~**. А **~push~** возвращает его новую длину.

+ 4
= Верно! Движок добавил **~4~** в конец, и массив стал длиной 4. Эту длину **~push~** и вернул.

- undefined
= Неверно. **~push~** возвращает значение — новую длину массива.

- 3
= Неверно. **~3~** — длина до вызова. **~push~** возвращает длину после.

? Что выведет консоль?

~~~js
var letters = ['a', 'b', 'c', 'd']
letters.splice(1, 2)

console.log(letters)
~~~

- ['b', 'c']
= Неверно. **~['b', 'c']~** — это то, что **~splice~** вернул. А в самом массиве остались другие элементы.

+ ['a', 'd']
= Верно! С индекса 1 движок удалил два элемента, **~b~** и **~c~**. В массиве остались **~a~** и **~d~**.

- ['a', 'b', 'c', 'd']
= Неверно. Это был бы **~slice~**. **~splice~** меняет массив.

- ['a', 'c', 'd']
= Неверно. Второй аргумент — сколько удалить, а не до какого индекса. Удалено два элемента.

? Что выведет консоль?

~~~js
var numbers = [1, 2, 3, 4, 5]
numbers.slice(1, 3)

console.log(numbers.length)
~~~

- 2
= Неверно. **~2~** — длина куска, который вернул **~slice~**. Но его никуда не сохранили, а сам массив не менялся.

- 3
= Неверно. Так было бы, если бы движок вырезал два элемента из массива. **~slice~** только копирует.

+ 5
= Верно! **~slice~** не меняет массив: он вернул копию куска, а в **~numbers~** по-прежнему пять элементов.

- undefined
= Неверно. У массива всегда есть **~length~**.

? Что выведет консоль?

~~~js
console.log([1, 2, 3].includes('2'))
~~~

- true
= Неверно. В массиве число **~2~**, а ищем строку **~'2'~**. **~includes~** типы не приводит.

+ false
= Верно! Сравнение строгое: строка **~'2'~** не равна числу **~2~**.

- 1
= Неверно. Индекс вернул бы **~indexOf~**, да и то **~-1~**. **~includes~** отвечает **~true~** или **~false~**.

- -1
= Неверно. **~-1~** — это ответ **~indexOf~**.

? Что выведет консоль?

~~~js
var nums = [3, 1, 2]
nums.reverse()

console.log(nums)
~~~

- [3, 1, 2]
= Неверно. **~reverse~** меняет сам массив, даже если результат никуда не сохраняли.

+ [2, 1, 3]
= Верно! Движок перевернул массив на месте: последний стал первым.

- [1, 2, 3]
= Неверно. **~reverse~** не сортирует, он только переворачивает порядок.

- [3, 2, 1]
= Неверно. Это отсортированный по убыванию массив. **~reverse~** просто читает его задом наперёд: **~2, 1, 3~**.

? Что выведет консоль?

~~~js
console.log(['a', 'b'].join())
~~~

+ a,b
= Верно! Без аргумента **~join~** ставит между элементами запятую.

- a b
= Неверно. Пробел появился бы с **~join(' ')~**. По умолчанию — запятая.

- ab
= Неверно. Так склеивает **~join('')~** с пустой строкой.

- ['a', 'b']
= Неверно. **~join~** всегда возвращает строку, а не массив.

? Что выведет консоль?

~~~js
var x = [1, 2, 3]

console.log(x.at(-1) + x[-1])
~~~

- 6
= Неверно. **~x[-1]~** — не последний элемент, а несуществующее свойство с именем **~-1~**.

- 3
= Неверно. **~x.at(-1)~** действительно **~3~**, но к нему прибавляется **~undefined~**.

+ NaN
= Верно! **~at(-1)~** даёт **~3~**, а **~x[-1]~** — **~undefined~**. Число плюс **~undefined~** — это **~NaN~**.

- TypeError
= Неверно. Обращение к несуществующему свойству — не ошибка, а **~undefined~**.

? Что выведет консоль?

~~~js
console.log([1, [2, [3]]].flat().length)
~~~

- 2
= Неверно. Это длина до **~flat~**. После него внешний уровень разглажен.

+ 3
= Верно! **~flat()~** разглаживает один уровень: **~[1, 2, [3]]~**. Три элемента.

- 1
= Неверно. **~flat~** не склеивает элементы в один, он раскладывает вложенные массивы.

- 4
= Неверно. Четырёх элементов здесь нет вовсе, а **~[3]~** без аргумента останется массивом.
♣♣♣♣

___

## ![ico-25 hw] Квест⟪Quest⟫

♠♠♠♠ Функция **~lastThree~** должна вернуть три последних уведомления, не трогая сам список. Сейчас она возвращает правильные элементы, но после неё в списке **~notifications~** остаётся только два.
var notifications = ['like', 'comment', 'follow', 'like', 'repost']

function lastThree (list) {
  return list.splice(-3)
}

console.log(lastThree(notifications))
console.log(notifications)
???
? 3 | возвращает три последних элемента
lastThree(['a', 'b', 'c', 'd']).join() === 'b,c,d'

? 4 | исходный список не меняется
var list = ['a', 'b', 'c', 'd']
lastThree(list)
list.join() === 'a,b,c,d'

? 1 | короткий список возвращается целиком
lastThree(['x']).join() === 'x'
♠♠♠♠

♠♠♠♠ Очередь в кофейню: **~addToQueue~** ставит человека в конец очереди, **~addVip~** — в самое начало, **~serveNext~** обслуживает того, кто стоит первым, и возвращает его имя. Сейчас все три функции перепутали концы массива.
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
? 3 | обычные гости встают в конец по порядку
var line = []
addToQueue(line, 'a')
addToQueue(line, 'b')
line.join() === 'a,b'

? 2 | VIP оказывается первым
var line = ['a', 'b']
addVip(line, 'v')
line.join() === 'v,a,b'

? 3 | обслуживают того, кто стоит первым
var line = ['v', 'a', 'b']
serveNext(line) === 'v' && line.join() === 'a,b'
♠♠♠♠

♠♠♠♠ Функция **~removeItem~** должна удалить из списка покупок один указанный товар и вернуть список. Сейчас она удаляет лишнее, а если товара в списке нет, вычёркивает последний.
function removeItem (list, item) {
  var index = list.indexOf(item)
  list.splice(index)
  return list
}

console.log(removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread'))
???
? 4 | удаляется только указанный товар
removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread').join() === 'milk,eggs,cheese'

? 3 | если товара нет, список не меняется
removeItem(['a', 'b'], 'zzz').join() === 'a,b'

? 1 | меняется тот самый список, который передали
var list = ['a', 'b']
removeItem(list, 'a')
list.join() === 'b'
♠♠♠♠

♠♠♠♠ Функция **~isPalindrome~** должна отвечать, читается ли слово одинаково в обе стороны, причём регистр не важен: **~'Level'~** — палиндром. Сейчас она всегда отвечает **~false~**.
function isPalindrome (word) {
  return word === word.split('').reverse()
}

console.log(isPalindrome('Level'))
???
? 3 | racecar — палиндром
isPalindrome('racecar') === true

? 3 | регистр не мешает: Level — палиндром
isPalindrome('Level') === true

? 2 | hello — не палиндром
isPalindrome('hello') === false
♠♠♠♠

___

※※※tests quiz/arrayMethods※※※
