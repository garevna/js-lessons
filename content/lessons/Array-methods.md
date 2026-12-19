# ![ico-30 study] {{p1}}

{{intro_1}}
{{intro_2}}

___

## ![ico-25 icon] {{g_ends}}

![](illustrations/array-ends.svg)

### ![ico-20 icon] push • pop

{{mut}}

{{push_1}}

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

### ![ico-20 icon] unshift • shift

{{mut}}

{{shift_1}}
{{shift_2}}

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

## ![ico-25 icon] {{g_cut}}

### ![ico-20 icon] splice

{{mut}}

{{splice_1}}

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

{{splice_2}}

___

### ![ico-20 icon] slice

{{pure}}

{{slice_1}}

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

{{slice_2}}

___

## ![ico-25 icon] {{g_find}}

### ![ico-20 icon] indexOf • lastIndexOf

{{pure}}

{{indexOf_1}}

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

### ![ico-20 icon] includes

{{pure}} ◇◇ES2016◇◇

{{includes_1}}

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

{{includes_2}}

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

### ![ico-20 icon] at

{{pure}} ◇◇ES2022◇◇

{{at_1}}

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

## ![ico-25 icon] {{g_join}}

### ![ico-20 icon] concat

{{pure}}

{{concat_1}}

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

### ![ico-20 icon] join

{{pure}}

{{join_1}}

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

### ![ico-20 icon] flat

{{pure}} ◇◇ES2019◇◇

{{flat_1}}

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

## ![ico-25 icon] {{g_change}}

### ![ico-20 icon] reverse

{{mut}}

{{reverse_1}}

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

### ![ico-20 icon] fill

{{mut}} ◇◇ES6 (2015)◇◇

{{fill_1}}

~~~demo
> var seats = ['free', 'free', 'free', 'free']
< undefined
> seats.fill('taken', 1, 3)
< (4) ['free', 'taken', 'taken', 'free']
> [1, 2, 3].fill(0)
< (3) [0, 0, 0]
~~~

___

## ![ico-25 icon] {{g_copy}}

### ![ico-20 icon] toReversed • toSpliced • with

{{pure}} ◇◇ES2023◇◇

{{copy_1}}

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

## ![ico-25 icon] Array.isArray

{{isArray_1}}

~~~demo
> typeof [1, 2, 3]
< 'object'
> Array.isArray([1, 2, 3])
< true
> Array.isArray('not an array')
< false
~~~

___

## ![ico-25 icon] {{sheet}}

| {{mut}} | **~push~** **~pop~** **~unshift~** **~shift~** **~splice~** **~reverse~** **~fill~** |
| {{pure}} | **~slice~** **~concat~** **~join~** **~flat~** **~indexOf~** **~lastIndexOf~** **~includes~** **~at~** **~toReversed~** **~toSpliced~** **~with~** |

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var numbers = [1, 2, 3]
var result = numbers.push(4)

console.log(result)
~~~

- {{test01Variant1}}
= {{test01Variant1Answer}}

+ {{test01Variant2}}
= {{test01Variant2Answer}}

- {{test01Variant3}}
= {{test01Variant3Answer}}

- {{test01Variant4}}
= {{test01Variant4Answer}}

? {{test02Question}}

~~~js
var letters = ['a', 'b', 'c', 'd']
letters.splice(1, 2)

console.log(letters)
~~~

- {{test02Variant1}}
= {{test02Variant1Answer}}

+ {{test02Variant2}}
= {{test02Variant2Answer}}

- {{test02Variant3}}
= {{test02Variant3Answer}}

- {{test02Variant4}}
= {{test02Variant4Answer}}

? {{test03Question}}

~~~js
var numbers = [1, 2, 3, 4, 5]
numbers.slice(1, 3)

console.log(numbers.length)
~~~

- {{test03Variant1}}
= {{test03Variant1Answer}}

- {{test03Variant2}}
= {{test03Variant2Answer}}

+ {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

~~~js
console.log([1, 2, 3].includes('2'))
~~~

- {{test04Variant1}}
= {{test04Variant1Answer}}

+ {{test04Variant2}}
= {{test04Variant2Answer}}

- {{test04Variant3}}
= {{test04Variant3Answer}}

- {{test04Variant4}}
= {{test04Variant4Answer}}

? {{test05Question}}

~~~js
var nums = [3, 1, 2]
nums.reverse()

console.log(nums)
~~~

- {{test05Variant1}}
= {{test05Variant1Answer}}

+ {{test05Variant2}}
= {{test05Variant2Answer}}

- {{test05Variant3}}
= {{test05Variant3Answer}}

- {{test05Variant4}}
= {{test05Variant4Answer}}

? {{test06Question}}

~~~js
console.log(['a', 'b'].join())
~~~

+ {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

~~~js
var x = [1, 2, 3]

console.log(x.at(-1) + x[-1])
~~~

- {{test07Variant1}}
= {{test07Variant1Answer}}

- {{test07Variant2}}
= {{test07Variant2Answer}}

+ {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}

? {{test08Question}}

~~~js
console.log([1, [2, [3]]].flat().length)
~~~

- {{test08Variant1}}
= {{test08Variant1Answer}}

+ {{test08Variant2}}
= {{test08Variant2Answer}}

- {{test08Variant3}}
= {{test08Variant3Answer}}

- {{test08Variant4}}
= {{test08Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
var notifications = ['like', 'comment', 'follow', 'like', 'repost']

function lastThree (list) {
  return list.splice(-3)
}

console.log(lastThree(notifications))
console.log(notifications)
???
? 3 | {{quest01Check1}}
lastThree(['a', 'b', 'c', 'd']).join() === 'b,c,d'

? 4 | {{quest01Check2}}
var list = ['a', 'b', 'c', 'd']
lastThree(list)
list.join() === 'a,b,c,d'

? 1 | {{quest01Check3}}
lastThree(['x']).join() === 'x'
♠♠♠♠

♠♠♠♠ {{quest02Task}}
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
? 3 | {{quest02Check1}}
var line = []
addToQueue(line, 'a')
addToQueue(line, 'b')
line.join() === 'a,b'

? 2 | {{quest02Check2}}
var line = ['a', 'b']
addVip(line, 'v')
line.join() === 'v,a,b'

? 3 | {{quest02Check3}}
var line = ['v', 'a', 'b']
serveNext(line) === 'v' && line.join() === 'a,b'
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function removeItem (list, item) {
  var index = list.indexOf(item)
  list.splice(index)
  return list
}

console.log(removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread'))
???
? 4 | {{quest03Check1}}
removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread').join() === 'milk,eggs,cheese'

? 3 | {{quest03Check2}}
removeItem(['a', 'b'], 'zzz').join() === 'a,b'

? 1 | {{quest03Check3}}
var list = ['a', 'b']
removeItem(list, 'a')
list.join() === 'b'
♠♠♠♠

♠♠♠♠ {{quest04Task}}
function isPalindrome (word) {
  return word === word.split('').reverse()
}

console.log(isPalindrome('Level'))
???
? 3 | {{quest04Check1}}
isPalindrome('racecar') === true

? 3 | {{quest04Check2}}
isPalindrome('Level') === true

? 2 | {{quest04Check3}}
isPalindrome('hello') === false
♠♠♠♠

___

※※※tests ⟦f10⟧※※※
