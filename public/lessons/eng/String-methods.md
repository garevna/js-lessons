# ![ico-30 study] String⟪String⟫

String variables are, in essence, a data structure – an ordered sequence of characters.

Each character in the string has a sequence number (starting from 0).

Each symbol has a numerical code.

___

## ![ico-25 icon] String operations⟪String_operations⟫

You can retrieve a character from a string by its index (in this respect, strings are similar to arrays):

~~~demo
> var message = 'We aRe the champions'
< undefined
> message[4]
< 'R'
> message[8]
< 'h'
> message[message.length - 1]
< 's'
~~~

String variables can be combined into a single string using the **^^concatenation^^** of strings (**~+~**):

~~~demo
> var message = 'Hello', user = 'student'
< undefined
> message + ', ' + user
< 'Hello, student'
> var fruit = 'apple', number = 5
< undefined
> 'I have ' + number + ' ' + fruit + 's'
< 'I have 5 apples'
~~~

For this reason, we cannot regard the operator **~+~** as a purely arithmetic operator, as it plays a different role depending on the context.

___

Let’s look at an example where we can use string concatenation to create a message in Morse code. In this code, each character is represented by a combination of dots and dashes:

| Symbol | Code    | Symbol | Code    | Symbol | Code    |
| A      | • −     | J      | • − − − | S      | • • •   |
| B      | − • • • | K      | − • −   | T      | −       |
| C      | − • − • | L      | • − • • | U      | • • −   |
| D      | − • •   | M      | − −     | V      | • • • − |
| E      | •       | N      | − •     | W      | • − −   |
| F      | • • − • | O      | − − −   | X      | − • • − |
| G      | − − •   | P      | • − − • | Y      | − • − − |
| H      | • • • • | Q      | − − • − | Z      | − − • • |
| I      | • •     | R      | • − •   |

Let’s create an object where the keys are characters from the Latin alphabet and the values are Morse code:

~~~~js
var codes = {
  a: '•−',
  b: '−•••',
  c: '−•−•',
  d: '−••',
  e: '•',
  f: '••−•',
  g: '−−•',
  h: '••••',
  i: '••',
  j: '•−−−',
  k: '−•−',
  l: '•−••',
  m: '−−',
  n: '−•',
  o: '−−−',
  p: '•−−•',
  q: '−−•−',
  r: '•−•',
  s: '•••',
  t: '−',
  u: '••−',
  v: '•••−',
  w: '•−−',
  x: '−••−',
  y: '−•−−',
  z: '−−••'
}
~~~~

~~~demo
> var message = 'what is your name'
< undefined
> var toSend = ''
> for (var symbol of message) {
>   var code = symbol === ' ' ? '   ' : codes[symbol]
>   toSend += code + ' '
> }
< '•−− •••• •− −     •• •••     −•−− −−− ••− •−•     −• •− −− • '
~~~

___

## ![ico-25 icon] Methods for working with strings⟪Methods_for_working_with_strings⟫

Strings are primitives. Yet they have the property ~length~ and a whole bunch of methods. How come? When you write **~'hello'.toUpperCase()~**, the engine wraps the string in a **~String~** wrapper object for a moment, calls the method on that object and throws the wrapper away straight after. So all string methods come from **~String~**.

![ico-20 warn] And the main rule of this lesson: strings are **immutable**. No method changes the original string — each one returns a new string. If you want to keep the result, put it in a variable.

~~~demo
> var hero = 'Batman'
< undefined
> hero[0] = 'C'
< 'C'
> hero
< 'Batman'
> hero.toUpperCase()
< 'BATMAN'
> hero
< 'Batman'
~~~

The engine silently ignores the assignment **~hero[0] = 'C'~**, and **~toUpperCase~** returns a new string without touching the old one. Catman is not happening.

___

### ![ico-20 icon] indexOf⟪indexOf⟫

This method allows you to find a substring within a string.
It returns the index of the character at which the substring begins in the string.
![ico-20 warn] If the specified substring is not found in the current string, the ~indexOf()~ method will return **-1**

The second argument tells it which index to start searching from. And yes, **~indexOf~** is case-sensitive: to it, **~'Things'~** and **~'things'~** are two different strings.

~~~demo
> 'My new book'.indexOf('new')
< 3
> var message = 'Things are going quite well'
< undefined
> message.indexOf('quite')
< 17
> message.indexOf('good')
< -1
> message.indexOf('g')
< 4
> message.indexOf('g', 5)
< 11
> message.indexOf('things')
< -1
~~~

