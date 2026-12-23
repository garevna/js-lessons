# ![ico-30 study] The stack and the heap⟪The_stack_and_the_heap⟫

In the lesson [Global object. Memory](page/global-object-and-memory) we saw that memory is a huge number of cells. The engine splits its memory into two parts: the **stack** and the **heap**. Functions work on the stack; objects live in the heap. Let’s sort out who is where and why: without it, what happens when we call a function makes no sense.

![](illustrations/stack-heap-eng.svg)

___

## ![ico-25 icon] The stack is a stage⟪The_stack_is_a_stage⟫

**The call stack is a stage.** A function can play its part only once it is on stage: to work, you have to get onto the stack. A function is called — it steps onto the stage. It has played its part and handed back the answer with **~_return_~** — it leaves. Everything it took on stage with it, its arguments and variables, leaves with it.

If, in the middle of its part, a function calls another one, the new one steps onto the stage, and the first freezes and waits until the new one is done. The one who leaves the stage is always the one who came on last. Let’s see what it looks like:

◘◘![ico-25 cap] **1**◘◘

~~~js
function greet (name) {
  return 'Hi, ' + name + '!'
}

function welcome (name) {
  var line = greet(name)
  return line + ' Come in.'
}
~~~

~~~demo
> welcome('Ann')
< 'Hi, Ann! Come in.'
~~~

What happens on stage:

| **1** | We call **~welcome('Ann')~** — **~welcome~** steps onto the stage. |
| **2** | In the line **~var line = greet(name)~** it calls **~greet~**. Now **~greet~** is on stage too, and **~welcome~** freezes and waits for the answer. |
| **3** | **~greet~** builds the string, hands back **~'Hi, Ann!'~** with **~_return_~** and leaves the stage: it came on last, so it leaves first. |
| **4** | **~welcome~** comes back to life: it puts the answer into **~line~**, adds **~' Come in.'~**, hands back the finished string and leaves too. The stage is empty. |

### ![ico-20 icon] The stage isn’t endless⟪The_stage_isn’t_endless⟫

The function **~echo~** calls itself by mistake. That one calls itself again, and so on without end. Every new **~echo~** steps onto the stage, and not one can leave: none has finished its part, each is waiting for an answer from the next.

◘◘![ico-25 cap] **2**◘◘

~~~js
function echo () {
  return echo()
}
~~~

~~~demo
> echo()
! RangeError: Maximum call stack size exceeded
~~~

The stage overflows, and the engine stops the show: **^^_RangeError_^^** with the message **~Maximum call stack size exceeded~**. Functions that call themselves can be very useful — the lesson [Recursion](page/recursion) is about them. But such a function must always have a moment when it stops calling itself.

___

## ![ico-25 icon] The heap⟪The_heap⟫

**The heap is where objects live:** arrays, objects, functions. Objects are big, and nobody knows in advance how much room they will need, so they are not brought on stage. A variable holds not the object itself but a **reference** to it.

All **global variables** live in the heap too — of any type: numbers, strings, ~_undefined_~, ~_null_~. The engine keeps them in the global object, and that is an object itself.

And **local variables** — the ones declared inside a function — live on stage. The function comes on — they appear; the function leaves — they are gone with it.

A function is an object too, and it lives in the heap as well. What is inside that object, and why local variables sometimes outlive their function — in the lesson [Function as an object](page/function-object).

___

## ![ico-25 icon] Value and reference⟪Value_and_reference⟫

In the lesson [Data structures](page/data-structures) we said: when you pass on a list of students, you pass not the list itself but a reference to it. Now we can see why: the list is an object, it lives in the heap, and the variable holds only a reference. That is what the **reference data type** is. Let’s compare it with a primitive.

◘◘![ico-25 cap] **3**◘◘

~~~js
var price = 100
var copy = price
~~~

~~~demo
> copy = 200
< 200
> price
< 100
~~~

A primitive is copied whole. **~copy~** got its very own number 100, and whatever we do with it is none of **~price~**’s business.

◘◘![ico-25 cap] **4**◘◘

~~~js
var group = ['Ann', 'Bob']
var sameGroup = group
~~~

~~~demo
> sameGroup.push('Kate')
< 3
> group
< (3) ['Ann', 'Bob', 'Kate']
> group === sameGroup
< true
> [1, 2] === [1, 2]
< false
~~~

An object is not copied — the reference is. **~group~** and **~sameGroup~** lead to one and the same array in the heap: change it through one, and you see it through the other.

That is why comparison works differently too. For objects the **~===~** operator compares not the contents but the references: do they lead to one and the same object? **~group~** and **~sameGroup~** lead to one array — **~_true_~**. But two identical **~[1, 2]~** are two different objects in different places of the heap, and the answer is **~_false_~**.

◘◘![ico-25 cap] **5**◘◘

~~~js
function addStudent (list) {
  list.push('Max')
}

function addOne (number) {
  number = number + 1
}

var group = ['Ann', 'Bob']
var count = 5
~~~

~~~demo
> addStudent(group)
< undefined
> group
< (3) ['Ann', 'Bob', 'Max']
> addOne(count)
< undefined
> count
< 5
~~~

A function gets in its parameter a copy of what we passed. Pass a number — it gets a copy of the number: change it all you like, **~count~** stays 5. Pass an array — it gets a copy of the reference, and the copy leads to the very same array. That is why **~addStudent~** changes our **~group~**.

