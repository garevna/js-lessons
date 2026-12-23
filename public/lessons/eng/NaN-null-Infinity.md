# ![ico-30 study] NaN / null / Infinity⟪NaN_/_null_/_Infinity⟫


## ![ico-25 icon] The value NaN⟪The_value_NaN⟫

**Data type ~number~**

Abbreviation for **Not a Number** (the result of an operation is not a number)

Can result from type casting, for example:

~~~js
5 / "a"  --> NaN
"b" * 3  --> NaN
~~~

~_NaN_~ is a property of the global object (**~window~**)

~_NaN_~ is also a property of the built-in object **~Number~**

![ico-20 warn] ~_NaN_~ is not equal to anything, not even itself

~~~js
NaN === NaN            // false
NaN == NaN             // false
NaN >= NaN             // false
NaN <= NaN             // false
~~~

To determine whether ~_NaN_~ is the value of an expression,
you can use the methods  ~isNaN()~  and  **~Number.isNaN()~**

Their behaviour is not identical

~~~js
isNaN('привет')               //  true
Number.isNaN('привет')        //  false
Number.isNaN('привет' / 10)   //  true
~~~

^^~isNaN()~  returns **_true_** if, after casting the argument to a number, the result is  _NaN_^^

^^**Number.isNaN()** returns **_true_** if the argument has the value _NaN_ (no type casting occurs)^^

_____________________________________________________________

## ![ico-25 icon] The value null⟪The_value_null⟫

**Data type ~object~**

The special value ~_null_~ means ‘nothing’

![ico-20 warn] ~_null_~ can only be equal to ~_null_~ or (in a non-strict comparison) ~_undefined_~

~~~js      
null == null              // true
null === null             // true
null == undefined         // true
null === undefined        // false
null == 0                 // false
null == NaN               // false
null == false             // false
null == ''                // false
null == []                // false
~~~

_____________________________________________________________

## ![ico-25 icon] The value Infinity⟪The_value_Infinity⟫

**Data type ~number~**

A value exceeding the maximum possible floating-point number

The maximum possible floating-point number:

~1.7976931348623157E+10308~

May be negative (~-Infinity~)

~_Infinity_~ may be the result of dividing a non-zero number by zero

~~~js
1 / 0            //  Infinity
~~~

However:

~~~js
0 / Infinity  // NaN

Infinity / Infinity  // NaN
Infinity - Infinity  // NaN

Infinity * Infinity  // Infinity
Infinity + Infinity  // Infinity
~~~

______________________________________________________________

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/jsref/jsref_infinity.asp)