___

### ![ico-20 icon] lastIndexOf⟪lastIndexOf⟫

The same **~indexOf~**, only it searches from the end of the string. You need it when the last occurrence is what matters — say, the dot before the extension in a file name like **~final.final.v2.psd~** (everyone has had a file like that, don’t deny it).

~~~demo
> var file = 'final.final.v2.psd'
< undefined
> file.indexOf('.')
< 5
> file.lastIndexOf('.')
< 14
> file.lastIndexOf('?')
< -1
~~~

___

### ![ico-20 icon] includes⟪includes⟫

**^^ES6 (2015)^^**

When you don’t need the index, just an honest “is it there or not”, reach for **~includes~**. It returns **~true~** or **~false~**. People used to write the same thing as **~str.indexOf('x') !== -1~** — it works, but it reads like a spell.
As with **~indexOf~**, case matters.

~~~demo
> var bio = 'Frontend dev, coffee addict, cat person'
< undefined
> bio.includes('coffee')
< true
> bio.includes('Coffee')
< false
> bio.indexOf('coffee') !== -1
< true
~~~

___

### ![ico-20 icon] startsWith • endsWith⟪startsWith_•_endsWith⟫

**^^ES6 (2015)^^**

They check what a string starts and ends with. The answer is **~true~** or **~false~**. Perfect for checks like “is this even a link?” or “is this really a picture and not yet another **~.exe~**?”

~~~demo
> var url = 'https://js-lessons.pp.ua'
< undefined
> url.startsWith('https')
< true
> var avatar = 'cat.png'
< undefined
> avatar.endsWith('.png')
< true
> avatar.endsWith('.exe')
< false
~~~

___

### ![ico-20 icon] charAt • at⟪charAt_•_at⟫

**~charAt~** returns the character at an index — the same as square brackets. The only difference is outside the string: brackets give **~undefined~**, and **~charAt~** gives an empty string.

**~at~** is the new kid (**^^ES2022^^**) and does what brackets can’t: negative indexes. **~at(-1)~** is the last character. Farewell, **~str[str.length - 1]~**, you stayed with us too long.

~~~demo
> var word = 'vibe'
< undefined
> word.charAt(0)
< 'v'
> word[10]
< undefined
> word.charAt(10)
< ''
> word.at(-1)
< 'e'
> word.at(-2)
< 'b'
~~~

___

### ![ico-20 icon] charCodeAt⟪charCodeAt⟫

Remember that every character has a numeric code? **~charCodeAt~** returns it. Note: the digit **~'5'~** in a string is a character with the code 53, not the number 5 at all. How to turn a code back into a character is covered in the lesson [“String.fromCharCode()”](page/String-fromCharCode).

~~~demo
> 'A'.charCodeAt(0)
< 65
> 'a'.charCodeAt(0)
< 97
> '5'.charCodeAt(0)
< 53
> '€'.charCodeAt(0)
< 8364
~~~

___

### ![ico-20 icon] slice⟪slice⟫

Slicing a string. **~slice(start, end)~** cuts out a piece from index **~start~** to index **~end~**, and the character at **~end~** is not included. The original string stays as it was: **~slice~** returns a new one.
Negative indexes count from the end: **~-1~** is the last character. And if you leave out the second argument, the piece goes all the way to the end of the string.

![](illustrations/string-slice.svg)

~~~demo
> var lang = 'JavaScript'
< undefined
> lang.slice(4, 7)
< 'Scr'
> lang.slice(-6, -3)
< 'Scr'
> lang.slice(0, 4)
< 'Java'
> lang.slice(4)
< 'Script'
> lang.slice(-6)
< 'Script'
> lang
< 'JavaScript'
~~~

Now let’s get the extension out of that very **~final.final.v2.psd~**: everything after the last dot.

~~~demo
> var file = 'final.final.v2.psd'
< undefined
> file.slice(file.lastIndexOf('.') + 1)
< 'psd'
~~~

___

### ![ico-20 icon] substring⟪substring⟫

Almost **~slice~**, but with quirks. It turns negative indexes into **~0~**, and if **~start~** is greater than **~end~**, it quietly swaps them. Sounds caring, but surprises like that hide bugs, so new code usually goes with **~slice~**.