___

## ![ico-25 icon] The garbage collector⟪The_garbage_collector⟫

Who clears the heap of objects nobody needs any more? The **garbage collector.** Every now and then it walks through the heap and checks: is there at least one reference to this object? If there is, the object is needed and stays. If there is none, nobody can reach the object any more, and the collector removes it.

◘◘![ico-25 cap] **6**◘◘

~~~js
var group = ['Ann', 'Bob']
~~~

~~~demo
> group = null
< null
~~~

The array **~['Ann', 'Bob']~** is still in the heap, but nobody holds a reference to it any more. There is no way to reach it — and on its next round the garbage collector will clear it away. We can’t call the collector ourselves: the engine decides when it comes.

![ico-20 warn] Remember the rule, we will need it again: **while there is a reference to an object, the garbage collector won’t remove it.**

___

## ![ico-25 icon] Cheat sheet⟪Cheat_sheet⟫

| Stack | a stage: only the function on it works; the last to come on is the first to leave |
| Stack overflow | a function calls itself without end — **^^_RangeError_^^** |
| Heap | objects (arrays, objects, functions) and global variables of any type live here |
| Local variables | live on stage while the function works |
| Primitive | is copied whole |
| Object | the reference is copied; **~===~** compares references, not contents |
| Garbage collector | removes from the heap what nothing refers to |

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? Where does a function work until its call is over?

+ on the stack — on stage
= Right! To work, you have to get onto the stack.

- in the heap
= Wrong. The function object itself lives in the heap, but it works on stage — on the stack.

- in the global object
= Wrong. The global object holds global variables; a function works on the stack.

- in the console
= Wrong. The console only shows what we asked it to print.

? What will the console print?

~~~js
var a = [1, 2]
var b = a
b.push(3)
console.log(a.length)
~~~

- 2
= Wrong. **~b~** is not a copy of the array but a copy of the reference to the same array.

+ 3
= Right! **~a~** and **~b~** lead to one array, and **~push~** through **~b~** changed it.

- ~_undefined_~
= Wrong. An array always has a **~length~**.

- **~TypeError~**
= Wrong. There is no error: every array has **~push~**.

? What will the console print?

~~~js
var x = 10
var y = x
y = 20
console.log(x)
~~~

+ 10
= Right! A number is a primitive; **~y~** got its own copy.

- 20
= Wrong. That would happen if **~x~** were an object, but a number is copied whole.

- 30
= Wrong. Nothing is added up here.

- ~_undefined_~
= Wrong. **~x~** holds 10, and nobody changed it.

? What will the console print?

~~~js
console.log([] === [])
~~~

- **_~true~_**
= Wrong. The contents are the same, but these are two different arrays in different places of the heap.

+ **_~false~_**
= Right! **~===~** compares references, and here there are two different ones.

- ~_undefined_~
= Wrong. A comparison always gives **_~true~_** or **_~false~_**.

- **~TypeError~**
= Wrong. Arrays can be compared; there is no error.

? When will the garbage collector remove an object from the heap?

- right after the function has returned its answer
= Wrong. The collector looks not at calls but at references.

+ when not a single reference to the object is left
= Right! While there is a reference, the object is needed.

- when we call it from the console
= Wrong. We can’t call the collector ourselves: the engine decides when it comes.

- never: objects live as long as the page is open
= Wrong. Then memory would soon run out.

♣♣♣♣

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The function **~withVip~** should return a new guest list with **~'VIP'~** at the end and leave the original alone. Right now, after it is called, **~'VIP'~** turns up in the original list as well.
function withVip (guests) {
  var list = guests
  list.push('VIP')
  return list
}

var guests = ['Ann', 'Bob']
var party = withVip(guests)
console.log(guests)
???
? 3 | the original list stays the same
(function () { var g = ['A']; withVip(g); return g.length === 1 })()

? 3 | the new list has **~'VIP'~** at the end
withVip(['A', 'B']).join() === 'A,B,VIP'

? 2 | the function returns a new array, not the original
(function () { var g = ['A']; return withVip(g) !== g })()
♠♠♠♠

♠♠♠♠ The function **~sameOrder~** should answer **_~true~_** if two orders have the same dishes in the same order. Right now it answers **_~false~_** even for identical orders.
function sameOrder (a, b) {
  return a === b
}

console.log(sameOrder(['tea', 'cake'], ['tea', 'cake']))
???
? 3 | identical orders give **_~true~_**
sameOrder(['tea', 'cake'], ['tea', 'cake']) === true

? 3 | different dishes give **_~false~_**
sameOrder(['tea'], ['cake']) === false

? 2 | the same dishes in another order give **_~false~_**
sameOrder(['tea', 'cake'], ['cake', 'tea']) === false
♠♠♠♠

♠♠♠♠ The function **~addPoints~** should add 10 points to the score. But after it is called, **~score~** still holds 5. Make the function return the new score, and store it in **~score~**.
function addPoints (points) {
  points = points + 10
}

var score = 5
addPoints(score)
console.log(score)
???
? 4 | the function returns a score 10 higher
addPoints(5) === 15 && addPoints(0) === 10

? 4 | **~score~** now holds 15
score === 15
♠♠♠♠
