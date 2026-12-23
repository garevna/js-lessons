# ![ico-30 study] switch⟪switch⟫

The **~_switch_~** operator is used to branch code into several paths depending on the value of the _expression_ passed to it as an operand

~~~js
switch (expression)
~~~

![ico-25 cap]

~~~js
var words

switch (season) {
  case 'Winter':
    words = ['snow', 'Christmas tree', 'ice rink', 'fur coat']
    break
  case 'Spring':
    words = ['dripping icicles', 'swallows', 'snowdrops', 'blooming']
    break
  case 'Summer':
    words = ['heat', 'river', 'holiday', 'summer holidays']
    break
  case 'Autumn':
    words = ['school', 'falling leaves', 'harvest', 'rain']
    break
  default:
    break
}
~~~

______________

## ![ico-25 icon] How the engine executes switch⟪How_the_engine_executes_switch⟫

When the engine meets **~_switch_~**, it does the following:

•••• none
1. It evaluates the _expression_ in the parentheses. This happens once.
2. It goes down the **_case_** labels from top to bottom and compares that value with the value of each label, the same way the **===** operator does.
3. Having found a match, it stops comparing and executes the code from that label down, line by line.
4. Having met **_break_**, it leaves the **_switch_**.
5. If no label has matched, it goes to **default**. If there is no **default** either, the engine simply leaves the **_switch_**.
••••

![ico-25 warn] The comparison is strict: the engine does not convert types. To it, the string **~'2'~** and the number **~2~** are different values:

~~~demo
> var x = '2'
< undefined
> switch (x) {
>   case 2:
>     console.log('number')
>     break
>   case '2':
>     console.log('string')
>     break
>   default:
>     console.log('default')
> }
< string
< undefined
~~~

______________

## ![ico-25 icon] Several labels in a row⟪Several_labels_in_a_row⟫

When several values call for the same action, the **~_case_~** labels are put one after another:

~~~js
var season

switch (month) {
  case 12:
  case 1:
  case 2:
    season = 'Winter'
    break
  case 3:
  case 4:
  case 5:
    season = 'Spring'
    break
  case 6:
  case 7:
  case 8:
    season = 'Summer'
    break
  case 9:
  case 10:
  case 11:
    season = 'Autumn'
    break
  default:
    season = '???'
}
~~~

Suppose **~case 12~** has matched. The engine starts executing the code from there down and reaches the assignment. The labels **~case 1~** and **~case 2~** stand in its way, but it no longer compares them.

______________

## ![ico-25 icon] What break is for⟪What_break_is_for⟫

A **~_case_~** label only shows the engine where to start. Where to stop is said by **~_break_~**. Without it the engine "falls through" into the code of the next branch and executes that as well.

Most often a missing **~_break_~** is a mistake. But sometimes falling through is exactly what is needed. Here is the program of a coffee machine. An espresso is coffee, a latte is coffee with milk, and a cappuccino is coffee with milk and foam:

~~~js
switch (drink) {
  case 'cappuccino':
    foam = true
    break
  case 'latte':
    milk = true
    break
  case 'espresso':
    coffee = true
    break
  default:
    sorry = true
}
~~~

The machine works incorrectly: instead of a cappuccino it pours foam alone. Run it, watch how the engine goes through the code, and take out the needless **~_break_~**s:

{{{switch-coffee-machine.js}}}

![ico-25 warn] If a **~_break_~** is left out on purpose, put a comment in its place. Otherwise whoever reads the code after you will take it for a mistake and "fix" it.

______________

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
var x = '5'

switch (x) {
  case 5:
    console.log('A')
    break
  case '5':
    console.log('B')
    break
  default:
    console.log('C')
}
~~~

- A
= Incorrect. That is what a comparison with type conversion would give, as with **==**. But **switch** compares strictly: **5 === '5'** is **false**.

+ B
= That’s right! The engine passes the number **5** by: the types differ. The second label matches, the string **'5'**.

- A, B
= Incorrect. The engine finds one match. Besides, every branch has a **break**, so it could not get from the first branch into the second.

- C
= Incorrect. The engine goes to **default** only if no label has matched. Here there is **case '5'**.

? What will the console print?

~~~js
switch (2) {
  case 1:
    console.log('A')
  case 2:
    console.log('B')
  case 3:
    console.log('C')
    break
  default:
    console.log('D')
}
~~~

- B
= Incorrect. That would be so if **console.log('B')** were followed by **break**. It is not, and the engine goes on.

- A, B, C
= Incorrect. The label **case 1** did not match, so the engine skips its code. Execution starts at **case 2**.

+ B, C
= That’s right! The engine enters at **case 2**, meets no **break** and falls through into the code of **case 3**. There is a **break** there, and the engine leaves the **switch**.

- B, C, D
= Incorrect. The engine will not get as far as **default**: the **break** in the **case 3** branch stops it.

? What will the console print?

~~~js
switch ('tea') {
  default:
    console.log('A')
  case 'coffee':
    console.log('B')
    break
  case 'milk':
    console.log('C')
}
~~~

- A
= Incorrect. The engine does start from **default**, but there is no **break** there, and it goes on down.

+ A, B
= That’s right! The engine checked all the labels, found no match and went to **default**, wherever it stands. From there it goes down, as from any label, to the first **break**.

- A, B, C
= Incorrect. Before that the engine meets the **break** in the **case 'coffee'** branch and leaves the **switch**.

- Nothing: **default** has to come last
= Incorrect. **default** may stand anywhere. It is written last out of habit: that is clearer to whoever reads the code.

? What will the console print?

~~~js
var mark = NaN

switch (mark) {
  case NaN:
    console.log('A')
    break
  default:
    console.log('B')
}
~~~

- A
= Incorrect. **NaN === NaN** is **false**: **NaN** equals nothing, not even itself. The label **case NaN** never matches.

+ B
= That’s right! The engine compares strictly, and **NaN === NaN** is **false**. The label did not match, and the engine went to **default**.

- A, B
= Incorrect. Even if the first label had matched, the **break** would have stopped the engine.

- An error: **NaN** cannot be written in **case**
= Incorrect. It can, and there will be no error. Such a label is merely useless: it never matches.

? What will the console print?

~~~js
var age = 15

switch (true) {
  case age:
    console.log('A')
    break
  case age < 18:
    console.log('B')
    break
  default:
    console.log('C')
}
~~~

- A
= Incorrect. In an **if** the number **15** would work as **true**, but here the engine compares strictly: **true === 15** is **false**.

+ B
= That’s right! Any expression may follow **case**. The engine evaluates **age < 18**, gets **true**, and **true === true**.

- C
= Incorrect. The label **age < 18** matches: its value is **true**, the same as in the parentheses.

- An error: **case** takes only a number or a string
= Incorrect. Any expression may follow **case**; the engine evaluates it.

? What will the console print?

~~~js
var price

switch ('kiwi') {
  case 'apple':
    price = 10
    break
  case 'orange':
    price = 20
}

console.log(price)
~~~

- 10
= Incorrect. The **case 'apple'** branch was not executed: **'kiwi' === 'apple'** is **false**.

- 20
= Incorrect. The last branch is not a fallback. That takes a **default** label, and there is none here.

+ undefined
= That’s right! No label matched, there is no **default**, and the engine left the **switch** without executing anything. Nothing was assigned to **price**.

- An error: there is no **default**
= Incorrect. The **default** branch is optional. Without it the engine simply leaves the **switch**.

♣♣♣♣

______________

[![ico-30 hw] **Quiz**](quiz/switch)
[![ico-20 link] w3schools](https://www.w3schools.com/js/js_switch.asp)