~~~demo
> var lang = 'JavaScript'
< undefined
> lang.substring(4, 7)
< 'Scr'
> lang.substring(7, 4)
< 'Scr'
> lang.slice(7, 4)
< ''
> lang.substring(-6)
< 'JavaScript'
~~~

___

### ![ico-20 icon] substr⟪substr⟫

![ico-20 warn] A retired method: it is deprecated and stays in the language only for the sake of old code. Its second argument is not the end index but the length of the piece. You’ll recognise it in someone else’s code; in your own, write **~slice~**.

~~~demo
> 'JavaScript'.substr(4, 3)
< 'Scr'
> 'JavaScript'.slice(4, 7)
< 'Scr'
~~~

___

### ![ico-20 icon] toUpperCase • toLowerCase⟪toUpperCase_•_toLowerCase⟫

They turn all the letters of a string to upper or lower case. The main life hack: to compare what a user typed regardless of case, bring both sides to the same case. The user types “YeS”, and you still get that it’s “yes”.

~~~demo
> 'hello'.toUpperCase()
< 'HELLO'
> 'STOP SHOUTING'.toLowerCase()
< 'stop shouting'
> var answer = 'YeS'
< undefined
> answer === 'yes'
< false
> answer.toLowerCase() === 'yes'
< true
~~~

___

### ![ico-20 icon] trim • trimStart • trimEnd⟪trim_•_trimStart_•_trimEnd⟫

**~trim~** cuts off spaces (and tabs and line breaks too) from both ends of a string. **~trimStart~** does only the start, **~trimEnd~** only the end (both are **^^ES2019^^**). Spaces inside the string are left alone. A lifesaver when a user accidentally types a space after their email and then writes to support that “your site is broken”.

~~~demo
> var email = '  user@mail.com  '
< undefined
> email.length
< 17
> email.trim()
< 'user@mail.com'
> email.trim().length
< 13
> email.trimStart()
< 'user@mail.com  '
> email.trimEnd()
< '  user@mail.com'
~~~

___

### ![ico-20 icon] padStart • padEnd⟪padStart_•_padEnd⟫

**^^ES8 (2017)^^**

They pad a string to the length you need: **~padStart~** on the left, **~padEnd~** on the right. The first argument is the length the string should reach, the second is what to pad it with (a space by default). If the filler is longer than needed, the engine trims it; if the string is already longer, it comes back as it is.

![](illustrations/string-pad.svg)

~~~demo
> '7'.padStart(3, '0')
< '007'
> '42'.padStart(5, '*')
< '***42'
> 'Loading'.padEnd(10, '.')
< 'Loading...'
> 'Google'.padStart(10, '789')
< '7897Google'
> 'Google'.padStart(3)
< 'Google'
~~~

And here is where they really come in handy — neat columns in the console. A coffee shop menu:

~~~js
var drinks = ['Latte', 'Cappuccino', 'Espresso']
var prices = ['4.5', '5', '3']

for (var i = 0; i < drinks.length; i++) {
  console.log(drinks[i].padEnd(12, '.') + prices[i].padStart(5))
}
~~~

~~~console
Latte.......  4.5
Cappuccino..    5
Espresso....    3
~~~

___

### ![ico-20 icon] split⟪split⟫

It cuts a string into pieces at a separator and returns an array. The separator itself doesn’t make it into the result. An empty string as the separator cuts into single characters, the second argument limits the number of pieces, and with no arguments you get an array holding the whole string.

![](illustrations/string-split.svg)

~~~demo
> 'red,green,blue'.split(',')
< (3) ['red', 'green', 'blue']
> 'hey'.split('')
< (3) ['h', 'e', 'y']
> 'a-b-c-d'.split('-', 2)
< (2) ['a', 'b']
> 'no separators'.split()
< ['no separators']
~~~

The reverse operation — gluing an array back into a string — is done with the array method **~join~**. It is covered in the lesson [“Methods of arrays”](page/Array-methods).

___

### ![ico-20 icon] replace • replaceAll⟪replace_•_replaceAll⟫

**~replace~** finds a substring and swaps it for another. But only the first occurrence! To replace them all, there is **~replaceAll~** (**^^ES2021^^**). Both return a new string — the original, as usual, stays the same.

~~~demo
> var report = 'bug, bug, bug'
< undefined
> report.replace('bug', 'feature')
< 'feature, bug, bug'
> report.replaceAll('bug', 'feature')
< 'feature, feature, feature'
> report
< 'bug, bug, bug'
~~~

