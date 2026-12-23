# ![ico-30 study] Carrying⟪Carrying⟫

☼☼☼ FP Goodies ☼☼☼

___

## ![ico-25 icon] Currying⟪Currying⟫

••Currying has the same fundamental mathematical essence in both pure functional languages (such as Haskell) and JavaScript: it is the transformation of a function that takes several arguments into a sequence of functions, each of which takes exactly one argument. In Haskell, currying is built into the very nature of the language. Functions with multiple arguments do not technically exist at all. In JavaScript, functions take a list of arguments by default. To make a function currying-capable, it must be specifically designed using closures.••

◘◘![ico-25 cap] **1**◘◘

~~~js
function reminder (arg) {
  return arguments.length < 5
    ? reminder.bind(null, ...arguments)
    : Array.from(arguments)
}
~~~

For currying, we use the same **~bind~** decorator that we used to create function instances with a static call context.
The problem with **~bind(context, ...args)~**: This method was created in JavaScript primarily for context binding (an OOP task), whilst partial argument application (currying) was added as a ‘side feature’.
Using ~bind~ with an object instead of ~_null_~ does indeed undermine the pure concept, as it turns the function into an 'object method', introducing a hidden side effect in the form of mutable state (~_this_~).
Therefore, as before, the first argument passes a reference to the object that will serve as the static context for calling a new instance of the function.
**~bind(null, ...)~** is a brilliant way to artificially ‘tame’ OOP, explicitly abandoning context and returning the function to the path of purity.
We can now pass additional arguments, which will become static arguments for the new instance of the function.

~~~js
function sample () {
  console.log(Array.from(arguments).toString())
}

var alpha = sample.bind(null, 'alpha')
var betta = alpha.bind(null, 'betta')
var delta = betta.bind(null, 'delta')

alpha(), betta(), delta()
~~~

~~~console
alpha
alpha,betta
alpha,betta,delta
~~~

As you can see, we called the functions **~alpha~**, **~betta~* and **~delta~** without any arguments, but each function printed the contents of its ~_arguments_~ object to the console
and this content corresponds to what was passed to the **_~bind~_** decorator as the second argument when the function instance was created.

In other words, when the instance **~alpha~** was created, the string 'alpha' was passed as the second argument to the **_~bind~_** method.
This line has become the first static argument of the **~alpha~** function.

If we now call the **~alpha~** function with additional arguments:

~~~js
alpha('sigma', 'omega')
~~~

we will see the following in the console:

~~~console
alpha,sigma,omega
~~~

When creating an instance of **~betta~**, we applied the **bind** decorator to the **~alpha~** instance, which already has one static argument
and we added another static argument to the **~betta~** instance – the string 'betta'.
Now, if you call an instance of **~betta~** with any additional arguments:

~~~js
betta('figure', 'smile')
~~~

we will see the following in the console:

~~~console
alpha,betta,figure,smile
~~~

i.e. the **~betta~** instance already has two static arguments

and so on...

___

◘◘![ico-25 cap] **2**◘◘

~~~js
function currying (first, second) {
  return arguments.length === 0
    ? null
    : arguments.length === 1
      ? function (second) {
          return arguments.length === 1
            ? [first, second]
            : null
        }
      : [first, second]
}

var curried = currying('Google')

console.log(curried)
~~~

When the **~currying~** function was called, only one argument was passed to it – the string 'Google'
so it returned a new instance of the function with the static argument 'Google'
a reference to which we stored in the variable **~curried~**

~~~console
ƒ ( second ) {
    return arguments.length === 1 ?
        [ first, second ] : null
}
~~~

If we call the new instance **~curried~** without any arguments, it will return ~_null_~:

~~~js
curried()  // null
~~~

However, if, when calling the **~curried~** instance, we pass it the missing second argument – for example, the string “Mozilla” – then both arguments will be printed to the console:

~~~js
curried('Mozilla')   // ► (2) ["Google", "Mozilla"]
~~~

___

Let’s use the **_^^Currying^^_** technique to create functions with a specified context and a fixed value for the first argument

