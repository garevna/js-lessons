# ![ico-30 study] NaN / null / Infinity⟪NaN_/_null_/_Infinity⟫


## ![ico-25 icon] Значення NaN⟪The_value_NaN⟫

**Тип даних ~number~**

Скорочення від **Not a Number** (результат операції не є числом)

Може бути отримано в результаті приведення типів, наприклад:

~~~js
5 / "a"  --> NaN
"b" * 3  --> NaN
~~~

~_NaN_~ є властивістю глобального об’єкта (**~window~**)

~_NaN_~ також є властивістю вбудованого об’єкта **~Number~**

![ico-20 warn] ~_NaN_~ не дорівнює нічому, навіть самому собі

~~~js
NaN === NaN            // false
NaN == NaN             // false
NaN >= NaN             // false
NaN <= NaN             // false
~~~

Щоб визначити, чи є ~_NaN_~ значенням виразу,
можна використовувати методи  ~isNaN()~  та  **~Number.isNaN()~**

Їхня дія не є ідентичною

~~~js
isNaN('привет')               //  true
Number.isNaN('привет')        //  false
Number.isNaN('привет' / 10)   //  true
~~~

^^~isNaN()~  повертає **_true_**, якщо після приведення типу аргументу до числа результат буде  _NaN_^^

^^**Number.isNaN()**  повертає **_true_**, якщо аргумент має значення  _NaN_ (приведення типу не відбувається)^^

_____________________________________________________________

## ![ico-25 icon] Значення null⟪The_value_null⟫

**Тип даних ~object~**

Спеціальне значення ~_null_~ означає «нічого»

![ico-20 warn] ~_null_~ може дорівнювати лише ~_null_~ або (при нестрогому порівнянні) ~_undefined_~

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

## ![ico-25 icon] Значення Infinity⟪The_value_Infinity⟫

**Тип даних ~number~**

Значення, що перевищує максимально можливе число з плаваючою  комою

Максимально можливе число з плаваючою  комою:

~1.7976931348623157E+10308~

Може бути від’ємним (~-Infinity~)

~_Infinity_~ може бути результатом ділення на нуль числа, відмінного від нуля

~~~js
1 / 0            //  Infinity
~~~

Однак:

~~~js
0 / Infinity  // NaN

Infinity / Infinity  // NaN
Infinity - Infinity  // NaN

Infinity * Infinity  // Infinity
Infinity + Infinity  // Infinity
~~~

______________________________________________________________

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/jsref/jsref_infinity.asp)