It’s not a bug, it’s a feature. Well, now all three are.
^^With regular expressions **~replace~** can do far more, but that is a different story altogether.^^

___

### ![ico-20 icon] repeat⟪repeat⟫

**^^ES6 (2015)^^**

Repeats a string the given number of times and glues the copies together. With zero it returns an empty string, and with a negative number it throws a **~RangeError~**.

~~~demo
> 'ha'.repeat(3)
< 'hahaha'
> '-'.repeat(20)
< '--------------------'
> 'ok'.repeat(0)
< ''
~~~

___

## ![ico-25 icon] Method chains⟪Method_chains⟫

Since every method returns a new string, you can call the next method on it right away. The engine runs the chain from left to right: the result of one call becomes the string for the next. For example, let’s tidy up a name a user typed any old way:

~~~demo
> var input = '   aDa LoVeLaCe  '
< undefined
> input.trim()
< 'aDa LoVeLaCe'
> input.trim().toLowerCase()
< 'ada lovelace'
> input.trim().toLowerCase().split(' ')
< (2) ['ada', 'lovelace']
~~~

Read a chain like a conveyor belt: the string travels from left to right, and each method does one thing to it.

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
var city = 'kyiv'
city.toUpperCase()

console.log(city)
~~~

- KYIV
= Incorrect. **~toUpperCase~** returned a new string **~'KYIV'~**, but nobody saved it. **~city~** still holds the old one.

+ kyiv
= That’s right! Strings are immutable. The engine made a new string **~'KYIV'~** and lost it at once, because the result was not put in a variable.

- Kyiv
= Incorrect. No method here capitalises just the first letter. And even **~toUpperCase~** does not change **~city~**.

- undefined
= Incorrect. **~city~** still holds the string **~'kyiv'~**: calling the method did not erase it.

? What will the console print?

~~~js
console.log('banana'.indexOf('a', 2))
~~~

- 1
= Incorrect. **~1~** is the first **~a~** in the whole string. But the search starts at index **~2~**, so the engine skips it.

+ 3
= That’s right! The engine starts searching at index **~2~** (that is **~n~**), and the first **~a~** after it is at index **~3~**.

- 5
= Incorrect. **~5~** is the last **~a~**. **~lastIndexOf~** would return it, but **~indexOf~** takes the first one it finds.

- -1
= Incorrect. **~-1~** means “not found”, and there are still two **~a~** letters after index **~2~**.

? What will the console print?

~~~js
var lang = 'JavaScript'

console.log(lang.slice(-6, -3))
~~~

- Script
= Incorrect. **~Script~** is **~slice(-6)~**, to the end of the string. Here the piece ends before index **~-3~**.

+ Scr
= That’s right! **~-6~** is **~S~**, **~-3~** is **~i~**. The character at **~end~** is not included, so we get **~Scr~**.

- ipt
= Incorrect. **~ipt~** is the last three characters, **~slice(-3)~**. Here **~-3~** is the boundary where the piece ends.

- an empty string
= Incorrect. An empty string would come out if **~start~** were to the right of **~end~**. But **~-6~** is to the left of **~-3~**.

? What will the console print?

~~~js
console.log('a,b,,c'.split(','))
~~~

- ['a', 'b', 'c']
= Incorrect. Between two commas in a row there is nothing, and the engine honestly puts that nothing into the array as an empty string.

+ ['a', 'b', '', 'c']
= That’s right! The engine cuts the string at every comma. There is nothing between the second and third commas, hence the empty string.

- ['a', 'b', ',', 'c']
= Incorrect. The separator never makes it into the result: the engine cuts it out.

- ['a,b,,c']
= Incorrect. The whole string ends up in the array when the separator is not found or not passed. And there are commas here.

? What will the console print?

~~~js
console.log('cat cat cat'.replace('cat', 'dog'))
~~~

- dog dog dog
= Incorrect. That is what **~replaceAll~** would do. **~replace~** with a string changes only the first occurrence.

+ dog cat cat
= That’s right! The engine finds the first **~cat~**, swaps it for **~dog~** and stops there.

- cat cat dog
= Incorrect. **~replace~** does not search from the end: it takes the first occurrence it finds.

- cat cat cat
= Incorrect. The method returned a new string, and it went straight into **~console.log~**, so we do see the replacement.

? What will the console print?

