# ![ico-30 study] Date()⟪Date⟫

••••
Date and time in JavaScript are an object. It is created by the built-in constructor **_Date_**. Inside, such an object keeps just one number: how many milliseconds have passed since midnight on 1 January 1970 in **UTC** — the world time all time zones are counted from (in winter Kyiv lives on UTC+2). The year, month, hours, day of the week — the engine works all of these out from that number when you call methods.
••••
Dates are a legendary source of bugs: months from zero, time zones, the 32nd of January… We’ll go through all the rakes one by one, so that you step around them instead of collecting them.

___

## ![ico-25 icon] Constructor⟪Constructor⟫

### ![ico-20 icon] new Date()⟪new_Date⟫

The constructor **~Date~** is called with the word **~_new_~**. It tells the engine: create a new object with this constructor. How exactly **~_new_~** does it, we’ll see in the lesson [Factory methods](fabric); for now it’s enough to know that **~new Date(...)~** returns a date object.
With no arguments the engine creates a date holding the current moment — the moment this line ran, down to the millisecond.

~~~demo
> var now = new Date()
< undefined
> now
< Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)
> typeof now
< 'object'
~~~

^^Your console will show your own date, time and time zone: the console shows a date by your computer’s clock.^^

![ico-20 warn] Without **~_new_~**, the constructor **~Date~** behaves differently: it creates no object and returns the current date as a string. A string has no date methods, so don’t forget **~_new_~**.

~~~demo
> typeof Date()
< 'string'
> Date()
< 'Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)'
~~~

___

### ![ico-20 icon] new Date(year, month, day, hours, minutes, seconds, ms)⟪new_Date(year,_month,_day,_hours,_minutes,_seconds,_ms)⟫

You can pass the parts of a date as numbers: year, month, day, hours, minutes, seconds and milliseconds. You need at least the year and the month; the rest default to **~1~** for the day and **~0~** for everything else.

![ico-20 warn] The main rake: **months are counted from zero**. January is **~0~**, December is **~11~**. Days of the month, though, start at one, as on a calendar. JavaScript inherited this from the Java of 1995, and now we live with it.

![](illustrations/date-parts.svg)

~~~demo
> new Date(2026, 11, 19, 18, 30)
< Sat Dec 19 2026 18:30:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 11, 19)
< Sat Dec 19 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 12, 19)
< Tue Jan 19 2027 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

Month **~12~** is not an error: the engine quietly carries the extra over. The thirteenth month of 2026 is January 2027. Days work the same way: 32 January is 1 February, and day zero of a month is the last day of the month before.

~~~demo
> new Date(2026, 0, 32)
< Sun Feb 01 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
> new Date(2026, 2, 0)
< Sat Feb 28 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

^^Life hack: **~new Date(year, month + 1, 0)~** is the last day of month **~month~**. No need to remember how many days February has in a leap year: the engine remembers for you.^^

___

### ![ico-20 icon] new Date(string)⟪new_Date(string)⟫

You can pass a string. The format the engine reliably understands is ISO: **~'YYYY-MM-DD'~**, or with the time, **~'YYYY-MM-DDTHH:mm'~** (the letter **~T~** separates the date from the time). Months here are human, from one: **~'2026-12-19'~** is 19 December.

![ico-20 warn] The catch: a string with only a date is read by the engine as midnight UTC, not by your clock. In Kyiv that is already 02:00 at night, and in New York it is still the evening of 18 December. A string with a time but no time zone, though, the engine reads by your clock.

~~~demo
> new Date('2026-12-19')
< Sat Dec 19 2026 02:00:00 GMT+0200 (Eastern European Standard Time)
> new Date('2026-12-19T00:00')
< Sat Dec 19 2026 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

Other formats like **~'19.12.2026'~** are understood differently by different browsers, or not at all. If you want predictability, use ISO or numbers.

___

## ![ico-25 icon] Reading the parts of a date⟪Reading_the_parts_of_a_date⟫

### ![ico-20 icon] getFullYear • getMonth • getDate • getDay • getHours • getMinutes • getSeconds⟪getFullYear_•_getMonth_•_getDate_•_getDay_•_getHours_•_getMinutes_•_getSeconds⟫

