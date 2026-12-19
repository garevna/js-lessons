# ![ico-30 study] Date()

••••
{{intro_1}}
••••
{{intro_2}}

___

## ![ico-25 icon] {{common._constructor}}

### ![ico-20 icon] new Date()

{{new_1}}
{{new_2}}

~~~demo
> var now = new Date()
< undefined
> now
< Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)
> typeof now
< 'object'
~~~

{{new_3}}

{{new_4}}

~~~demo
> typeof Date()
< 'string'
> Date()
< 'Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)'
~~~

___

### ![ico-20 icon] new Date(year, month, day, hours, minutes, seconds, ms)

{{parts_1}}

{{parts_2}}

![](illustrations/date-parts.svg)

~~~demo
> new Date(2026, 11, 19, 18, 30)
< Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 11, 19)
< Sat Dec 19 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 12, 19)
< Tue Jan 19 2027 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

{{parts_3}}

~~~demo
> new Date(2026, 0, 32)
< Sun Feb 01 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 2, 0)
< Sat Feb 28 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

{{parts_4}}

___

### ![ico-20 icon] new Date(string)

{{str_1}}

{{str_2}}

~~~demo
> new Date('2026-12-19')
< Sat Dec 19 2026 02:00:00 GMT+0200 (Eastern European Standard Time)
> new Date('2026-12-19T00:00')
< Sat Dec 19 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

{{str_3}}

___

## ![ico-25 icon] {{g_get}}

### ![ico-20 icon] getFullYear • getMonth • getDate • getDay • getHours • getMinutes • getSeconds

{{pure}}

{{get_1}}

| **~getFullYear()~** | {{get_fullyear}} |
| **~getMonth()~** | {{get_month}} |
| **~getDate()~** | {{get_date}} |
| **~getDay()~** | {{get_day}} |
| **~getHours()~** | {{get_hours}} |
| **~getMinutes()~** | {{get_minutes}} |
| **~getSeconds()~** | {{get_seconds}} |
| **~getMilliseconds()~** | {{get_milliseconds}} |

~~~demo
> var release = new Date(2026, 11, 19, 18, 30)
< undefined
> release.getFullYear()
< 2026
> release.getMonth()
< 11
> release.getDate()
< 19
> release.getDay()
< 6
> release.getHours()
< 18
> release.getMinutes()
< 30
~~~

{{get_2}}

{{get_3}}

{{get_4}}

~~~demo
> var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
< undefined
> months[release.getMonth()]
< 'Dec'
~~~

{{get_5}}

~~~demo
> release.getUTCHours()
< 16
~~~

{{get_6}}

___

## ![ico-25 icon] {{g_set}}

### ![ico-20 icon] setFullYear • setMonth • setDate • setHours • setMinutes • setSeconds

{{mut}}

{{set_1}}
{{set_2}}

~~~demo
> var meeting = new Date(2026, 11, 19, 18, 30)
< undefined
> meeting.setHours(10, 0)
< 1797667200000
> meeting
< Sat Dec 19 2026 10:00:00 GMT+0200 (Eastern European Standard Time)
> meeting.setFullYear(2027, 0, 1)
< 1798790400000
> meeting
< Fri Jan 01 2027 10:00:00 GMT+0200 (Eastern European Standard Time)
~~~

{{set_3}}

~~~demo
> var deadline = new Date(2026, 11, 30)
< undefined
> deadline.setDate(deadline.getDate() + 5)
< 1799013600000
> deadline
< Mon Jan 04 2027 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

{{set_4}}

___

### ![ico-20 icon] {{copy_title}}

{{copy_1}}

~~~demo
> var party = new Date(2026, 11, 31)
< undefined
> var copy = party
< undefined
> copy.setDate(1)
< 1796076000000
> party.getDate()
< 1
~~~

{{copy_2}}

~~~demo
> var party = new Date(2026, 11, 31)
< undefined
> var copy = new Date(party)
< undefined
> copy.setDate(1)
< 1796076000000
> party.getDate()
< 31
~~~

{{shift_demo}}

