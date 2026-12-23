# ![ico-30 study] String⟪String⟫

When studying type conversion, we have already dealt with the constructors for the basic data types.
Every constructor is an object with a specific set of properties and methods.

## ![ico-25 icon] String.fromCharCode()⟪String.fromCharCode⟫

The **~String~** constructor has several static methods that allow you to manipulate the contents of strings.

These methods can only be called as methods of the **~String~** object (***~String~**.method_name*)

The **~String.fromCharCode()~** method takes an arbitrary number of digits, which it interprets as character codes
The method returns a string of characters whose codes it received as arguments

~~~demo
> String.fromCharCode(123, 105, 125)
< '{i}'
> String.fromCharCode(48, 49, 50, 51, 52, 53)
< '012345'
> var str = ''
< undefined
> for (var x = 97; x < 105; x++) {
>  str += String.fromCharCode(x)
> }
< 'abcdefgh'
~~~

This may be useful for creating a string from non-printable or non-keyboard characters
