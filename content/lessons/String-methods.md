# ![ico-30 study] String

{{p1}}

{{p2}}

{{p3}}

___

## ![ico-25 icon] {{string_operations}}

{{p5}}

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

{{p7}}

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

{{p8}}

___

{{morse}}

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

{{morse_1}}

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

## ![ico-25 icon] {{string_methods}}

{{p11}}

{{immutable}}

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

{{immutable_2}}

___

### ![ico-20 icon] indexOf

{{p12}}
{{p13}}
{{p14}}

{{indexOf_more}}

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

### ![ico-20 icon] lastIndexOf

{{lastIndexOf_1}}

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

### ![ico-20 icon] includes

**^^ES6 (2015)^^**

{{includes_1}}
{{includes_2}}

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

### ![ico-20 icon] startsWith • endsWith

**^^ES6 (2015)^^**

{{startsWith_1}}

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

### ![ico-20 icon] charAt • at

{{charAt_1}}

{{at_1}}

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

### ![ico-20 icon] charCodeAt

{{charCodeAt_1}}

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

### ![ico-20 icon] slice

{{slice_1}}
{{slice_2}}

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

{{slice_3}}

~~~demo
> var file = 'final.final.v2.psd'
< undefined
> file.slice(file.lastIndexOf('.') + 1)
< 'psd'
~~~

___

### ![ico-20 icon] substring

{{substring_1}}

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

### ![ico-20 icon] substr

{{substr_1}}

~~~demo
> 'JavaScript'.substr(4, 3)
< 'Scr'
> 'JavaScript'.slice(4, 7)
< 'Scr'
~~~

___

### ![ico-20 icon] toUpperCase • toLowerCase

{{case_1}}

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

### ![ico-20 icon] trim • trimStart • trimEnd

{{trim_1}}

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

### ![ico-20 icon] padStart • padEnd

**^^ES8 (2017)^^**

{{pad_1}}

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

{{pad_2}}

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

### ![ico-20 icon] split

{{split_1}}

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

{{split_2}}

___

### ![ico-20 icon] replace • replaceAll

{{replace_1}}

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

{{replace_2}}
{{replace_3}}

___

### ![ico-20 icon] repeat

**^^ES6 (2015)^^**

{{repeat_1}}

~~~demo
> 'ha'.repeat(3)
< 'hahaha'
> '-'.repeat(20)
< '--------------------'
> 'ok'.repeat(0)
< ''
~~~

___

## ![ico-25 icon] {{chain}}

{{chain_1}}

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

{{chain_2}}

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var city = 'kyiv'
city.toUpperCase()

console.log(city)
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
console.log('banana'.indexOf('a', 2))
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
var lang = 'JavaScript'

console.log(lang.slice(-6, -3))
~~~

- {{test03Variant1}}
= {{test03Variant1Answer}}

+ {{test03Variant2}}
= {{test03Variant2Answer}}

- {{test03Variant3}}
= {{test03Variant3Answer}}

- {{test03Variant4}}
= {{test03Variant4Answer}}

? {{test04Question}}

~~~js
console.log('a,b,,c'.split(','))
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
console.log('cat cat cat'.replace('cat', 'dog'))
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
console.log('5'.padStart(3, '0') + 1)
~~~

- {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

+ {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

~~~js
console.log('abc'.charAt(5) === 'abc'[5])
~~~

- {{test07Variant1}}
= {{test07Variant1Answer}}

+ {{test07Variant2}}
= {{test07Variant2Answer}}

- {{test07Variant3}}
= {{test07Variant3Answer}}

- {{test07Variant4}}
= {{test07Variant4Answer}}

? {{test08Question}}

~~~js
console.log('JavaScript'.includes('script'))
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
function capitalize (word) {
  return word[0].toUpperCase() + word
}

console.log(capitalize('hELLO'))
???
? 4 | {{quest01Check1}}
capitalize('hELLO') === 'Hello'

? 2 | {{quest01Check2}}
capitalize('world') === 'World' && capitalize('a') === 'A'

? 2 | {{quest01Check3}}
capitalize('') === ''
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function getExtension (fileName) {
  return fileName.slice(fileName.indexOf('.') + 1)
}

console.log(getExtension('final.final.v2.psd'))
???
? 4 | {{quest02Check1}}
getExtension('final.final.v2.psd') === 'psd'

? 2 | {{quest02Check2}}
getExtension('cat.png') === 'png'

? 2 | {{quest02Check3}}
getExtension('README') === ''
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function maskCard (number) {
  return number.slice(-4)
}

console.log(maskCard('4111222233334444'))
???
? 4 | {{quest03Check1}}
maskCard('4111222233334444') === '************4444'

? 2 | {{quest03Check2}}
maskCard('987654') === '**7654' && maskCard('1234') === '1234'

? 1 | {{quest03Check3}}
/padStart/.test(SOURCE)
♠♠♠♠

♠♠♠♠ {{quest04Task}}
function initials (fullName) {
  var parts = fullName.split('')
  return parts[0] + '. ' + parts[1] + '.'
}

console.log(initials('ada lovelace'))
???
? 4 | {{quest04Check1}}
initials('ada lovelace') === 'A. L.'

? 2 | {{quest04Check2}}
initials('Grace Hopper') === 'G. H.'

? 2 | {{quest04Check3}}
initials('  linus torvalds  ') === 'L. T.'
♠♠♠♠

___

※※※tests ⟦f9⟧※※※

___

[^^![ico-20 link] MDN^^](external/mdn-string)
[^^![ico-20 link] String Methods^^](external/w3-string-methods)
[^^![ico-20 link] String Reference^^](external/w3-string)