{{{Date-constructor.js}}}

___

## ![ico-25 icon] {{g_ms}}

![](illustrations/date-timeline.svg)

### ![ico-20 icon] getTime • Date.now

{{pure}} ◇◇ES5 (2009)◇◇

{{ms_1}}

~~~demo
> var release = new Date(2026, 11, 19, 18, 30)
< undefined
> release.getTime()
< 1797697800000
> Date.now()
< 1797697800000
> new Date(1797697800000)
< Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)
~~~

{{ms_2}}

___

### ![ico-20 icon] {{diff_title}}

{{diff_1}}

~~~demo
> var start = new Date(2026, 0, 1)
< undefined
> var end = new Date(2026, 0, 11)
< undefined
> end - start
< 864000000
> (end - start) / (1000 * 60 * 60 * 24)
< 10
~~~

{{diff_2}}

~~~demo
> var winter = new Date(2026, 0, 1)
< undefined
> var spring = new Date(2026, 3, 1)
< undefined
> (spring - winter) / (1000 * 60 * 60 * 24)
< 89.95833333333333
> Math.round((spring - winter) / (1000 * 60 * 60 * 24))
< 90
~~~

{{diff_3}}

{{diff_4}}

~~~demo
> var a = new Date(2026, 11, 19)
< undefined
> var b = new Date(2026, 11, 19)
< undefined
> a < new Date(2027, 0, 1)
< true
> a === b
< false
> a.getTime() === b.getTime()
< true
~~~

{{birthday_demo}}

{{{Date-constructor-1.js}}}

___

### ![ico-20 icon] Invalid Date

{{inv_1}}

~~~demo
> var oops = new Date('first of May')
< undefined
> oops
< Invalid Date
> oops.getTime()
< NaN
~~~

{{inv_2}}

~~~demo
> isNaN(oops.getTime())
< true
> isNaN(new Date(2026, 11, 19).getTime())
< false
~~~

___

## ![ico-25 icon] {{g_str}}

### ![ico-20 icon] toLocaleDateString • toLocaleTimeString • toLocaleString

{{pure}}

{{loc_1}}

~~~demo
> var release = new Date(2026, 11, 19, 18, 30)
< undefined
> release.toLocaleDateString('uk-UA')
< '19.12.2026'
> release.toLocaleDateString('en-US')
< '12/19/2026'
> release.toLocaleTimeString('en-US')
< '6:30:00 PM'
> release.toLocaleString('uk-UA')
< '19.12.2026, 18:30:00'
~~~

{{loc_2}}

{{loc_3}}

~~~demo
> var options = { weekday: 'long', day: 'numeric', month: 'long' }
< undefined
> release.toLocaleDateString('uk-UA', options)
< 'субота, 19 грудня'
> release.toLocaleDateString('en-US', options)
< 'Saturday, December 19'
> release.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })
< '18:30'
~~~

___

### ![ico-20 icon] toISOString

{{pure}} ◇◇ES5 (2009)◇◇

{{iso_1}}

~~~demo
> release.toISOString()
< '2026-12-19T16:30:00.000Z'
~~~

{{iso_2}}

___

### ![ico-20 icon] toString • toDateString

{{pure}}

{{tostr_1}}

~~~demo
> release.toDateString()
< 'Sat Dec 19 2026'
~~~

___

## ![ico-25 icon] {{g_next}}

{{temporal}}

___

## ![ico-25 icon] {{sheet}}

| {{sh_create}} | **~new Date()~** **~new Date(2026, 11, 19)~** **~new Date('2026-12-19T00:00')~** **~new Date(timestamp)~** |
| {{sh_read}} | **~getFullYear~** **~getMonth~** **~getDate~** **~getDay~** **~getHours~** **~getMinutes~** **~getSeconds~** **~getTime~** **~Date.now~** |
| {{sh_change}} | **~setFullYear~** **~setMonth~** **~setDate~** **~setHours~** **~setMinutes~** **~setSeconds~** |
| {{sh_print}} | **~toLocaleDateString~** **~toLocaleTimeString~** **~toLocaleString~** **~toISOString~** |
| {{sh_traps}} | {{sh_traps_list}} |

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

