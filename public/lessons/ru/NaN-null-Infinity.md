# ![ico-30 study] NaN / null / Infinity⟪NaN_/_null_/_Infinity⟫


## ![ico-25 icon] Значение NaN⟪The_value_NaN⟫

**Тип данных ~number~**

Сокращение от **Not a Number** ( результат операции не является числом )

Можно получить в результате приведения типов, например:

~~~js
5 / "a"  --> NaN
"b" * 3  --> NaN
~~~

~_NaN_~ является свойством глобального объекта ( **~window~** )

~_NaN_~ также является свойством встроенного объекта **~Number~**

![ico-20 warn] ~_NaN_~ не равен ничему, даже самому себе

~~~js
NaN === NaN            // false
NaN == NaN             // false
NaN >= NaN             // false
NaN <= NaN             // false
~~~

Для определения, является ли значением выражения ~_NaN_~,
можно использовать методы  ~isNaN()~  и  **~Number.isNaN()~**

Их действие не идентично

~~~js
isNaN('привет')               //  true
Number.isNaN('привет')        //  false
Number.isNaN('привет' / 10)   //  true
~~~

^^~isNaN()~  возвращает **_true_**, если после приведения типа аргумента к числу результат будет  _NaN_^^

^^**Number.isNaN()**  возвращает **_true_**, если аргумент имеет значение  _NaN_ (приведения типа не происходит)^^

_____________________________________________________________

## ![ico-25 icon] Значение null⟪The_value_null⟫

**Тип данных ~object~**

Специальное значение ~_null_~ означает "ничего"

![ico-20 warn] ~_null_~ может равняться только ~_null_~ или ( при нестрогом сравнении ) ~_undefined_~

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

## ![ico-25 icon] Значение Infinity⟪The_value_Infinity⟫

**Тип данных ~number~**

Значение, превышающее максимально возможное число с плавающей  запятой

Максимально возможное число с плавающей  запятой:

~1.7976931348623157E+10308~

Может быть отрицательным (~-Infinity~)

~_Infinity_~ может быть результатом деления на ноль отличного от нуля числа

~~~js
1 / 0            //  Infinity
~~~

Однако:

~~~js
0 / Infinity  // NaN

Infinity / Infinity  // NaN
Infinity - Infinity  // NaN

Infinity * Infinity  // Infinity
Infinity + Infinity  // Infinity
~~~

______________________________________________________________

[![ico-20 link] ^^w3schools^^](https://www.w3schools.com/jsref/jsref_infinity.asp)
