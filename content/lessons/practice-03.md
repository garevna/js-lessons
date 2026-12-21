# ![ico-30 hw] {{title}}

{{intro_1}}

___

## ![ico-25 icon] {{g_data}}

{{data_1}}

~~~js
// users
{ userId: 28419, name: 'Georg', email: 'georg.klep@gmail.com' }

// posts
{ postId: 7891451, author: 14587, text: 'Imagine we can encapsulate…' }

// comments
{ commentId: 91078454, postId: 7891451, author: 28419, text: 'The static String.fromCharCode()…' }
~~~

{{data_2}}

![](illustrations/practice-03-data.svg)

{{data_3}}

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

## ![ico-25 icon] {{g_plan}}

{{plan_1}}

![](illustrations/practice-03-plan.svg)

1. {{plan_s1}}
2. {{plan_s2}}
3. {{plan_s3}}
4. {{plan_s4}}
5. {{plan_s5}}
6. {{plan_s6}}

{{plan_2}}

___

## ![ico-25 icon] {{g_debug}}

{{debug_1}}


![](illustrations/practice-03-debugger.svg)

1. {{step_1}}
2. {{step_2}}
3. {{step_3}}
4. {{step_4}}
5. {{step_5}}
6. {{step_6}}
7. {{step_7}}
8. {{step_8}}
9. {{step_9}}

{{debug_2}}

___

## ![ico-25 hw] {{common.tests}}

♣♣♣♣
? {{test01Question}}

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
var comment = { postId: 7 }

if (comment.postId = 5) {
  console.log('ours')
}

console.log(comment.postId)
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
function firstOnly (list) {
  var res = []
  for (var item of list) {
    res.push(item)
    return res
  }
}

console.log(firstOnly([1, 2, 3]))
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
function collect (list) {
  for (var item of list) {
    var res = []
    res.push(item)
  }
  return res
}

console.log(collect([1, 2, 3]))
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

- {{test05Variant1}}
= {{test05Variant1Answer}}

- {{test05Variant2}}
= {{test05Variant2Answer}}

+ {{test05Variant3}}
= {{test05Variant3Answer}}

- {{test05Variant4}}
= {{test05Variant4Answer}}

? {{test06Question}}

+ {{test06Variant1}}
= {{test06Variant1Answer}}

- {{test06Variant2}}
= {{test06Variant2Answer}}

- {{test06Variant3}}
= {{test06Variant3Answer}}

- {{test06Variant4}}
= {{test06Variant4Answer}}
♣♣♣♣

___

## ![ico-25 hw] {{common.quest}}

♠♠♠♠ {{quest01Task}}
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
? 2 | {{quest01Check1}}
getCurrentPostComments(10).length === 2

? 3 | {{quest01Check2}}
getCurrentPostComments(10)[0].author === 'Georg' && getCurrentPostComments(10)[1].author === 'Stephan'

? 2 | {{quest01Check3}}
getCurrentPostComments(20)[1].text === 'Wow'

? 1 | {{quest01Check4}}
getCurrentPostComments(30).length === 0
♠♠♠♠

♠♠♠♠ {{quest02Task}}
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
? 3 | {{quest02Check1}}
getCurrentPostComments(10).length === 2

? 2 | {{quest02Check2}}
getCurrentPostComments(30).length === 0

? 2 | {{quest02Check3}}
(getCurrentPostComments(30), comments[0].postId === 10 && comments[3].postId === 20)

? 1 | {{quest02Check4}}
getCurrentPostComments(20)[0].text === 'Hmm'
♠♠♠♠

♠♠♠♠ {{quest03Task}}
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
? 3 | {{quest03Check1}}
getPostTexts('Georg').length === 2

? 2 | {{quest03Check2}}
getPostTexts('Georg')[1] === 'Boxes go up first'

? 2 | {{quest03Check3}}
getPostTexts('Ivan')[0] === 'Functions are objects' && getPostTexts('Ivan').length === 1

? 1 | {{quest03Check4}}
getPostTexts('Nobody').length === 0
♠♠♠♠
