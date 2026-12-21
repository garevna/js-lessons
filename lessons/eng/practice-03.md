# ![ico-30 hw] Practice: a post’s comments⟪Practice:_a_post’s_comments⟫

Let’s gather data from three arrays into one: for a post, its comments, with the authors’ names. First we’ll make a plan, the way the engine will do the work. Then we’ll write the function and walk through it with the debugger line by line.

___

## ![ico-25 icon] Three card boxes⟪Three_card_boxes⟫

The training page has three arrays: **~users~** — who writes, **~posts~** — the posts, and **~comments~** — the comments on them. Each element of an array is an object, like a card in a card box. Here is one card from each:

~~~js
// users
{ userId: 28419, name: 'Georg', email: 'georg.klep@gmail.com' }

// posts
{ postId: 7891451, author: 14587, text: 'Imagine we can encapsulate…' }

// comments
{ commentId: 91078454, postId: 7891451, author: 28419, text: 'The static String.fromCharCode()…' }
~~~

Look at the comment card: the author’s name isn’t on it. There is only the author’s number — **~author: 28419~**. It’s like a library: a book’s card has the number of the reader’s ticket on it, not the reader’s name. To find out the name, we go to the card box **~users~** and look for the card whose **~userId~** is the same number. That’s Georg.

![](illustrations/practice-03-data.svg)

The task: the function **~getCurrentPostComments~** gets the post’s number **~postId~** and returns an array of its comments. Each element has two properties: **~author~** — the author’s name, and **~text~** — the comment’s text. No comments — an empty array. Here is what we should get:

~~~demo
> getCurrentPostComments(7891451).length
< 2
> getCurrentPostComments(7891451)[0].author
< 'Georg'
> getCurrentPostComments(7891451)[1].author
< 'Stephan'
> getCurrentPostComments(7891454)
< []
~~~

___

## ![ico-25 icon] The plan: think like the engine⟪The_plan:_think_like_the_engine⟫

Before writing code, let’s break the work into steps — the ones the engine will take. Let’s draw a [flowchart](Block-diagram): a rectangle holds an action, a diamond holds a question the engine answers “yes” or “no”.

![](illustrations/practice-03-plan.svg)

1. The engine puts out a box **~res~** with an empty array in it: this is where we’ll put what we find.
2. The loop **~for...of~** hands out the comments one at a time: on each round the box **~comment~** holds the next card.
3. The question: **~comment.postId === postId~**? Is the post number on the card the one we were given? No — the engine takes the next card.
4. Yes — we go to **~users~**. Another **~for...of~** loop goes through the users and looks for the one whose **~user.userId === comment.author~**.
5. Found — we put a new object into **~res~**: **~{ author: user.name, text: comment.text }~**. You remember the method **~push~** from the lesson [Array methods](Array-methods).
6. The cards have run out — the loop ends, and **~_return_~** hands back **~res~**.

^^We compare with **~===~**. A single **~=~** doesn’t ask; it puts a value into the box — and every comment turns out to be “ours”. Check yourself in the second test.^^

___

## ![ico-25 icon] Practice: the debugger⟪Practice:_the_debugger⟫

Now let’s write the function and watch it work from the inside. We went through snippets, **~Watch~** and breakpoints in the lesson [Chrome DevTools](Chrome-dev-tools).


![](illustrations/practice-03-debugger.svg)

