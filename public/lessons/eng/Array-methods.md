# ![ico-30 study] Array methods⟪Array_methods⟫

An array has more methods than a string, and there is one important difference: a string is immutable, while an array very much is not. Some methods change the array itself (they **mutate** it, as people say); others return a new array or a value and leave the original alone.
Knowing which is which is half the battle. Not knowing is half the bugs. So every method below carries a label: ▲▲changes the array▲▲ or △△leaves the array alone△△.

___

## ![ico-25 icon] Adding and removing at the ends⟪Adding_and_removing_at_the_ends⟫

![](illustrations/array-ends.svg)

### ![ico-20 icon] push • pop⟪push_•_pop⟫

▲▲changes the array▲▲

**~push~** adds elements to the end of an array and returns its **new length** — not the array itself, everyone trips over this. **~pop~** takes off the last element and returns it. They work like a stack of plates: put on top, take from the top.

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

▲▲changes the array▲▲

The same thing, only at the start of the array: **~unshift~** adds elements to the start and returns the new length, **~shift~** takes the first element. Like a queue in a coffee shop: whoever came first gets served first by **~shift~**.
^^After these methods the engine renumbers all the other elements, so on huge arrays they are slower than **~push~** and **~pop~**.^^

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

## ![ico-25 icon] Cutting and inserting⟪Cutting_and_inserting⟫

### ![ico-20 icon] splice⟪splice⟫

▲▲changes the array▲▲

The Swiss army knife among methods: it removes, inserts and replaces — all in one call. **~splice(start, deleteCount, ...items)~** means: starting at index **~start~**, remove **~deleteCount~** elements and insert **~items~** in their place. It returns an array of the removed elements and changes the array itself.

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

With nothing to insert, **~splice~** only removes; with zero as the second argument, it only inserts. A negative **~start~** counts from the end, and if you leave out **~deleteCount~**, everything to the end of the array is removed. Yes, sleep has been removed. Deadline, you know.

___

### ![ico-20 icon] slice⟪slice⟫

△△leaves the array alone△△

The very same **~slice~** as strings have: it copies a piece from **~start~** to **~end~** (**~end~** itself not included) into a new array. Negative indexes count from the end. With no arguments it copies the whole array — handy when you want to experiment without ruining the original.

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

![ico-20 warn] Don’t mix up **~slice~** and **~splice~**: one letter apart, and the consequences differ like “copy” and “cut”.

___

## ![ico-25 icon] Finding⟪Finding⟫

### ![ico-20 icon] indexOf • lastIndexOf⟪indexOf_•_lastIndexOf⟫

△△leaves the array alone△△

Just like with strings: they look for an element and return its index, or **~-1~** if it isn’t there. **~lastIndexOf~** searches from the end. They compare strictly, like **~===~**: the string **~'10'~** is not the number **~10~**.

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

△△leaves the array alone△△ ◇◇ES2016◇◇

An “is it there or not” answer without fiddling with **~-1~**. It compares almost like **~===~**, with one exception: it finds **~NaN~**, and **~indexOf~** doesn’t (because **~NaN === NaN~** is **~false~**, remember?).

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

![ico-20 warn] If the elements of an array are objects or arrays, **~includes~** and **~indexOf~** compare references, not contents. Two arrays that look the same are two different arrays in memory, so “the same one” won’t be found. Only the very one you hold a reference to will.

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

△△leaves the array alone△△ ◇◇ES2022◇◇

Just like with strings: it takes negative indexes, and **~at(-1)~** is the last element, no **~arr[arr.length - 1]~** needed. Square brackets with **~-1~** give **~undefined~**: to them, **~-1~** is just the name of a property that doesn’t exist.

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

## ![ico-25 icon] Joining and flattening⟪Joining_and_flattening⟫

### ![ico-20 icon] concat⟪concat⟫

△△leaves the array alone△△

It glues arrays (and single values) into a new array and leaves the originals alone. An array passed as an argument is spread into its elements, but only one level deep: an array inside an array stays an array.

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

△△leaves the array alone△△

It glues the elements of an array into one string with a separator (a comma by default). It is the twin of the string method **~split~**: **~split~** cuts a string into an array, **~join~** glues it back.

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

△△leaves the array alone△△ ◇◇ES2019◇◇

It flattens nested arrays. One level by default; you can pass the depth as an argument, and **~Infinity~** flattens everything, like an iron on full power.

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

## ![ico-25 icon] Reversing and filling⟪Reversing_and_filling⟫

### ![ico-20 icon] reverse⟪reverse⟫