△△leaves the date alone△△

Methods with the prefix **~get~** return separate parts of a date. They change nothing, they only read.

| **~getFullYear()~** | the year, four digits |
| **~getMonth()~** | the month: from **~0~** (January) to **~11~** (December) |
| **~getDate()~** | the day of the month: from **~1~** to **~31~** |
| **~getDay()~** | the day of the week: from **~0~** (Sunday) to **~6~** (Saturday) |
| **~getHours()~** | the hours: from **~0~** to **~23~** |
| **~getMinutes()~** | the minutes: from **~0~** to **~59~** |
| **~getSeconds()~** | the seconds: from **~0~** to **~59~** |
| **~getMilliseconds()~** | the milliseconds: from **~0~** to **~999~** |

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

**~getDay~** is a song of its own: its week starts on Sunday, as on an American calendar, and Sunday is **~0~**. So 19 December 2026 is a Saturday, day number **~6~**.

![ico-20 warn] Don’t mix up **~getDate~** (the day of the month) and **~getDay~** (the day of the week). The names are mockingly alike.

To show the name of a month, it’s handy to keep an array of names: the number from **~getMonth~** fits the array’s indexes perfectly — both are counted from zero. Here the zero-based months finally come in useful.

~~~demo
> var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
< undefined
> months[release.getMonth()]
< 'Dec'
~~~

^^Each of these methods has a twin with **~UTC~** in its name: **~getUTCHours()~**, **~getUTCDate()~** and so on. They return the parts of a date by UTC instead of your clock.^^

~~~demo
> release.getUTCHours()
< 16
~~~

![ico-20 warn] There is also **~getYear()~**, but it is deprecated and returns the year minus 1900: **~126~** for 2026. Greetings from the nineties. Use **~getFullYear~**.

___

## ![ico-25 icon] Changing the parts of a date⟪Changing_the_parts_of_a_date⟫

### ![ico-20 icon] setFullYear • setMonth • setDate • setHours • setMinutes • setSeconds⟪setFullYear_•_setMonth_•_setDate_•_setHours_•_setMinutes_•_setSeconds⟫

▲▲changes the date▲▲

Methods with the prefix **~set~** change the date — the very object they were called on. They return not the date but the new number of milliseconds inside it (usually nobody needs it).
The first argument is the value to set. But you can pass the following parts at once too: **~setFullYear(year, month, day)~**, **~setHours(hours, minutes, seconds)~**.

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

The most useful part: setters, like the constructor, carry the extra over. So “in N days” takes one line: take the day of the month, add N and set it back. The engine turns over the months and even the years by itself.

~~~demo
> var deadline = new Date(2026, 11, 30)
< undefined
> deadline.setDate(deadline.getDate() + 5)
< 1799013600000
> deadline
< Mon Jan 04 2027 00:00:00 GMT+0200 (Eastern European Standard Time)
~~~

^^30 December plus 5 days is 4 January of the next year. No “if it’s December, then…” — the engine worked it all out. With negative numbers it works backwards in time too.^^

___

### ![ico-20 icon] A copy of a date⟪A_copy_of_a_date⟫

![ico-20 warn] A date is an object, and a variable holds an object by reference. **~var copy = party~** does not copy the date; it gives the same object a second name. Move the “copy”, and the original moves too.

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

A real copy is **~new Date(party)~**: the engine creates a new object holding the same moment in time. Now move it as much as you like, the original is safe.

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

Try it yourself: shift today’s date by any number of days. The demo makes a copy of today’s date and calls **~setDate~** on the copy.

{{{Date-constructor.js}}}

___

## ![ico-25 icon] A date as a number⟪A_date_as_a_number⟫

![](illustrations/date-timeline.svg)

### ![ico-20 icon] getTime • Date.now⟪getTime_•_Date.now⟫

△△leaves the date alone△△ ◇◇ES5 (2009)◇◇

Remember the number inside a date? It is the **timestamp** — milliseconds since midnight on 1 January 1970 UTC. **~getTime()~** returns it. And **~Date.now()~** returns the timestamp of the current moment without creating an object at all. The ^^ES5^^ label is for **~Date.now~**: **~getTime~** has always been there.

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