~~~js
console.log('5'.padStart(3, '0') + 1)
~~~

- 6
= Incorrect. **~padStart~** returns a string, and a string plus a number is concatenation, not addition.

- 51
= Incorrect. The zeros have not gone anywhere: **~padStart~** padded the string to a length of 3.

+ 0051
= That’s right! First **~padStart~** makes **~'005'~**, then the engine sees a string plus a number and glues them: **~'0051'~**.

- 006
= Incorrect. For **~006~** the engine would have to add numbers. But there is a string on the left, and **~+~** concatenates it.

? What will the console print?

~~~js
console.log('abc'.charAt(5) === 'abc'[5])
~~~

- true
= Incorrect. Beyond the end of the string **~charAt~** returns an empty string, and brackets return **~undefined~**. Strictly, they are not equal.

+ false
= That’s right! On the left is **~''~**, on the right **~undefined~**. The types differ, so strict comparison gives **~false~**.

- TypeError
= Incorrect. Going past the end of a string is not an error. The engine just returns an empty string or **~undefined~**.

- undefined
= Incorrect. The comparison **~===~** always returns **~true~** or **~false~**, never **~undefined~**.

? What will the console print?

~~~js
console.log('JavaScript'.includes('script'))
~~~

- true
= Incorrect. The string has **~Script~** with a capital letter, and we are looking for **~script~** in lower case. To **~includes~** those are different strings.

+ false
= That’s right! **~includes~** is case-sensitive: **~S~** and **~s~** are different characters.

- 4
= Incorrect. **~indexOf~** would return an index, and even then **~-1~**. **~includes~** only answers **~true~** or **~false~**.

- -1
= Incorrect. **~-1~** is what **~indexOf~** answers. **~includes~** returns a boolean.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The function **~capitalize~** should return the word with a capital first letter and the rest in lower case: **~'hELLO'~** becomes **~'Hello'~**. Right now it produces something weird. Repair it.
function capitalize (word) {
  return word[0].toUpperCase() + word
}

console.log(capitalize('hELLO'))
???
? 4 | hELLO becomes Hello
capitalize('hELLO') === 'Hello'

? 2 | works with other words too
capitalize('world') === 'World' && capitalize('a') === 'A'

? 2 | an empty string does not break the function
capitalize('') === ''
♠♠♠♠

♠♠♠♠ The function **~getExtension~** should return the file extension — everything after the last dot. If there is no dot, an empty string. Right now, for **~final.final.v2.psd~**, it returns too much.
function getExtension (fileName) {
  return fileName.slice(fileName.indexOf('.') + 1)
}

console.log(getExtension('final.final.v2.psd'))
???
? 4 | final.final.v2.psd → psd
getExtension('final.final.v2.psd') === 'psd'

? 2 | cat.png → png
getExtension('cat.png') === 'png'

? 2 | no dot gives an empty string
getExtension('README') === ''
♠♠♠♠

♠♠♠♠ The function **~maskCard~** should hide a card number: replace every digit except the last four with asterisks and keep the length. Right now it just cuts off the beginning.
function maskCard (number) {
  return number.slice(-4)
}

console.log(maskCard('4111222233334444'))
???
? 4 | 16 digits → 12 asterisks and 4444
maskCard('4111222233334444') === '************4444'

? 2 | works with a number of any length
maskCard('987654') === '**7654' && maskCard('1234') === '1234'

? 1 | the asterisks are added with padStart
/padStart/.test(SOURCE)
♠♠♠♠

♠♠♠♠ The function **~initials~** should return initials: **~'ada lovelace'~** becomes **~'A. L.'~**. The user may type the name with extra spaces at the ends. Right now the function produces nonsense.
function initials (fullName) {
  var parts = fullName.split('')
  return parts[0] + '. ' + parts[1] + '.'
}

console.log(initials('ada lovelace'))
???
? 4 | ada lovelace → A. L.
initials('ada lovelace') === 'A. L.'

? 2 | capital letters are fine too
initials('Grace Hopper') === 'G. H.'

? 2 | extra spaces at the ends do not get in the way
initials('  linus torvalds  ') === 'L. T.'
♠♠♠♠

___

※※※tests quiz/stringMethods※※※

___

[^^![ico-20 link] MDN^^](external/mdn-string)
[^^![ico-20 link] String Methods^^](external/w3-string-methods)
[^^![ico-20 link] String Reference^^](external/w3-string)