▲▲changes the array▲▲

It turns an array back to front — right in place, which means it changes the array itself and returns that same array. Strings have no **~reverse~**, but there is a well-known trick: cut, reverse, glue.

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

▲▲changes the array▲▲ ◇◇ES6 (2015)◇◇

It floods an array with one value — the whole of it, or from **~start~** to **~end~** (**~end~** not included, as usual).

~~~demo
> var seats = ['free', 'free', 'free', 'free']
< undefined
> seats.fill('taken', 1, 3)
< (4) ['free', 'taken', 'taken', 'free']
> [1, 2, 3].fill(0)
< (3) [0, 0, 0]
~~~

___

## ![ico-25 icon] Copies instead of mutations⟪Copies_instead_of_mutations⟫

### ![ico-20 icon] toReversed • toSpliced • with⟪toReversed_•_toSpliced_•_with⟫

△△leaves the array alone△△ ◇◇ES2023◇◇

Mutating methods are handy right up to the moment it turns out someone else needs the same array as it was. So they got “polite” twins: **~toReversed~** and **~toSpliced~** do the same as **~reverse~** and **~splice~** but return a new array, and **~with(index, value)~** is **~arr[index] = value~**, only in a copy.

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

This is a method of the **~Array~** constructor itself, not of an array. You need it because **~typeof~**, asked about an array, honestly answers **~'object'~** — which doesn’t help much.

~~~demo
> typeof [1, 2, 3]
< 'object'
> Array.isArray([1, 2, 3])
< true
> Array.isArray('not an array')
< false
~~~

___

## ![ico-25 icon] Cheat sheet⟪Cheat_sheet⟫

| ▲▲changes the array▲▲ | **~push~** **~pop~** **~unshift~** **~shift~** **~splice~** **~reverse~** **~fill~** |
| △△leaves the array alone△△ | **~slice~** **~concat~** **~join~** **~flat~** **~indexOf~** **~lastIndexOf~** **~includes~** **~at~** **~toReversed~** **~toSpliced~** **~with~** |

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
var numbers = [1, 2, 3]
var result = numbers.push(4)

console.log(result)
~~~

- [1, 2, 3, 4]
= Incorrect. That is what the array **~numbers~** itself looks like. But **~push~** returns its new length.

+ 4
= That’s right! The engine added **~4~** to the end, and the array’s length became 4. That length is what **~push~** returned.

- undefined
= Incorrect. **~push~** does return a value — the new length of the array.

- 3
= Incorrect. **~3~** is the length before the call. **~push~** returns the length after it.

? What will the console print?

~~~js
var letters = ['a', 'b', 'c', 'd']
letters.splice(1, 2)

console.log(letters)
~~~

- ['b', 'c']
= Incorrect. **~['b', 'c']~** is what **~splice~** returned. Different elements are left in the array itself.

+ ['a', 'd']
= That’s right! Starting at index 1, the engine removed two elements, **~b~** and **~c~**. **~a~** and **~d~** are left in the array.

- ['a', 'b', 'c', 'd']
= Incorrect. That would be **~slice~**. **~splice~** changes the array.

- ['a', 'c', 'd']
= Incorrect. The second argument is how many to remove, not up to which index. Two elements were removed.

? What will the console print?

~~~js
var numbers = [1, 2, 3, 4, 5]
numbers.slice(1, 3)

console.log(numbers.length)
~~~

- 2
= Incorrect. **~2~** is the length of the piece **~slice~** returned. But nobody kept it, and the array itself did not change.

- 3
= Incorrect. That would be so if the engine cut two elements out of the array. **~slice~** only copies.

+ 5
= That’s right! **~slice~** does not change the array: it returned a copy of a piece, and **~numbers~** still has five elements.

- undefined
= Incorrect. An array always has a **~length~**.

? What will the console print?

~~~js
console.log([1, 2, 3].includes('2'))
~~~

- true
= Incorrect. The array holds the number **~2~**, and we look for the string **~'2'~**. **~includes~** does not convert types.

+ false
= That’s right! The comparison is strict: the string **~'2'~** is not equal to the number **~2~**.

- 1
= Incorrect. **~indexOf~** would return an index, and even then **~-1~**. **~includes~** answers **~true~** or **~false~**.

- -1
= Incorrect. **~-1~** is what **~indexOf~** answers.

? What will the console print?

~~~js
var nums = [3, 1, 2]
nums.reverse()

console.log(nums)
~~~

- [3, 1, 2]
= Incorrect. **~reverse~** changes the array itself, even if the result was not saved anywhere.