~~~js
var d = new Date(2026, 2, 8)

console.log(d.getMonth())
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
var d = new Date(2026, 11, 20)

console.log(d.getDay())
~~~

- {{test02Variant1}}
= {{test02Variant1Answer}}

- {{test02Variant2}}
= {{test02Variant2Answer}}

+ {{test02Variant3}}
= {{test02Variant3Answer}}

- {{test02Variant4}}
= {{test02Variant4Answer}}

? {{test03Question}}

~~~js
var d = new Date(2026, 0, 32)

console.log(d.getDate())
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
var a = new Date(2026, 0, 1)
var b = a
b.setFullYear(2030)

console.log(a.getFullYear())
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
console.log(typeof Date())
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
var start = new Date(2026, 0, 1)
var end = new Date(2026, 0, 3)

console.log(end - start)
~~~

- {{test06Variant1}}
= {{test06Variant1Answer}}

+ {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}

? {{test07Question}}

~~~js
var d = new Date(2026, 11, 19)
var result = d.setDate(25)

console.log(typeof result)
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
var a = new Date(2026, 11, 19)
var b = new Date(2026, 11, 19)

console.log(a === b, a.getTime() === b.getTime())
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
function nextWeek (date) {
  date.setDate(date.getDate() + 7)
  return date
}

var today = new Date(2026, 11, 28)
console.log(nextWeek(today))
console.log(today)
???
? 3 | {{quest01Check1}}
var next = nextWeek(new Date(2026, 11, 28))
next.getFullYear() === 2027 && next.getMonth() === 0 && next.getDate() === 4

? 4 | {{quest01Check2}}
var date = new Date(2026, 11, 28)
nextWeek(date)
date.getDate() === 28

? 1 | {{quest01Check3}}
nextWeek(new Date(2026, 0, 1)).getDate() === 8
♠♠♠♠

♠♠♠♠ {{quest02Task}}
function formatDate (date) {
  var day = String(date.getDay()).padStart(2, '0')
  var month = String(date.getMonth()).padStart(2, '0')
  var year = date.getYear()
  return day + '.' + month + '.' + year
}

console.log(formatDate(new Date(2026, 2, 5)))
???
? 3 | {{quest02Check1}}
formatDate(new Date(2026, 2, 5)).slice(0, 2) === '05'

? 3 | {{quest02Check2}}
formatDate(new Date(2026, 2, 5)).slice(3, 5) === '03' && formatDate(new Date(2026, 11, 31)).slice(3, 5) === '12'

? 2 | {{quest02Check3}}
formatDate(new Date(2026, 2, 5)).slice(6) === '2026'
♠♠♠♠

♠♠♠♠ {{quest03Task}}
function isWeekend (date) {
  var day = date.getDay()
  return day === 6 || day === 7
}

console.log(isWeekend(new Date(2026, 11, 20)))
???
? 4 | {{quest03Check1}}
isWeekend(new Date(2026, 11, 20)) === true

? 2 | {{quest03Check2}}
isWeekend(new Date(2026, 11, 19)) === true

? 2 | {{quest03Check3}}
isWeekend(new Date(2026, 11, 21)) === false
♠♠♠♠

♠♠♠♠ {{quest04Task}}
function daysUntilBirthday (birthday, today) {
  var next = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())
  return (next - today) / 1000 / 60 / 60
}

console.log(daysUntilBirthday(new Date(2000, 11, 25), new Date(2026, 11, 19)))
???
? 3 | {{quest04Check1}}
daysUntilBirthday(new Date(2000, 11, 25), new Date(2026, 11, 19)) === 6

? 3 | {{quest04Check2}}
daysUntilBirthday(new Date(1995, 4, 20), new Date(2026, 11, 19)) === 152

? 2 | {{quest04Check3}}
daysUntilBirthday(new Date(1990, 11, 19), new Date(2026, 11, 19)) === 0
♠♠♠♠

___

※※※exercises ⟦f2⟧※※※