1. [![ico-20 link] Open the training page](https://garevna.github.io/js-samples/#05) and DevTools (**~F12~**). On the **~Sources~** tab, open the file **~js/index05.js~**: three arrays and the function **~getCurrentPostComments~**, which returns an empty array for now. That’s why the console shows **~[]~**.
2. Select all the code in the file (**~Ctrl + A~**) and copy it (**~Ctrl + C~**).
3. In the navigation panel on the left, open **~Snippets~** (the **~>>~** button), create a snippet (**~+ New snippet~**) named **~comments~** and paste the code into it (**~Ctrl + V~**).
4. Write the body of the function following the plan above and save the snippet (**~Ctrl + S~**).
5. Click the number of the line with **~if (comment.postId === postId)~** — a blue mark appears: a breakpoint.
6. In the **~Watch~** section, press **~+~** and add three expressions: **~comment.postId~**, **~comment.author~** and **~res.length~**.
7. Run the snippet (**~Ctrl + Enter~**). The engine freezes **before** the line with **~_if_~**. Keep pressing **~F8~**: the engine reaches the next comment and stops again. Watch how **~comment.postId~** changes and when **~res.length~** grows.
8. To see every line, press **~F10~**: the engine runs one line and stops at the next. That way you see on which comment it goes inside the **~_if_~**, and on which it takes the next one straight away.
9. When the comments run out, the console shows **~(2) [{…}, {…}]~**. Open the array — Georg and Stephan are there.

^^The snippet stays in the browser until you delete it, and the file on the server doesn’t change. You can check your function in the first task below.^^

___

## ![ico-25 hw] Tests⟪Tests⟫

♣♣♣♣
? What does a comment card keep about its author?

- The author’s name
= Incorrect. There’s no name on the card — you have to go to **~users~** for it.

+ The author’s number — the same one as in **~userId~**
= That’s right! That number is how the name is found in **~users~**.

- The author’s email
= Incorrect. The email is on the user’s card, not the comment’s.

- The whole user object
= Incorrect. Only a number. The cards are linked by their numbers matching.

? What will the console print?

~~~js
var comment = { postId: 7 }

if (comment.postId = 5) {
  console.log('ours')
}

console.log(comment.postId)
~~~

- only 7
= Incorrect. The seven is no longer in the box: a single **~=~** put a five there.

+ **~ours~** and 5
= That’s right! **~=~** doesn’t compare, it assigns: **~5~** goes into **~postId~**, and the whole expression equals **~5~**. Five is a truthy value, so the engine goes inside the **~_if_~**.

- **~ours~** and 7
= Incorrect. The engine did go inside, that’s right. But **~=~** had already put a five into **~postId~**.

- only 5
= Incorrect. The five gets printed, but **~ours~** comes before it: **~5~** is a truthy value, so the condition holds.

? What will the console print?

~~~js
function firstOnly (list) {
  var res = []
  for (var item of list) {
    res.push(item)
    return res
  }
}

console.log(firstOnly([1, 2, 3]))
~~~

- [1, 2, 3]
= Incorrect. To get as far as the three, **~_return_~** has to stand after the loop.

+ [1]
= That’s right! **~_return_~** is inside the loop: on the very first round the engine puts in the one and leaves the function — loop and all.

- []
= Incorrect. The array was empty only before **~push~**, and **~_return_~** comes after it.

- undefined
= Incorrect. It would be ~_undefined_~ if the engine reached the end of the function without a **~_return_~**. But it meets **~_return_~** on the first round.

? What will the console print?

~~~js
function collect (list) {
  for (var item of list) {
    var res = []
    res.push(item)
  }
  return res
}

console.log(collect([1, 2, 3]))
~~~

- [1, 2, 3]
= Incorrect. On every round the line with **~_var_~** puts a new empty array into the box **~res~**, and the old one is lost along with its numbers.

+ [3]
= That’s right! There is one box **~res~** for the whole room of the function — remember hoisting? But on every round a new empty array is put into it. The last one stays, with the three.

- ReferenceError
= Incorrect. **~_var_~** is visible in the whole function, not only in the loop: the engine put out the box back at step 1.

- undefined
= Incorrect. The box isn’t empty: on the last round an array with the three went into it.

? A breakpoint is on the line with **~_if_~** inside the loop over **~comments~**, and there are four comments. How many times will the engine stop there if you keep pressing **~F8~**?

- 1
= Incorrect. A breakpoint fires every time the engine reaches the line, and in a loop it reaches the line on every round.

- 2
= Incorrect. Two is how many comments the post has. But the engine stops before the **~_if_~**, that is, before the check — on every comment.

+ 4
= That’s right! The line with **~_if_~** runs on every round, and there are as many rounds as comments.

- 0
= Incorrect. It will stop: the line runs, and the breakpoint on it fires.

? The engine is stopped at a breakpoint. What does **~F10~** do?

+ Runs the current line and stops at the next one
= That’s right! That’s how you walk through code line by line.

- Carries on to the next breakpoint
= Incorrect. That’s **~F8~**.

- Runs the snippet again
= Incorrect. A snippet is run with **~Ctrl + Enter~**.

- Removes the breakpoint
= Incorrect. A breakpoint is removed by clicking the line number.
♣♣♣♣

___

## ![ico-25 hw] Quest⟪Quest⟫

♠♠♠♠ Write **~getCurrentPostComments~** following the plan from the lesson: it gets a post’s number and returns an array of its comments — objects with the author’s name **~author~** and the text **~text~**.
var users = [
  { userId: 1, name: 'Ivan' },
  { userId: 2, name: 'Georg' },
  { userId: 3, name: 'Stephan' }
]

var comments = [
  { postId: 10, author: 2, text: 'Nice!' },
  { postId: 10, author: 3, text: 'Thanks!' },
  { postId: 20, author: 3, text: 'Hmm' },
  { postId: 20, author: 1, text: 'Wow' }
]

function getCurrentPostComments (postId) {
  var res = []

  return res
}

console.log(getCurrentPostComments(10))
???
? 2 | post 10 has two comments
getCurrentPostComments(10).length === 2

? 3 | the authors’ names instead of numbers
getCurrentPostComments(10)[0].author === 'Georg' && getCurrentPostComments(10)[1].author === 'Stephan'

? 2 | the text is there
getCurrentPostComments(20)[1].text === 'Wow'

? 1 | no comments — an empty array
getCurrentPostComments(30).length === 0
♠♠♠♠

♠♠♠♠ The function is almost ready, but it lies: for post **~10~** it finds one comment, and for post **~30~**, which has no comments, one as well. And after it runs, the post numbers in **~comments~** get spoiled. Find the two mistakes.
var users = [
  { userId: 1, name: 'Ivan' },
  { userId: 2, name: 'Georg' },
  { userId: 3, name: 'Stephan' }
]

var comments = [
  { postId: 10, author: 2, text: 'Nice!' },
  { postId: 10, author: 3, text: 'Thanks!' },
  { postId: 20, author: 3, text: 'Hmm' },
  { postId: 20, author: 1, text: 'Wow' }
]

function getCurrentPostComments (postId) {
  var res = []
  for (var comment of comments) {
    if (comment.postId = postId) {
      for (var user of users) {
        if (user.userId === comment.author) {
          res.push({ author: user.name, text: comment.text })
        }
      }
    }
    return res
  }
}

console.log(getCurrentPostComments(10))
???
? 3 | post 10 has two comments
getCurrentPostComments(10).length === 2

? 2 | post 30 has none
getCurrentPostComments(30).length === 0

? 2 | the post numbers aren’t spoiled
(getCurrentPostComments(30), comments[0].postId === 10 && comments[3].postId === 20)

? 1 | the text is there
getCurrentPostComments(20)[0].text === 'Hmm'
♠♠♠♠

♠♠♠♠ Now the other way round: **~getPostTexts~** gets an author’s name and should return the texts of their posts. Right now it always returns an empty array: a post card holds the author’s number, not the name. Find the number in **~users~** first.
var users = [
  { userId: 1, name: 'Ivan' },
  { userId: 2, name: 'Georg' }
]

var posts = [
  { postId: 10, author: 1, text: 'Functions are objects' },
  { postId: 20, author: 2, text: 'Typed arrays are fast' },
  { postId: 30, author: 2, text: 'Boxes go up first' }
]

function getPostTexts (name) {
  var res = []
  for (var post of posts) {
    if (post.author === name) {
      res.push(post.text)
    }
  }
  return res
}

console.log(getPostTexts('Georg'))
???
? 3 | Georg has two posts
getPostTexts('Georg').length === 2

? 2 | the texts in the same order
getPostTexts('Georg')[1] === 'Boxes go up first'

? 2 | Ivan has one post
getPostTexts('Ivan')[0] === 'Functions are objects' && getPostTexts('Ivan').length === 1

? 1 | an unknown name — an empty array
getPostTexts('Nobody').length === 0
♠♠♠♠