As you can see, the constructor takes a timestamp too: a single number in **~new Date(...)~** means milliseconds. That way a date can be saved as a plain number and restored later.

___

### ![ico-20 icon] Difference and comparison⟪Difference_and_comparison⟫

If you subtract one date from another, the engine converts both to numbers — to their timestamps — and subtracts. The result is the difference in milliseconds. All that’s left is to divide it by the number of milliseconds in a day.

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

![ico-20 warn] If daylight saving time started between the dates, one of the days has 23 hours, and the division gives an uneven number. So the result is rounded: **~Math.round~** is a built-in function that rounds a number to the nearest integer.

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

^^Where there is no daylight saving time, you’ll see an even **~90~** straight away. But code that only works in one country is meh code.^^

Dates can be compared with **~<~** and **~>~**: the engine compares the numbers here too. But **~===~** compares references, and two identical dates turn out not equal. To check equality, compare **~getTime()~**.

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

And here is a countdown to a birthday. It moves the chosen date into this year (or into the next one, if the birthday has passed), subtracts today’s date and divides the difference by a day.

{{{Date-constructor-1.js}}}

___

### ![ico-20 icon] Invalid Date⟪Invalid_Date⟫

If the engine can’t understand which date you want, there will be no error. There will be a “broken” date: it holds ~_NaN_~ instead of a number, and all its methods return ~_NaN_~.

~~~demo
> var oops = new Date('first of May')
< undefined
> oops
< Invalid Date
> oops.getTime()
< NaN
~~~

A date is checked with **~isNaN(date.getTime())~**. Comparing with ~_NaN_~ won’t help: ~_NaN_~ is not equal even to itself.

~~~demo
> isNaN(oops.getTime())
< true
> isNaN(new Date(2026, 11, 19).getTime())
< false
~~~

___

## ![ico-25 icon] A date as a string⟪A_date_as_a_string⟫

### ![ico-20 icon] toLocaleDateString • toLocaleTimeString • toLocaleString⟪toLocaleDateString_•_toLocaleTimeString_•_toLocaleString⟫

△△leaves the date alone△△

These methods turn a date into a string the way it is done in a particular country. The first argument is the locale: a language and a region, such as **~'uk-UA'~** or **~'en-US'~**. Leave it out, and the browser’s language is used, so every user gets something different.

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

^^Americans write the month before the day. So in Kyiv **~03/04~** is 3 April, and in New York it is 4 March. A great way to miss a call.^^

The second argument is an object with options: what to show and in what form. The common properties are **~weekday~**, **~day~**, **~month~**, **~year~**, **~hour~**, **~minute~**. The values are **~'numeric'~** or **~'2-digit'~**, and for the weekday and the month also **~'long'~** and **~'short'~** (in words, in full or short).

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

### ![ico-20 icon] toISOString⟪toISOString⟫

△△leaves the date alone△△ ◇◇ES5 (2009)◇◇

A string in ISO format in UTC is the common language of dates between programs: a server, a database and a browser in any country read it the same way. The letter **~Z~** at the end means UTC.

~~~demo
> release.toISOString()
< '2026-12-19T16:30:00.000Z'
~~~

^^18:30 in Kyiv is 16:30 UTC: in winter Kyiv is two hours ahead.^^

___

### ![ico-20 icon] toString • toDateString⟪toString_•_toDateString⟫

△△leaves the date alone△△

**~toString()~** is the very format the console shows, and **~toDateString()~** is just the date part of it. Meh for people, fine for debugging.

~~~demo
> release.toDateString()
< 'Sat Dec 19 2026'
~~~

___

## ![ico-25 icon] Looking ahead: Temporal⟪Looking_ahead:_Temporal⟫

The **~Date~** object appeared in 1995 and has hardly changed since, quirks and all. A new built-in object, **~Temporal~**, is coming to replace it: months there start at one, time zones are explicit, and dates don’t change in place. It is already appearing in browsers, but not in all of them yet, so **~Date~** will serve you for a long time still.

___

## ![ico-25 icon] Cheat sheet⟪Cheat_sheet⟫