+ [2, 1, 3]
= That’s right! The engine reversed the array in place: the last became the first.

- [1, 2, 3]
= Incorrect. **~reverse~** does not sort, it only reverses the order.

- [3, 2, 1]
= Incorrect. That is the array sorted in descending order. **~reverse~** just reads it back to front: **~2, 1, 3~**.

? What will the console print?

~~~js
console.log(['a', 'b'].join())
~~~

+ a,b
= That’s right! With no argument, **~join~** puts a comma between the elements.

- a b
= Incorrect. A space would appear with **~join(' ')~**. The default is a comma.

- ab
= Incorrect. That is how **~join('')~** with an empty string glues.

- ['a', 'b']
= Incorrect. **~join~** always returns a string, not an array.

? What will the console print?

~~~js
var x = [1, 2, 3]

console.log(x.at(-1) + x[-1])
~~~

- 6
= Incorrect. **~x[-1]~** is not the last element but a non-existent property named **~-1~**.

- 3
= Incorrect. **~x.at(-1)~** is indeed **~3~**, but **~undefined~** gets added to it.

+ NaN
= That’s right! **~at(-1)~** gives **~3~**, and **~x[-1]~** gives **~undefined~**. A number plus **~undefined~** is **~NaN~**.

- TypeError
= Incorrect. Reading a property that doesn’t exist is not an error; it gives **~undefined~**.

? What will the console print?

~~~js
console.log([1, [2, [3]]].flat().length)
~~~

- 2
= Incorrect. That is the length before **~flat~**. After it, the outer level is flattened.

+ 3
= That’s right! **~flat()~** flattens one level: **~[1, 2, [3]]~**. Three elements.

- 1
= Incorrect. **~flat~** does not merge the elements into one; it unpacks the nested arrays.

- 4
= Incorrect. There are no four elements here at all, and without an argument **~[3]~** stays an array.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The function **~lastThree~** should return the last three notifications without touching the list itself. Right now it returns the right elements, but afterwards only two are left in **~notifications~**.
var notifications = ['like', 'comment', 'follow', 'like', 'repost']

function lastThree (list) {
  return list.splice(-3)
}

console.log(lastThree(notifications))
console.log(notifications)
???
? 3 | returns the last three elements
lastThree(['a', 'b', 'c', 'd']).join() === 'b,c,d'

? 4 | the original list does not change
var list = ['a', 'b', 'c', 'd']
lastThree(list)
list.join() === 'a,b,c,d'

? 1 | a short list comes back whole
lastThree(['x']).join() === 'x'
♠♠♠♠

♠♠♠♠ A coffee shop queue: **~addToQueue~** puts a person at the end of the queue, **~addVip~** at the very front, and **~serveNext~** serves whoever is first and returns their name. Right now all three functions have mixed up the ends of the array.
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
? 3 | regular guests line up at the end in order
var line = []
addToQueue(line, 'a')
addToQueue(line, 'b')
line.join() === 'a,b'

? 2 | the VIP ends up first
var line = ['a', 'b']
addVip(line, 'v')
line.join() === 'v,a,b'

? 3 | whoever is first gets served
var line = ['v', 'a', 'b']
serveNext(line) === 'v' && line.join() === 'a,b'
♠♠♠♠

♠♠♠♠ The function **~removeItem~** should remove one given item from the shopping list and return the list. Right now it removes too much, and if the item isn’t on the list, it crosses out the last one.
function removeItem (list, item) {
  var index = list.indexOf(item)
  list.splice(index)
  return list
}

console.log(removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread'))
???
? 4 | only the given item is removed
removeItem(['milk', 'bread', 'eggs', 'cheese'], 'bread').join() === 'milk,eggs,cheese'

? 3 | if the item is not there, the list stays the same
removeItem(['a', 'b'], 'zzz').join() === 'a,b'

? 1 | it is the very list passed in that changes
var list = ['a', 'b']
removeItem(list, 'a')
list.join() === 'b'
♠♠♠♠

♠♠♠♠ The function **~isPalindrome~** should say whether a word reads the same both ways, regardless of case: **~'Level'~** is a palindrome. Right now it always answers **~false~**.
function isPalindrome (word) {
  return word === word.split('').reverse()
}

console.log(isPalindrome('Level'))
???
? 3 | racecar is a palindrome
isPalindrome('racecar') === true

? 3 | case does not matter: Level is a palindrome
isPalindrome('Level') === true

? 2 | hello is not a palindrome
isPalindrome('hello') === false
♠♠♠♠

___

※※※tests quiz/arrayMethods※※※