◘◘![ico-25 cap] **3**◘◘

~~~js
var test = function (args) {
  return Array.from(args).toString()
}

function func () {
  console.log (`The func function was called in the context of the object ${this.name} with arguments ${this.test( arguments )}`)
}

var figure = { name: 'figure', test: test }

var circleFunc = func.bind(figure, 'circle')
var rectFunc = func.bind(figure, 'rect')
var lineFunc = func.bind(figure, 'line')
~~~

~~~demo
> circleFunc(100, 120, 80)
< The func function was called in the context of the object figure with arguments circle,100,120,80
> rectFunc(50, 50, 150, 150)
< The func function was called in the context of the object figure with arguments rect,50,50,150,150
> lineFunc(20, 30, 200, 200)
< The func function was called in the context of the object figure with arguments line,20,30,200,200
~~~

___

◘◘![ico-25 cap] **4**◘◘

~~~js
function sample (first, second, third) {
  function test (arg) {
    return Array.from(arguments)
  }
  return [
    test.bind(null, first),
    test.bind(null, first, second),
    test.bind(null, first, second, third)
  ]
}

var test = sample('Google', 'Mozilla', 'Safari')
~~~

~~~demo
> test[0]('IE')
< ► (2) ["Google", "IE"]
> test[1]('IE')
< ► (3) ["Google", "Mozilla", "IE"]
> test[2]('IE')
< ► (4) ["Google", "Mozilla", "Safari", "IE"]
~~~

___

◘◘![ico-25 cap] **5**◘◘

~~~js
function sample (first, second, third) {
  function test (arg) {
    return Array.from(arguments)
  }
  var one = test.bind(null, first)
  var two = one.bind(null, second)
  var three = two.bind(null, third)
  return [one, two, three]
}

var test = sample('Google', 'Mozilla', 'Safari')

for (var num of [0, 1, 2]) console.log(test[num]('IE'))
~~~

~~~console
► (2) ["Google", "IE"]
► (3) ["Google", "Mozilla", "IE"]
► (4) ["Google", "Mozilla", "Safari", "IE"]
~~~

___

◘◘![ico-25 cap] **6**◘◘

~~~js
function func () {
  if (!arguments.length) return func.bind(null, 1)
  console.log(arguments[0])
  return func.bind(null, arguments[0] * 2)
}

// func()()()()()()()()()()()
(eval(`func${'()'.repeat(11)}`))
~~~

~~~console
1
2
4
8
16
32
64
128
256
512
~~~

___

◘◘![ico-25 cap] **7**◘◘

~~~js
function func () {
  if (!arguments.length) {
    func.log = []
    return func.bind(func, 1)
  }
  console.log(this.log)
  this.log.push(arguments[0])
  return this.bind(this, arguments[0] * 2)
}
~~~

~~~demo
> func()()()()()()()()()()()
< ► []
< ► [1]
< ► (2) [1, 2]
< ► (3) [1, 2, 4]
< ► (4) [1, 2, 4, 8]
< ► (5) [1, 2, 4, 8, 16]
< ► (6) [1, 2, 4, 8, 16, 32]
< ► (7) [1, 2, 4, 8, 16, 32, 64]
< ► (8) [1, 2, 4, 8, 16, 32, 64, 128]
< ► (9) [1, 2, 4, 8, 16, 32, 64, 128, 256]
~~~

___

◘◘![ico-25 cap] **8**◘◘

~~~js
function test () {
  return Object.assign(this.bind(this, arguments[0] * 2), {
    result: arguments[0] * 2
  })
}

test = test.bind(test, 1)

console.log(test ()()()()()().result)  // 64
~~~

___

## ![ico-25 smile] A brain-teaser⟪A_brain-teaser⟫

![ico-20 question] What will happen when the following code is run:

~~~js
var sample = function () {
  this.getSelf()
}

sample.getSelf = sample.bind(sample)

sample = sample.getSelf

sample()
~~~

____

※※※tests quiz/call-apply-bind※※※