| create | **~new Date()~** **~new Date(2026, 11, 19)~** **~new Date('2026-12-19T00:00')~** **~new Date(timestamp)~** |
| read | **~getFullYear~** **~getMonth~** **~getDate~** **~getDay~** **~getHours~** **~getMinutes~** **~getSeconds~** **~getTime~** **~Date.now~** |
| change | **~setFullYear~** **~setMonth~** **~setDate~** **~setHours~** **~setMinutes~** **~setSeconds~** |
| print | **~toLocaleDateString~** **~toLocaleTimeString~** **~toLocaleString~** **~toISOString~** |
| rakes | months from **~0~** • **~getDay~**: **~0~** is Sunday • **~'YYYY-MM-DD'~** is midnight UTC • a copy is **~new Date(date)~** • round a difference in days |

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What will the console print?

~~~js
var d = new Date(2026, 2, 8)

console.log(d.getMonth())
~~~

- 3
= Incorrect. March is the third month for people, but **~Date~** counts months from zero.

+ 2
= That’s right! The engine keeps the month as it was passed: **~2~** is March, because January is **~0~**.

- 8
= Incorrect. **~8~** is the day of the month; **~getDate~** would return it.

- March
= Incorrect. **~getMonth~** returns a number, not a name.

? What will the console print?

~~~js
var d = new Date(2026, 11, 20)

console.log(d.getDay())
~~~

- 7
= Incorrect. **~getDay~** has no seven: the days of the week go from **~0~** to **~6~**.

- 20
= Incorrect. **~20~** is the day of the month, that’s **~getDate~**. **~getDay~** is the day of the week.

+ 0
= That’s right! 20 December 2026 is a Sunday, and Sunday is **~0~** for **~getDay~**.

- 1
= Incorrect. The week of **~getDay~** starts on Sunday, and that is **~0~**, not **~1~**.

? What will the console print?

~~~js
var d = new Date(2026, 0, 32)

console.log(d.getDate())
~~~

- 32
= Incorrect. There is no 32nd day, and the engine knows it.

+ 1
= That’s right! The engine carried the extra day into the next month: 32 January is 1 February.

- NaN
= Incorrect. The date is not broken: the engine doesn’t complain about extra days, it carries them over.

- 31
= Incorrect. The engine doesn’t cut it down to the last day; it carries the rest over.

? What will the console print?

~~~js
var a = new Date(2026, 0, 1)
var b = a
b.setFullYear(2030)

console.log(a.getFullYear())
~~~

- 2026
= Incorrect. **~b = a~** does not copy the date: both variables point to one object.

+ 2030
= That’s right! **~a~** and **~b~** are two names for one object. Change it through **~b~**, and **~a~** changes too.

- undefined
= Incorrect. A date always has a year; the only question is which.

- TypeError
= Incorrect. There is no error: **~setFullYear~** calmly changes the year.

? What will the console print?

~~~js
console.log(typeof Date())
~~~

- object
= Incorrect. You’d get an object with **~_new_~**. Without it, **~Date()~** returns a string.

+ string
= That’s right! Without **~_new_~** the engine creates no object and returns the current date as a string.

- function
= Incorrect. **~Date~** itself is a function. Here it was called, and **~_typeof_~** looks at the result.

- date
= Incorrect. There is no **~date~** type in JavaScript.

? What will the console print?

~~~js
var start = new Date(2026, 0, 1)
var end = new Date(2026, 0, 3)

console.log(end - start)
~~~

- 2
= Incorrect. Two is the days. The difference of dates is in milliseconds.

+ 172800000
= That’s right! The engine converted both dates to numbers and subtracted: two days are **~2 * 86400000~** milliseconds.

- NaN
= Incorrect. With a minus, the engine converts dates to numbers — their timestamps — so you get a number.

- TypeError
= Incorrect. Dates can be subtracted, there is no error.

? What will the console print?

~~~js
var d = new Date(2026, 11, 19)
var result = d.setDate(25)

console.log(typeof result)
~~~

- object
= Incorrect. **~setDate~** changes the date itself, but it doesn’t return it.

- undefined
= Incorrect. **~setDate~** does return something: the new timestamp.

+ number
= That’s right! Setters return the new number of milliseconds inside the date.

- string
= Incorrect. Strings come from the **~to...String~** methods, not from setters.

? What will the console print?

~~~js
var a = new Date(2026, 11, 19)
var b = new Date(2026, 11, 19)

console.log(a === b, a.getTime() === b.getTime())
~~~

- true true
= Incorrect. **~===~** compares objects by reference, and here there are two different objects.

+ false true
= That’s right! The objects are different, so **~a === b~** is **_~false~_**. But the numbers inside are the same.

- false false
= Incorrect. Both dates are the same moment, and their timestamps match.

- true false
= Incorrect. The other way round: the objects differ, but the moments in time are the same.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ The function **~nextWeek~** should return the date exactly one week later without touching the date passed to it. Right now the week-later date is right, but the passed date also moves a week ahead.
function nextWeek (date) {
  date.setDate(date.getDate() + 7)
  return date
}

var today = new Date(2026, 11, 28)
console.log(nextWeek(today))
console.log(today)
???
? 3 | a week after 28 December is 4 January
var next = nextWeek(new Date(2026, 11, 28))
next.getFullYear() === 2027 && next.getMonth() === 0 && next.getDate() === 4

? 4 | the date passed in does not change
var date = new Date(2026, 11, 28)
nextWeek(date)
date.getDate() === 28

? 1 | a date comes back, not a number
nextWeek(new Date(2026, 0, 1)).getDate() === 8
♠♠♠♠

♠♠♠♠ The function **~formatDate~** should return a date as **~'DD.MM.YYYY'~**: **~'05.03.2026'~** for 5 March 2026. Right now it gets the day, the month and the year wrong — all three.
function formatDate (date) {
  var day = String(date.getDay()).padStart(2, '0')
  var month = String(date.getMonth()).padStart(2, '0')
  var year = date.getYear()
  return day + '.' + month + '.' + year
}

console.log(formatDate(new Date(2026, 2, 5)))
???
? 3 | the day is the day of the month
formatDate(new Date(2026, 2, 5)).slice(0, 2) === '05'

? 3 | the month counts from one, March is 03
formatDate(new Date(2026, 2, 5)).slice(3, 5) === '03' && formatDate(new Date(2026, 11, 31)).slice(3, 5) === '12'

? 2 | the year has all four digits
formatDate(new Date(2026, 2, 5)).slice(6) === '2026'
♠♠♠♠

♠♠♠♠ The function **~isWeekend~** should answer **_~true~_** for Saturday and Sunday. It recognises Saturday, but not Sunday.
function isWeekend (date) {
  var day = date.getDay()
  return day === 6 || day === 7
}

console.log(isWeekend(new Date(2026, 11, 20)))
???
? 4 | Sunday is a day off
isWeekend(new Date(2026, 11, 20)) === true

? 2 | Saturday is a day off
isWeekend(new Date(2026, 11, 19)) === true

? 2 | Monday is not a day off
isWeekend(new Date(2026, 11, 21)) === false
♠♠♠♠

♠♠♠♠ The function **~daysUntilBirthday~** should return how many days there are from **~today~** to the next birthday, and **~0~** if it is today. The year of birth doesn’t matter. Right now it counts in hours and does not move a birthday that has passed this year to the next one. And remember the 23-hour days.
function daysUntilBirthday (birthday, today) {
  var next = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate())
  return (next - today) / 1000 / 60 / 60
}

console.log(daysUntilBirthday(new Date(2000, 11, 25), new Date(2026, 11, 19)))
???
? 3 | from 19 December to 25 December is 6 days
daysUntilBirthday(new Date(2000, 11, 25), new Date(2026, 11, 19)) === 6

? 3 | a birthday that has passed counts to the next year
daysUntilBirthday(new Date(1995, 4, 20), new Date(2026, 11, 19)) === 152

? 2 | a birthday today gives 0
daysUntilBirthday(new Date(1990, 11, 19), new Date(2026, 11, 19)) === 0
♠♠♠♠

___

※※※exercises test/DateConstructor※※※
