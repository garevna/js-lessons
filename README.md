# JS lessons

[**Open the course**](https://js-lessons.pp.ua) · the same course on
[garevna.github.io](https://garevna.github.io/js-lessons)

A JavaScript course of 167 lessons in Russian, English and Ukrainian. The
lessons are written in a small markup language of its own and rendered in the
browser by hand-written custom elements — no framework, no runtime dependency.
Pages are fetched and cached by a web worker, so the course works offline once
visited.

**Авторские права.** Курс и код — произведение автора, © 2018–2026 Irina H.
Fylyppova (garevna), все права защищены. Читать, учиться и запускать у себя
можно свободно; публиковать, переводить, переделывать, преподавать за деньги
и скармливать моделям машинного обучения — только с письменного разрешения
автора. Условия целиком: [LICENSE](LICENSE).

<!-- оглавление: npm run toc -->

- [Getting started](#getting-started)
  - [The version in the footer](#the-version-in-the-footer)
  - [The scripts](#the-scripts)
- [Where to edit](#where-to-edit)
- [Writing a lesson](#writing-a-lesson)
  - [Blocks](#blocks)
  - [Lines](#lines)
  - [A question with long options](#a-question-with-long-options)
  - [Code the reader repairs](#code-the-reader-repairs)
    - [Where the code runs](#where-the-code-runs)
    - [Why the code is not compared with a correct version](#why-the-code-is-not-compared-with-a-correct-version)
  - [A console session](#a-console-session)
    - [The same session in a terminal](#the-same-session-in-a-terminal)
  - [A block of questions](#a-block-of-questions)
  - [Components](#components)
    - [Colour on the black ground](#colour-on-the-black-ground)
  - [Inline](#inline)
  - [Images](#images)
  - [Icons](#icons)
  - [Links](#links)
  - [Checking the links](#checking-the-links)
  - [Links in another language](#links-in-another-language)
- [Translation](#translation)
  - [How a page is stored](#how-a-page-is-stored)
  - [Keys](#keys)
  - [What to do next](#what-to-do-next)
  - [The phrase book](#the-phrase-book)
  - [Translating a page](#translating-a-page)
  - [What the importer refuses](#what-the-importer-refuses)
  - [After editing a message file](#after-editing-a-message-file)
  - [Editing the Russian](#editing-the-russian)
  - [Why there are three copies of every page](#why-there-are-three-copies-of-every-page)
- [Working on the course](#working-on-the-course)
  - [Working on the lessons locally](#working-on-the-lessons-locally)
  - [Editing the styles](#editing-the-styles)
    - [The highlighter and `#private`](#the-highlighter-and-private)
  - [Editing a page's markup](#editing-a-pages-markup)
  - [Adding a page](#adding-a-page)
  - [Keywords: how a lesson is found](#keywords-how-a-lesson-is-found)
- [How it is built](#how-it-is-built)
  - [Checking the workers](#checking-the-workers)
  - [Caching](#caching)
- [Gotchas](#gotchas)

<!-- /оглавление -->

## Getting started

```
yarn install:all      the root project and the three workers
yarn full             build everything
```

Day to day it is two commands, in two terminals:

```
npm run watch         rebuild a page, and the bundles, on every save
npm start             serve public/ on localhost:8181, reload the tab
```

`npm run watch` is the half that builds. `npm start` only serves what is in
`public/`, so an edit in `src/` or `content/` shows up on screen exactly when
the watcher has run - having only the server running is the usual way to lose
half an hour wondering why nothing changes.

Together they need nothing from you but a save: the watcher rebuilds, the
server notices the write and the tab takes itself fresh. `RELOAD=off npm start`
leaves the tab alone, for reading a long page while it is being edited.

`npm run help` prints what every other script is for, grouped. `npm run check`
runs the checks CI runs, before a push rather than after it.

`yarn full` runs the pieces in an order that matters:

```
sw-identity     version and date for the footer
lessons         public/lessons/ from content/, in all three languages
icons-worker    icons.worker.js
content-worker  the page registry, then content.worker.js
prod            index.js, main-menu.js, donate.js
service-worker  the cache version map, then service-worker.js
```

The version map hashes the built bundles, so it has to run last; the footer
prints the version, so that has to be written first. `lessons` comes before
`content-worker`, which builds the page registry by reading the folders the
lessons were just written into.

### The version in the footer

It is declared in `service-worker/package.json` and moves only when one of
these is said:

```
npm run bump              what each word would make it
npm run bump fix          a bug fixed, styles touched
npm run bump translation  a page translated
npm run bump change       anything more serious
npm run bump lesson       a lesson or a topic added
npm run bump update       a large update
```

A bigger part moving sets the smaller ones back to nothing, and neither of the
lower two numbers ever reaches ten: the tenth small fix is a step of its own and
becomes `2.2.0`, the tenth of those becomes `3.0.0`. So both stay single digits.

The patch used to be the commit count, which is how it read `2.0.114` — a
number that grew with every commit whatever the commit did, and said nothing
about what had changed. Nothing is derived now, so a day of local work leaves it
alone by itself, and the date beside it still comes from the last commit, so two
builds of the same commit agree.

Deployment is automatic: a push to `master` builds the site in GitHub Actions
and publishes `public/` to the `gh-pages` branch. `yarn deploy` still works for
a manual push from a workstation.


### The scripts

```
npm run help
```

prints the same list this section holds, in the terminal, where it is needed.
`npm run` alone lists the names; `help` says what they do, which is the part
that is hard to remember three weeks later.

One thing worth knowing before it bites: arguments go after `--`.

```
npm run export -- var eng          right
npm run export var eng             npm keeps them, the script gets nothing
```

Every script, in the order they stand in `package.json` — which is the order
they are reached for, not the alphabet.

**Local — the pair, in two terminals.** Nothing else is needed to work on the
course.

| | |
|---|---|
| `watch` | rebuilds the page, and the bundles, the moment `content/` or `src/` changes |
| `start` | serves `public/` on localhost:8181 and reloads the tab after every rebuild |
| `help` | this list, in the terminal |

**Checks.** `check` is the one CI runs; the others answer a single question
each, when that question comes up.

| | |
|---|---|
| `check` | all three at once: `lessons:check`, `blocks`, `workers` |
| `lessons:check` | is everything in `public/lessons/` what `content/` would build? Writes nothing |
| `blocks` | does the block template swallow anything inside a line |
| `workers` | run the built workers: menu, lesson, search, cache |
| `demos` | do the answers in `~~~demo` blocks match what the code actually prints |
| `links` | every link in every lesson (`-- --net` also asks the addresses whether they answer) |
| `orphans` | pages nothing links to, and menu items leading nowhere |
| `order` | links to lessons that come later in the course than the page linking to them |

**Building.** Day to day `watch` runs these; by hand they are for a deploy from
a workstation, or after a change the watcher does not see.

| | |
|---|---|
| `lessons` | `public/lessons/` from `content/`, all three languages (`-- <page>` for one) |
| `content` | `lessons`, then the page registry and the version map — no webpack |
| `prod` | webpack: `index.js`, `main-menu.js`, `donate.js` |
| `full` | everything, in the one order that works (see above) |
| `sw-identity` | writes the version and date the footer prints |
| `icons-worker` | builds `icons.worker.js` |
| `content-worker` | the page registry, then `content.worker.js` — needed after editing the menu or the keywords |
| `service-worker` | the cache version map, then `service-worker.js`; it hashes the bundles, so it runs last |

**Translation.** The long way round is in [Translation](#translation); these
are the commands it uses.

| | |
|---|---|
| `i18n` | what is translated and what is not (`-- --next`, `--todo`, `--done`) |
| `i18n:check` | translations that no longer match the Russian they were made from |
| `export` | `-- <page> <lang>` — the untranslated parts, in a form DeepL accepts (`--all`, `--phrases`) |
| `import` | `-- <page> <lang>` — the translation back in, with the checks that refuse a broken one |
| `phrases` | rebuild the phrase book of repeated lines |
| `dedupe` | move repeats out of the pages into the phrase book (`--write`) |
| `repair` | translations filed under the wrong key (`--write`) |
| `links:translated` | find the translated version of an external page (`--write`) |

**Markup and content tools.** Each one reports what it would do and changes
nothing until `--write`.

| | |
|---|---|
| `extract` | `-- <page> --write` — split a draft into a skeleton and a message file |
| `console-headers` | captions above `~~~console` blocks: which of them are redundant (`--write`) |
| `black-blocks` | multi-line `••…<br />…••` into a proper `••••` block (`--write`) |
| `black-fragments` | put the `⟦fN⟧` keys back into black blocks (`--write`) |
| `bare-fragments` | take the formatting out of the fragment table (`--write`) |
| `sort-messages` | put the keys of a message file back into page order (`--write`) |
| `rainbow` | the rainbow patch for a lesson's headings (`--write`) |
| `icon` | add an icon to the icon worker |
| `areas` | a draft of which areas of the course a lesson belongs to (`--write`) |
| `keywords` | a draft of a lesson's search keywords (`--all`, `-- <page>`) |
| `toc` | rebuild the table of contents of this README |
| `api-host` | `-- <url>` — point the lessons at another sandbox (`--write`) |

**Releasing.**

| | |
|---|---|
| `bump` | move the version in the footer — see [The version in the footer](#the-version-in-the-footer) |
| `deploy` | push `public/` to `gh-pages` by hand; normally CI does it on a push to `master` |
| `staging` | the same, to the staging repository |

**Rarely.**

| | |
|---|---|
| `install:all` | install the root project and the three workers from the lockfiles |
| `clean` | delete the built bundles and the content cache, to build them again from nothing |

## Where to edit

> **Never edit anything under `public/lessons/`.** It is written by the build,
> and an edit there disappears the next time anything is built — silently, with
> no error and no mention. If a change had no effect, this is the first thing
> to check.

Everything is edited under `content/`:

| To change | Edit |
|---|---|
| the words of a lesson | `content/messages/<page>.json` |
| the markup of a lesson | `content/lessons/<page>.md` |
| a repeated phrase | `content/phrases.json` |
| the 404 | `content/lessons/404.md` — an ordinary lesson |
| the "not translated yet" notice | `content/static/<lang>/not-translated.md` |
| the offline notice | `content/static/offline.md` |
| a new lesson | `content/drafts/<name>.md`, then extract it |
| the look of anything | `src/styles/<name>.js` — see below |

Then `npm run lessons`, or leave `npm run watch` running and it happens by
itself.

Four things a lesson needs are not under `content/`, and they are the ones
people hunt for:

| To change | Edit |
|---|---|
| a running demo — the `{{{name.js}}}` blocks | `public/lessons/js/<name>.js` |
| **keywords** — what the search box matches a lesson by | `content-worker/src/assets/keywords.js` |
| the menu: sections, order, titles | `content-worker/src/assets/mainMenu.js` |
| which areas a lesson belongs to | `content/areas.json` |

The demos are the exception to "never edit under `public/`": they are source
that happens to live in the output folder, and nothing generates them. The
other three are read by the content worker, so a change there needs
`npm run content-worker`, or `npm run full`.

`npm run lessons:check` answers the question directly: it compares every built
page with `content/` and names anything that disagrees. CI runs it too, so a
page built from stale sources cannot reach the repository.


## Writing a lesson

A lesson is a `.md` file in `content/lessons/`, written in the markup below.
It is not Markdown — the syntax is the project's own, parsed by
`src/helpers/page`.

### Blocks

Each of these is recognised before anything else and rendered as a unit.

| Syntax | Renders as |
|---|---|
| <code>~~~js … ~~~</code> | a code sample (the language tag is optional) |
| <code>~~~demo … ~~~</code> | a console session that types itself — see below |
| <code>~~~tests … ~~~</code> | a block of questions, shown one at a time — see below |
| <code>~~~~ … ~~~~</code> | a runnable script, collapsed |
| `{{{ … }}}` | console output |
| `^^^[Title]` … `^^^` | a spoiler; the title is shown, the body unfolds |
| `@@@@` … `@@@@` | a grid — images and captions laid out in columns |
| `♣♣♣♣` … `♣♣♣♣` | a question whose options are sentences — see below |
| `♠♠♠♠` … `♠♠♠♠` | broken code the reader repairs, and the checks that grade it |
| `!![a.svg, b.svg, c.svg]` | a slider |
| `\| a \| b \|` on consecutive lines | a table |
| `____________` | a horizontal rule |

### Lines

| Syntax | Renders as |
|---|---|
| `# … ###### …` | headings, six levels |
| `♦♦♦4♦♦♦` | the heading of an example block — see Components |
| `※※※tests quiz/var※※※` | a link button — see Components |
| `☼☼☼ text ☼☼☼` | a slogan |
| `→→→ question \| variant, variant \| answer →→→` | a quiz |

The answer of a quiz has to match one of its variants exactly. A variant may be
quoted — `'Google'` — and the quotes are consumed as attribute delimiters, so
the answer is written without them.

The question is read as whatever is left when the answer and the variants have
been taken off the end, so a question may contain a pipe of its own:
`[!!{}] || true | [true], true, NaN | [true]` asks what it looks like it asks.
The variants and the answer may not — a pipe there is still a separator.

`npm run blocks` reads every question the way the renderer does and says so if
one has lost its choices, or if its answer is not among them.

### A question with long options

The line above works because every field on it is a word long. A question whose
options are whole statements, each with a reason it is right or wrong, does not
fit on a line — that is nine fields and some nine hundred characters — so it is
written as a block, one option to a line:

```
♣♣♣♣
? Какое из утверждений верно для Class Expression?
+ Оно может быть именованным или безымянным и не подвергается хостингу.
= Верно! Имя выражения класса доступно только внутри самого класса.
- Оно обязательно должно иметь уникальное имя.
= Неверно. Class Expression может быть анонимным: ~const C = class {}~
♣♣♣♣
```

Four marks, each a character and a space:

| | |
|---|---|
| `?` | the question. Repeat the mark to carry it over several lines. |
| `+` | the right option. Exactly one to a question. |
| `-` | a wrong one. |
| `=` | why the option above it is right or wrong. Optional. |

The answer is a mark, not a copy. `→→→` names its answer by writing one of the
variants out a second time, and the two have to stay identical — a translator
who rewrites `"0"` as `„0“` breaks the test silently, which is what the quiz
check in `npm run import` exists to catch. Here there is nothing to match: the
`+` lives in the skeleton, where no translation can reach it.

Each line is ordinary prose and gets a key of its own, the same as a line of a
black block. A `~~~tests` block, by contrast, is lifted out whole as code — the
questions inside one are not translated at all.

One `♣` block may hold several questions: a new `?` after the options starts the
next. When it does they are shown a card at a time by `test-series`, with its
counter and its score.

**A question may carry the program it is about.** Written into the question's
own line a program arrives as one unbroken string — `console.log(1);
setTimeout(() => console.log(2)); …` — and there is nothing to read. So the
listing is an ordinary `~~~js` block standing inside the `♣` block, between
the `?` and the options:

```
♣♣♣♣
? Что выведет консоль?

~~~js
console.log(1)

setTimeout(() => console.log(2))
~~~

+ 1, 4, 3, 2
= Сначала до конца отрабатывает текущий скрипт…
- 1, 2, 3, 4
= Так было бы, если бы setTimeout вызывал колбек сразу…
♣♣♣♣
```

It belongs to the question it stands in, not to the page: the card shows it
above itself, coloured the way the lesson colours its code, and unfolds it
when that question comes up and folds it away when the series moves on. A
question without a listing shows none.

This is why `Quiz` is matched before the code fences in `pageRegExpr` — were
it the other way round, the listing would be lifted out of the quiz as a block
of its own and left standing on the page under a question it no longer
belonged to.

Only short fragments belong inside the question line itself — `typeof 10n`,
`x++`, the name of a method.

A card that explains itself waits for the reader. The short form moves on by
itself after a pause — there is nothing to read but a colour — and the pause is
drawn as a bar draining under the counter, so that the card leaving is
something the reader was told about rather than something that happened. A card
with explanations puts up a **Далее** button instead and waits to be pressed. A
single question has neither: nothing follows it.

Inline code inside an option is drawn in colour without its pale box, which
belongs on a light ground. That is in `src/styles/quizStyles.js`, with the rest
of the card's styling.

`npm run blocks` checks every `♣` block: that each question has at least two
options and exactly one `+`, that no `=` stands before the option it explains,
and that no line inside the block is missing its mark.

### Code the reader repairs

A `♠` block is an exercise: code with something wrong in it, an editor to fix
it in, and checks that say how well it was fixed.

```
♠♠♠♠ Клик по кнопке должен менять надпись на ней самой. Почини обработчик.
class CustomButton {
  …
}

const btn = new CustomButton('Click me!')
???
? 2 | кнопка появилась на странице
document.querySelector('button') !== null

? 4 | клик увеличивает счётчик
document.querySelector('button').click()
btn.clicks === 1

? 2 | контекст связан полем-стрелкой, а не bind
/handleClick\s*=\s*[(\w$]/.test(SOURCE) && !/\.bind\s*\(/.test(SOURCE)
♠♠♠♠
```

The opening fence carries the task. Then the code, exactly as the reader first
sees it. Then `???` alone on a line, and after it the checks.

A check is a `?` line — how many points, a pipe, and what the reader is told is
being tested — followed by the JavaScript that decides it. The last line of
that JavaScript is the verdict: true if the check passed. Any lines before it
are there to make something happen first, like clicking the button.

#### What a check is handed

`SOURCE` is the text the reader wrote, which is how a check can ask whether a
repair was done elegantly and not only whether it was done.

`OUTPUT` is what the code printed — an array of lines, in the order
`console.log` printed them, with `OUTPUT.sync` saying how many of them came
out synchronously, while the script itself was still running, and
`OUTPUT.micro` how many followed from the microtask queue, before the first
task. The recorder is in place before the code runs, because afterwards is too
late, and so is the marker that divides the two: a timer registered before the
code is the first task after it, so whatever was printed before it fired was
printed either synchronously or by a microtask.

`TASKS` and `MICROTASKS` are how many of each the engine actually ran while
the code worked. They are counted in the frame, on the way through
`setTimeout`, `requestAnimationFrame`, `queueMicrotask` and
`Promise.prototype.then` — not by the exercise, which is the point: a counter
living in the exercise can be driven by the exercise. A repair that calls the
ticking function from inside its own loop makes that counter climb to twenty
thousand while the browser never gets a single turn, and `TASKS` still says
one.

That is how "is this a microtask" becomes a question about behaviour. Asking
the source instead — does the repair mention `queueMicrotask` or `.then` —
is worth nothing: `new Promise(fn)` runs `fn` on the spot, and
`.then(new Promise(fn))` hands `.then` an object rather than a function, so
a repair can be full of promise vocabulary and not queue a single microtask.
`OUTPUT.micro` counts what actually went through the queue, and an `await`
between two lines counts the same as a `queueMicrotask` around them.

And whatever the code declared: a check runs inside the frame, so it can read a
`const`, a `let` or a function from the exercise by name, which is how a
counter in the code can be asked how many turns it got.

#### What the reader sees

Under the checks, the report shows what the code printed, line by line, each
line marked with where it came from: in the script, as a microtask, or after
the first task. Without it an exercise about order can only be read with the
console open, and a check that counts synchronous lines looks like a quibble —
the reader sees that line three was printed, not that it was printed too early.

#### When the checks run

Once the frame has gone quiet: nothing scheduled and no new line since the last
look. Both halves are needed — an exercise can print nothing until its very
last step, so silence alone does not mean finished — and the component knows
what is scheduled because it counts the calls to `setTimeout`,
`queueMicrotask` and `requestAnimationFrame` the code makes.

After four seconds the checks run anyway, so code that never stops cannot hold
them hostage, and the report says the code was still running and the score is
incomplete. Four seconds because a repair that cuts a long job into very small
pieces pays four milliseconds of timer clamping for each piece and is honestly
slow: it should be graded on what it computed, not on how patient the component
is.

That is what makes an exercise about queues gradeable. The Event Loop lesson
ends with two of them. The first asks for five lines in a given order:

```
? 4 | строки идут в порядке 1 → 2 → 3 → 4 → 5
OUTPUT.map((line) => (line.match(/^\s*(\d)/) || ['', '?'])[1]).join('') === '12345'

? 2 | первые две строки напечатаны синхронно
OUTPUT.sync === 2

? 4 | шаги 3 и 4 прошли очередью микротасков: они напечатаны до первой задачи
OUTPUT.micro === 2
```

The second hangs a long job on the microtask queue, where it starves a timer of
its turns, and asks for the job to be cut into pieces instead. Its checks read
the exercise's own variables — the sum it computed, and the number of turns the
timer got:

```
? 3 | сумма досчитана до конца и верна
sum === 200010000

? 5 | браузер получал ход, пока работа шла: он успел взять не одну задачу, а много
TASKS >= 10

? 2 | длинная работа больше не висит на очереди микротасков: движок их почти не выполнял
MICROTASKS <= 100
```

The third asks for three parts that arrive in one order to be printed in
another — the order they were asked for — and for the moment they have all
arrived not to be guessed by the clock. That last one is what a source check is
for, since no behaviour distinguishes a correct answer from a correct answer
that waited long enough:

```
? 3 | готовность не угадана по часам: своего таймера в коде нет
(SOURCE.match(/setTimeout|setInterval/g) || []).length <= 1
```

#### Where the code runs

In an iframe of its own. `{{{…}}}` runs a demo with `eval` in the lesson's own
window and rewrites `document.body` to mean a box below the button; that is
fine for code the course wrote, and not fine for code the reader wrote, which
would be editing the page around it. The frame gives it a document to append
to and a window to throw in, and because it is same-origin the checks can look
inside afterwards. A fresh frame is built for every run — a repair that works
only because the previous attempt left something behind is not a repair.

#### Why the code is not compared with a correct version

Because there is rarely one. The exercise above has at least three correct
repairs — a class field arrow, a bind in the constructor, a wrapping callback
— and a text comparison rejects two of them.

So the checks run the code and ask what it did. Every repair that works passes,
which is the honest answer to *did I fix it*.

That leaves what a text comparison was good for: telling an elegant repair from
one that merely works. A bind is the ugly way to do this and should not score
what a class field scores. So each check carries a number, and a check may read
`SOURCE`, the text the reader wrote, instead of the behaviour. On the exercise
above a class field scores 12 of 12 and a bind scores 10 — the code works, and
it could have been written better, and the reader is told both.

`npm run blocks` checks every `♠` block: that the code and the checks are
divided by `???`, that the code is not empty, that there is at least one check,
and that each check has points, a name, and a body.

### A console session

A `~~~demo` block is a console session, and it plays itself: the reader clicks
the ► button, each command is typed in character by character, and the answer
appears after it.

```
~~~demo
> var alpha = 1
< undefined
> alpha === '1'
< false
> alpha == '1'
< true
> alpha.toUpperCase()
! TypeError: alpha.toUpperCase is not a function
~~~
```

Four marks, each a character and a space:

| | |
|---|---|
| `>` | what was typed in |
| `<` | what the console answered |
| `!` | what it complained about — drawn on red, with the error icon |
| `?` | what it warned about — drawn on yellow, with the warning icon |

#### The same session in a terminal

`~~~bash` plays it in a terminal instead of the browser console, and adds two
marks: `$` for a line typed at the shell, and `...` for a line that continues
the command above — the prompt node shows while a statement is unfinished, so a
session can be copied out of a terminal and pasted in unchanged. Several `>`
lines in a row still mean the same thing, which is how the sessions written
before this one read.

A command of several lines is not typed out in a terminal — it appears at once,
because that is what pasting a class definition into a REPL looks like. Nobody
types one a character at a time, and watching it done took seventeen seconds
where the session now plays in eight. A command on one line is still typed:
that one is somebody typing.

```
~~~bash Приватные поля
$ node
> class User {
>   #secret = 'pin'
>   get secret () { return this.#secret }
> }
< undefined
> const user = new User()
< undefined
> user
< User {}
> user.secret
< 'pin'
> user.#secret
! SyntaxError: Private field '#secret' must be declared in an enclosing class
~~~
```

Worth having because a browser console is not the language. It lists a private
field in the object it prints and hands it over when asked for it from outside
the class; node prints `User {}` and refuses, which is what the language says.
A lesson about `#private` has to show a terminal to be telling the truth.

The word is `bash` rather than `node` because the block is a terminal and node
is only what was run in it — the same block shows a webpack build, a git
command, an npm script.

It is the same component and the same tokenizer, but a terminal is coloured far
more sparingly than devtools: node leaves the code it echoes plain and paints
only the value it prints back — green for a string, yellow for a number, grey
for `undefined`. Text a program wrote rather than a value it returned — a
`console.error`, the banner node opens with — stays plain, the way it is in a
terminal, and so does a complaint: `!` and `?` draw the red and yellow panels
in a browser demo, and in a terminal only say what the line is, for the author
and for `npm run demos`, while it is printed white with everything else. What
else differs is the prompts — `$` for the shell in green, `>` for the REPL, `...` for a statement it
is still waiting to see the end of — and that an answer carries no mark at all,
because a REPL prints the value on a line of its own.

The prompt left at the end follows where the session got to. A block that typed
`$ node` and went on from there ends on `>`, because that is what node leaves
you looking at; one that only ever ran shell commands ends on `$`:

```
~~~bash Ветка и сборка
$ git status
< On branch master
$ npm run lessons
< 163 pages
~~~
```

The bar above it carries the bash icon, and so does the button that opens it,
on black in place of the orange ► a browser demo starts on. A block with no
words after the fence is captioned "Терминал" rather than "Демо в консоли", in
the language being read.

`npm run demos` checks these too, and more exactly than the browser ones: it
runs the commands in node already. A `$` line is not JavaScript, so the step it
opens is skipped rather than run.

The last two work in a `~~~console` block as well, which is where most of the
course's errors are: a line beginning `!` or `?` becomes the red or the yellow
paragraph and nothing else is done to it. They used to be written out by hand —

```
<p class="error-message">Uncaught TypeError&colon; func is not a function</p>
```

— which meant remembering the class name, and writing every colon in the text
as `&colon;` so that the key-and-value colouring below would not cut the markup
in half. It did cut it, wherever a real colon was left in. Twenty-five lines
were written that way and are now written `! Uncaught TypeError: func is not a
function`.

**Nothing is said about colour.** `var` is a keyword, `alpha` a name, `1` a
number, `'1'` a string, `false` a value the console printed rather than one the
reader typed — all of that is worked out from the text, and each gets the
colour it has in DevTools. Values in an answer are coloured differently from
the same values in a command, which is what the palette was always for.

That is also why the quotes are worth writing as the console writes them:
`provider` on its own answers `'Google'` and is coloured as a string, while
`console.log(provider)` prints `Google` bare.

**Several `>` lines in a row are one command**, entered over several lines the
way Shift+Enter does it in a real console. The prompt is drawn once, the
indentation is kept as written, and the whole command is typed before any
answer appears:

```
~~~demo
> function sigma () {
>   return Math.random() * 1000
> }
< undefined
~~~
```

Marking the answers is what makes that work: without a `<`, a line that is not
a command could be either the next line of one or the answer to it, and no
amount of guessing settles it.

One limitation, shared with every `~~~` block: the content may not contain a
tilde, because that is what closes the fence.

It starts on the same ► button the `{{{…}}}` demos use, in #f50 rather than
their blue so the two are told apart. Closed, the button and its caption are
all there is — the console chrome opens together with the console under it.
The caption says "Демонстрация в консоли" in the reader's language; to name it
something else, write the name after the fence:

```
~~~demo Сравнение == и ===
> 1 == '1'
< true
~~~
```

Before this, a demo was a template in `src/templates`: a paragraph per line, a
span per token, `visibility: hidden` on every one of them and the colour class
chosen by hand — a hundred and seventy lines of HTML for eight commands. Being
in `src/`, it was compiled into the bundle, so a lesson could not carry its own
demo and a new one meant a webpack build. All thirty-two were read back out
into blocks and the templates deleted; a `~~~demo` block is content, and needs
no build beyond `npm run lessons`.

```
npm run demos
```

runs every session in every lesson and compares each `<` with what the code
actually does. A block copied from the one above it with a value left unchanged
is a wrong promise on a page somebody is learning from, and nothing else in the
build reads these blocks as code. A value the console draws open — a function,
an object — is counted as unchecked rather than guessed at.

### A block of questions

A run of questions wrapped in `~~~tests` is shown one at a time, with a count
and a score above it, instead of standing on the page as a wall.

```
~~~tests
→→→ Number('5') | 5, '5', NaN | 5 →→→
→→→ Number('') | 0, NaN, undefined | 0 →→→
→→→ Number('5a') | 5, NaN, undefined | NaN →→→
~~~
```

The header is the count on the left — `2 из 3` in the reader's language — and
two scores on the right, right answers on green and wrong ones on red.
Answering slides the card up and brings the next one in. After the last, a card
lists the questions that were missed, with what was chosen and what was right,
and offers to start again.

**Only wrap what is meant to be a quiz.** A lesson writes questions two ways
and means different things by them: Boolean has twenty-nine of them, each
standing after the paragraph it checks, while Explicit-type-conversion ends
with thirty-one in a row. The first is the lesson asking whether you followed
and belongs where it is; the second was two thirds of the page — 9500 pixels,
a dozen screens of scrolling — and is a quiz. Wrapping the first kind would
make a more compact lesson and a worse one.

A question outside a `~~~tests` block is rendered exactly as before, on its
own. Nothing changes for it.

### Components

Some constructs are not markup at all: they name a component, and the renderer
draws the whole thing. The lesson writes only what changes.

| Syntax | Component | Draws |
|---|---|---|
| `♦♦♦4♦♦♦` | `createExampleHeader` | the heading of an example block: bordered panel, coffee cup, the word for the current language, the number |
| `※※※tests quiz/var※※※` | `createLinkButton` | a button to the tests or the exercises: briefcase icon, the word for the current language, the address you give it |
| `☼☼☼ text ☼☼☼` | `funny-slogan` | a slogan |
| `→→→ question \| variants \| answer →→→` | `test-component` | a quiz, short answers |
| `♣♣♣♣` … `♣♣♣♣` | `quiz-card` | a quiz whose options are sentences, each with its reason |
| `♠♠♠♠` … `♠♠♠♠` | `code-fix` | an editor holding code with something wrong in it, and a score |
| a `~~~demo` block | `console-demo` | a console session written in the lesson |
| a `~~~bash` block | `console-demo` | the same session in a terminal |
| a `~~~console` block | `createConsoleHeader` | the heading above console output: bordered panel, console icon, the words for the current language |
| `••••` … `••••` | `createBlackBlock` | several lines on the black ground |

`♦♦♦4♦♦♦` replaces what the lessons used to spell out by hand:

```
◘◘![ico-25 cap] **Пример 4**◘◘
```

That line was written 45 times across four pages, and the only thing that ever
differed was the number. Worse, it was 45 separate things to translate, each
sent to DeepL without any context — which is how one course ended up with
"Example", "An example" and "Sample" on neighbouring pages. The word now lives
in `src/configs/pageLabels.js` and is chosen when the page renders, so it never
reaches a translator and never appears in a message file.

`※※※` takes a kind — `tests` or `exercises` — and an address, and the address
is any target a link accepts: `quiz/var`, `page/hw-01`, an http one. It replaces

```
[![ico-30 hw] **Тесты**](quiz/var)
```

which was written on thirty pages. Half of them had the word in bold and half
did not, which nobody meant as a distinction, and each one was a separate thing
to translate.

Adding a component of your own is three small pieces:

1. the words it needs, in `src/configs/pageLabels.js`, one entry per language
2. `src/helpers/page/create<Name>.js`, exporting a function of the same name
   that returns an element — the folder is collected automatically, there is
   nothing to register
3. a branch in `src/helpers/page/parseLine.js` that recognises the syntax and
   calls it

Pick a symbol nothing else uses, and repeat it three or four times the way the
existing ones do — the parser looks at the start of a line, so a stray `♦` in
prose is harmless but a line starting with one is not.

`••••` is the block form of `••one line••`. The inline one holds a single line,
so anything longer had to be written as one message with `<br />` between its
lines:

```json
"p104": {
  "ru": "••![ico-20 speach] В следующем примере<br />вызовем методы …<br />…••"
}
```

— unreadable in the message file, and a translator had to take the whole
paragraph in one bite. Fenced instead, every line is an ordinary line: its own
key, its own translation, with bold, icons and inline code as anywhere else.

```
••••
{{p228}}
{{p229}}
{{p230}}
••••
```

A blank line between them is spacing. The fences are markup, so the extractor
steps over them the way it steps over `@@@@`. A component like this one is a
block rather than a line, so it is registered in `src/configs/pageRegExpr.js`
instead of `parseLine.js` — the dispatcher calls `create<Name>` for whatever
the entry is called.

The block opens with a speech bubble by itself, so it need not be written out.
The opening fence names something else when something else is wanted, the way
`@@@@3` names a column count:

```
••••          ![ico-20 speach], the default
•••• bash     a terminal
•••• none     no icon
```

Of the 207 black lines in the course 75 carry a terminal icon and 106 carry
none, so this really is a default and not a rule. A first line that writes its
own `![ico-NN name]` keeps it and the default stays out of the way, which is
how a size other than 20 is asked for.

One thing to remember: icon styles are requested by scanning the page text for
`![ico-NN name]` markers. A component that draws an icon without writing such a
marker has to ask for it in `getIconList.js`, or it renders blank.

#### Colour on the black ground

Three accents, and a word takes one by being emphasised the usual way:

| Written | Colour | Looks like |
|---|---|---|
| `_слово_` | `#fa0` amber | italic, normal weight — a term being named |
| `**слово**` | `#f50` orange | bold, upright — a word being stressed |
| `**_слово_**` | `#09b` blue | bold italic — the strongest of the three |

Each is one class carrying the whole look — colour, weight and slant together —
`accent-amber`, `accent-orange`, `accent-blue` in `blackClass.js`, writable by
hand as well. Inside a black block the emphasis already in the text picks the
class up on its own, which is why none of the seventy highlights in the course
had to be edited to get its colour.

Outside a black block the same markup stays plain bold and italic: these three
are chosen to be legible on `#000` and would be shouting on the page.

### Inline

| Syntax | Renders as |
|---|---|
| `**bold**` | bold |
| `_italic_` | italic |
| `~code~` | inline code |
| `^^small^^` | smaller text |
| `↑↑sup↑↑` `↓↓sub↓↓` | superscript, subscript |
| `••…••` | a dark panel |
| `◘◘…◘◘` | a bordered panel |
| `§§…§§` | a rule: thick coloured border on the left, a light tint behind |
| `○○…○○` | a slogan block |
| `◧` `◨` | the `\|\|` operator, which cannot be written directly |


**A single character between markers now works.** `~.~`, `**i**`, `_2_`. It used
to need two, which left the markers in the text and paired one of them with the
next one along — 703 broken tags across 600 lines.

**Underscores inside a word are not italics.** `__proto__` and a URL with
`pikachu_2_by_name` in it are left alone; an italic marker has to sit outside a
word on both sides. Use `~code~` for identifiers regardless — it says what they
are.

### Images

```
![](illustrations/dog.png)      images/lessons/dog.png
![](images/car.gif)             images/car.gif
![](slogans/funcs-rule.svg)     images/slogans/funcs-rule-en.svg
```

Paths are resolved through `createPath`, which knows a handful of aliases:
`images`, `illustrations`, `slogans`, `icons`, `sounds`, `lessons`, `help`,
`files`, `page`, `external`.

**A picture whose content changes needs a new name.** The service worker holds
images as settled: `unvalidated` lists `image`, so a cached picture is handed
back without ever being checked again, and `versions.json` — the map that
would catch a change — covers lessons only. Replace a drawing in place and
every reader who has already opened that page keeps the old one, for as long
as their cache lives. So when a screenshot is retaken or a drawing redone,
save it under a new name and point the lesson at it: the stale copy is then
simply never asked for again. (Versioning images instead would add several
hundred entries to a file that is fetched, uncached, on every page load.)

**`slogans` chooses the language for you.** Every slogan is one drawing
lettered twice and lives in `public/images/slogans/` as a pair:

```
funcs-rule-en.svg    funcs-rule-ua.svg
```

The lesson names the drawing, never a copy — `![](slogans/funcs-rule.svg)` —
and the reader's language picks the file: `-ua` in Ukrainian, `-en` everywhere
else, Russian included. A slogan that has not been lettered in Ukrainian yet
falls back to `-en`, so a missing file leaves the page whole rather than empty.

To add one, drop the two files into `public/images/slogans/` and refer to the
bare name. There is no list to update — except `initialCachedFiles.js`, if you
want the drawing available offline on a first visit.

**A picture taller than the screen gets a window of its own.**

```
![scroll](illustrations/lighthouse-report.png)
```

The same addresses and the same aliases; what changes is that the reader
scrolls the picture inside a framed box instead of scrolling the page past
it, and the grip in the bottom right corner makes the box taller. The line
stands alone and the slot says `scroll` and nothing else, because `![anything]`
elsewhere in a line is an icon.

On a narrow screen the picture keeps its own size and the box scrolls sideways
as well: a report squeezed into 320 points is a picture of a report, not a
report. So this is for one tall drawing or screenshot — a report, a listing, a
panel photographed from top to bottom — and not for a gallery; several
pictures in a row are `!![one.png, two.png]`, the slider.

### Icons

Icons are inlined by the icon worker, so they cost no request:

```
![ico-70 octocat]    ![ico-40 octocat]    ![ico-25 octocat]
![ico-50 octocat]    ![ico-35 octocat]    ![ico-20 octocat]
![ico-30 octocat]
```

The number is the size in pixels, the name is one of the list below. A name the
worker does not know draws an empty span of that size and says nothing, which is
how 379 blank icons once accumulated across 53 pages without anyone noticing.

Adding one:

```
npm run icon public/icons/toilet.svg
npm run icon public/icons/mdn.svg mozilla    # when the written name differs
npm run icons-worker
```

The file is encoded into a module under `icons-worker/src/assets/` — the worker
hands back data URIs rather than fetching files, so the icons work offline — and
a name that cannot be a JavaScript identifier, `arrow-right`, gets an alias in
`configs/icons.js` written for it.

| name | also written as |
|---|---|
| `ambulance` |  |
| `arrow_right` | `arrow-right` |
| `atom` |  |
| `bad_hand` |  |
| `bash` |  |
| `book` |  |
| `books` |  |
| `hw` | `briefcase` |
| `cap` | `cup`, `coffee` |
| `curl` |  |
| `db` |  |
| `debug_button` | `debug-button` |
| `debug_paused` |  |
| `debugger_panel` |  |
| `disabled` |  |
| `draw_io` | `draw-io` |
| `egg` |  |
| `endpoint` |  |
| `mail` | `envelope` |
| `err` | `error` |
| `yes` | `exclamation` |
| `eyes` |  |
| `firebase` |  |
| `folder` |  |
| `folder_open` | `folder-open` |
| `folder_open_active` |  |
| `folder_outline` |  |
| `git` | `git-ver` |
| `github` |  |
| `exelent` | `thumbsup`, `good_hand` |
| `google` |  |
| `google_maps` | `google-maps` |
| `ok` | `green_ok`, `green-ok` |
| `home` | `house` |
| `icon` |  |
| `json_placeholder_logo` |  |
| `link` | `link-ico` |
| `link_dark` |  |
| `link_grey` |  |
| `link_transparent` |  |
| `console` | `mdi_console`, `mdi-console` |
| `file` | `memo` |
| `mozilla` |  |
| `no_entry` |  |
| `node` |  |
| `npm` |  |
| `octocat` |  |
| `good` | `ok_hand`, `white_check_mark` |
| `dir` | `opened`, `open_file_folder` |
| `open_folder` |  |
| `open_in_new` | `open-in-new` |
| `paper` | `page_facing_up` |
| `page_next` | `page-next` |
| `page_previous` | `page-previous` |
| `paperclip` |  |
| `pen` |  |
| `pencil` |  |
| `plunker` |  |
| `require` | `point_up` |
| `postman` |  |
| `pin` | `pushpin` |
| `question` |  |
| `close` | `negation`, `red_cross` |
| `reload` |  |
| `replit` |  |
| `wait` | `clock`, `hourglass`, `sandwatch`, `sand_watch`, `sand-watch` |
| `sass` |  |
| `mag` | `search` |
| `self` |  |
| `slider_1` | `slider-button` |
| `slider_2` |  |
| `speach` | `speech` |
| `study` | `mortar_board` |
| `sublime` |  |
| `swagger` |  |
| `menu-icon-image` | `table_of_contents` |
| `menu-symbol` | `table_of_contents_white` |
| `toilet` |  |
| `trophy` |  |
| `warn` | `warning` |
| `webpack` |  |
| `wink` | `smile`, `emotion` |
| `wrench` |  |
| `youtube` |  |

### Links

```
[►►►Boolean►►►](page/Boolean)                     next page
[◄◄◄Variables and data types◄◄◄](page/var)        previous page
[%%%w3schools%%%](external/w3-comparison)         external reference
[:::Sandbox example:::](https://plnkr.co/edit/…)  sandbox
[![ico-30 hw] Tests](test/assignments)            an icon as the label
```

![](https://garevna.github.io/js-samples/images/links.png)


### Checking the links

```
npm run links          every link, resolved the way the renderer resolves it
npm run links -- --net  also ask the addresses whether they answer
```

A target is not a URL but a small language: `page/var` is another lesson,
`external/mdn-string` is a name in `src/configs/externalLinks.js`,
`images/x.png` is a file in `public/`. Each kind fails differently and all of
them fail quietly — the page renders, the anchor is there, it goes nowhere. The
checker resolves all of them, and follows `page/lesson#heading` down to the
heading.

Two things it knows about the markup itself. A target cannot contain `)` —
the anchor expression stops at the first one — and it cannot contain a space.
A space at the end used to be a deliberate workaround, from when the renderer
cut one character off every external address; a space in the middle is usually
a Markdown link title, `[text](url "title")`, which this markup has no notion
of, so the title becomes part of the address.



### Links in another language

A lesson linking to `en.wikipedia.org/wiki/Idempotence` should send a Russian
reader to `ru.wikipedia.org/wiki/Идемпотентность`. The address cannot simply
have its language swapped — Wikipedia titles its articles differently in every
language, and MDN has a Russian translation of some pages and not others — so
each candidate is asked rather than guessed:

```
node tools/i18n-links.js           what it finds
node tools/i18n-links.js --write   write src/configs/localizedLinks.js
```

Wikipedia answers through its langlinks API, which gives the real title. MDN
answers 200 for `/ru/…` when the page is translated and redirects to `/en-US/…`
when it is not; there is no Ukrainian MDN at all, so Ukrainian readers get the
English page.

Write the **English** address in the lesson. The renderer looks it up when it
draws the link, so one address serves all three languages, and it covers both
the addresses written in lessons and the ones behind `external/`. A link
written straight to `/ru/…` would stay Russian on the English page.

Re-run the tool after adding links. It only ever writes what it could prove,
and it distinguishes three answers that look alike from a distance: no
translation, the site did not reply, and *there is no such article* — the last
one is a broken link, and it found one.


## Translation

The lessons live in three languages. Russian is the source; English and
Ukrainian are translated from it.

### How a page is stored

A page is a skeleton plus one message file holding all three languages:

```
content/lessons/Closure.md      structure: markup, code, {{keys}}
content/messages/Closure.json   the text, in every language
content/fragments/Closure.json  inline code and link targets
content/phrases.json             phrases that repeat across the course
```

The message file is one entry per paragraph:

```json
"p4": {
  "ru": "Замыкание — это функция вместе с её лексическим окружением.",
  "eng": "A closure is a function together with its lexical environment.",
  "ua": ""
}
```

An empty string means nobody has translated it yet. Keeping the three
languages side by side is what makes a translation filed under the wrong
paragraph visible: the Russian it claims to translate sits on the line above.

The skeleton holds everything that is the same in every language — headings,
icons, code samples, tables, links. Only prose gets a key, so a code sample
exists once rather than three times, and a change to the layout reaches every
language at once.

Inside a message, anything a translator must not touch — inline code, a link's
target — is replaced by a `⟦f0⟧` mark and kept in the fragments file. One table
serves all three languages: a translation imported from DeepL carries the
Russian numbering, so `⟦f5⟧` has to mean the same snippet in every language.

The table is `content/fragments/<page>.json` — a plain list, the number in
`⟦f7⟧` being the index. Open it to see what a mark stands for:

```json
["**class**", "strict mode", "use strict", "{ }", "constructor", "window"]
```

**It holds the word, not the way it is drawn.** `~⟦f7⟧~` is a code box in
prose; `**_⟦f7⟧_**` is what the same word looks like inside a black block,
where a code box would be light and a size larger than everything around it.
The fragment used to carry its own `~ ~`, which made the formatting a property
of the word — so on the black ground there was nothing to do but spell the
identifier out, which is exactly what the table exists to prevent.

`public/lessons/{ru,eng,ua}/*.md` are built from these. Do not edit them.

A missing translation falls back to Russian, so a half-translated page works:
the translated paragraphs appear in the chosen language and the rest stays
Russian. There is no need to finish a page in one sitting.


### Keys

A key is an id — `p1`, `p2` — handed out once and never reused. It says nothing
about where the paragraph sits: the order of the page lives in the skeleton,
where you can see it.

```
content/lessons/Closure.md        content/messages/Closure.json
# ![ico-30 study] {{p1}}          "p1": { "ru": "Замыкание", "eng": …, "ua": … }
{{p2}}                            "p2": { … }
{{p3}}                            "p3": { … }
```

Inserting a paragraph renumbers nothing — it gets the next unused number.
Deleting one leaves a gap, which costs nothing. Moving one changes only the
skeleton.

Keys used to be positional: `s3.p2` was the second paragraph of the fourth
section. That is what let 365 translations end up filed under paragraphs they
did not translate — re-splitting a page into different sections moved every
address at once while the translations stayed on the old ones. On async-await
the English for one paragraph sits two sections away from it.

On re-extraction a paragraph is recognised by its Russian text, so it keeps its
id through any amount of moving. Edit the Russian and it becomes a new
paragraph, which is the honest answer: its translation was of the old words.

A quiz is three keys on one line, and the relationship is read from there
rather than from the names:

```
→→→ {{p41}} | {{p42}} | {{p43}} →→→
       question  variants  answer
```

### What to do next

```
npm run i18n                 every page, with coverage per language
npm run i18n -- --next       unfinished pages, fewest segments first
npm run i18n -- --todo       unfinished pages
npm run i18n -- --done       finished pages
```

`--next` is the one to work from: it puts the pages needing the least work at
the top, so a session finishes several pages instead of half-filling a long
one.

### The phrase book

A page that says `или:` eight times used to hold eight keys, each with the
same word in it and each translated on its own. Now the skeleton points at the
book:

```
◘◘{{common.or}}◘◘
```

and `content/phrases.json` holds the phrase once. 322 keys across 89 pages
point at it.

Two sections, because repeating often does not make a phrase the course's.

**`common`** — stock wording turning up in lessons that have nothing to do with
each other. `Пример` is on twenty-two different pages and means the same thing
on all of them. Written as `{{common.example}}`.

A key is named after its English reading, in lower case with underscores:
`{{common.result_in_console}}`, not `{{common.c2}}`. The name is what you read
when editing a lesson, so it has to say what will appear there. One name carries
a leading underscore — `_constructor` — because a plain object already answers
to `constructor`, `toString` and `valueOf` from its prototype; a key by one of
those names would once have resolved to the inherited function instead of the
phrase. The lookup now asks for an own property, so it would fail loudly rather
than write `undefined` into a lesson, but the underscore keeps the question
from arising.

Punctuation belongs to the lesson rather than the entry: `{{common.syntax}}:`
in the skeleton, so one entry serves a heading and a mid-sentence mention
alike. Seven of the twenty-six entries still carry their own colon — `result`,
`result_in_console`, `or`, `or_this`, `after`, `after_example`, `note` — from
before the rule; they are moved as the lessons using them are next edited.

**`topic`** — wording that repeats inside one lesson. `строгий режим:` appears
twelve times, all of them on the page about strict mode. Worth writing once,
but it is that lesson's wording, so the entry records which lessons it belongs
to and the skeleton says `{{topic.t0}}`.

The first version of this table had one section and used repetition as the
whole test, which put `События элементов DOM` in a file called common. The
difference is not how often a phrase repeats but whether the pages it repeats
on have anything to do with each other.

What belongs in the book is **template wording** — a label, a heading, a stock
caption. Not a paragraph. A phrase in the book is edited for every page at
once, which is the point for `Результат:` and a trap for anything you might
want to reword in one place only. Hence the 60-character limit, and hence
`content/phrases-ignore.json`, a plain list of phrases never to share: add a
line there and `npm run phrases` will leave it in the pages.

```
npm run phrases              rebuild the book, and list what it chose
node tools/i18n-dedupe.js    what would move out of the pages (--write to do it)
```

Both sections are translated together:

```
node tools/i18n-export.js --phrases eng
node tools/i18n-import.js --phrases eng
```

Only the words move out of a page. The markup around them — emphasis, a border,
a trailing number — stays in the skeleton, so `Результат`, `**Результат**` and
`◘◘^^Результат^^◘◘` share one translation and keep their own appearance. A
reference is only made when putting the markup back reproduces the original
byte for byte, which is why rebuilding all 167 Russian pages after the change
produced no diff at all.

Ids are assigned once and never reused, because a skeleton points at them. A
phrase that stops repeating keeps its entry rather than leaving a page pointing
at nothing. A phrase carrying `⟦fN⟧` is never shared: that number indexes the
page's own fragment table, and the tables differ from page to page.

### Translating a page

Five steps. Exporting does **not** translate anything — it only writes the text
out for DeepL; importing only files the answer under `content/`. The page on
the site does not change until step 5 has run.

**1. Export.**

```
node tools/i18n-export.js Closure eng
```

Writes `translate/Closure.eng.01.txt` and so on — numbered segments, split into
chunks that fit DeepL's free limit. Already-translated keys are skipped, and so
are segments with nothing to translate in them and phrases the common table can
answer, so what is left is only what actually needs a translator.

The folder is in `.gitignore`: these are working files. Open them from disk;
they will not appear on GitHub.

**2. Translate.** Open a `.txt`, copy all of it, paste into DeepL with the
right target language.

**3. Save.** Put DeepL's answer beside the original with `.out.txt` instead of
`.txt`: `Closure.eng.01.txt` → `Closure.eng.01.out.txt`.

**4. Import.**

```
node tools/i18n-import.js Closure eng
```

Checks each segment, writes the ones that came back intact into
`content/messages/Closure.json`, and says what it refused and why.

**5. Build.**

```
npm run lessons              every page
node tools/i18n-build.js Closure
```

The message file is not what the site serves. This is the step that joins the
skeleton, the messages and the fragments into `public/lessons/eng/Closure.md`,
and until it runs the translation exists only in `content/`. `npm run full`
does it too, so a deploy never ships a stale page — but locally it is easy to
import, look at the site, and conclude that nothing happened.

### What the importer refuses

A machine translator damages some things quietly, so a segment that comes back
wrong is reported and left out rather than written. The page keeps showing
Russian for it, which is recoverable; a broken page is not.

| Checked | Why |
|---|---|
| the key still exists | a page edited after the export — the phrase moved into the book, or the page was re-extracted and renumbered |
| the Russian is unchanged | the export records a fingerprint of what it sent, so a paragraph rewritten since cannot take the old translation |
| the line count | a file that comes back with a different number of lines has been renumbered, and every segment past the change belongs to a different key than its number claims — nothing is imported |
| `⟦f0⟧` placeholders | hidden code and link targets — losing one breaks the page |
| `![ico-20 pin]` names | an icon name is a lookup, and an unknown one silently renders the default icon |
| `**` `_` `^^` counts | an unpaired marker prints literal asterisks; emphasis the Russian had must not go missing |
| `<br>` and other tags | a dropped break runs two lines together |
| URLs | a rewritten link is a dead link |
| quiz answers | the answer must still match one of the variants, and DeepL rewrites quotes |
| segment numbers | a merged pair of lines would shift every later translation onto the wrong key |

Emphasis that DeepL *adds* — a term the Russian left plain coming back bold —
is accepted and listed separately, because rejecting it would leave the
paragraph in Russian, which is worse than a word in bold nobody asked for.

Keep the numbering and one line per segment. The importer matches on the number
and refuses to guess from line order.

The same checks can be run over what is already on disk, which is where they
find things no import would accept today — translations written before a check
existed, and translations filed under the wrong key:

```
npm run i18n:check                      counts per file
npm run i18n:check -- promise --list   the findings themselves
```


### After editing a message file

The pages the site serves are **built** from `content/`. Editing a message
changes nothing until the build runs — this is the single most common way to
lose an afternoon here.

```
npm run lessons
```

That is the whole answer for a text change: edit the `ru`, `eng` or `ua` value
in `content/messages/<page>.json`, run that, reload. It rewrites only the pages
that changed, so it is quick and quiet in git.

To be sure the two are in step:

```
npm run lessons:check
```

It rebuilds every page in memory and compares, without writing anything. A
page listed there is one where `public/lessons/` disagrees with `content/` —
which renders perfectly and shows the wrong text. The same check runs in CI, so
a stale page cannot be pushed.

The full chain, and when each step is needed:

| You changed | Run |
|---|---|
| a message, a phrase in the book, a skeleton | `npm run lessons` |
| a page's structure (added or moved a paragraph) | `node tools/i18n-extract.js <page> --write`, then `npm run lessons` |
| anything under `src/` | `npm run prod` |
| a new page, an icon, a sound, anything cached | `npm run full` |

`npm run full` does all of it and is never wrong; the shorter commands are for
when you know what you touched. Commit `content/` **and** `public/lessons/`
together — both are in the repository, and the check exists to keep them
honest.

### Editing the Russian

Edit the `ru` value in `content/messages/<page>.json` for text, or
`content/lessons/<page>.md` for structure, then rebuild with `npm run lessons`.

Changing a paragraph's Russian does not clear its translation — whether the
translation still says the right thing is a judgement only you can make.
Changing a page's **structure** is different, and needs a re-extract:

```
node tools/i18n-extract.js <page> --write
```

Keys are positional — `s5.p9` is the ninth paragraph of the sixth section — so
inserting one sentence renumbers everything below it. The extractor carries
translations across by matching the Russian text rather than the key, so each
one follows its paragraph to the new number; a paragraph whose Russian actually
changed loses its translation, and only that one. It reports how many of each.

The extractor splits a page and then rebuilds it, comparing the result with the
original byte for byte. A page that fails that check is not written.


### Why there are three copies of every page

`public/lessons/{ru,eng,ua}/` holds a built file per language, and they are
generated — never edited. The translation lives in one place:

```
content/messages/<page>.json     one file, all three languages
        ↓  npm run lessons
public/lessons/ru/<page>.md      three files, which is what the browser asks for
public/lessons/eng/<page>.md
public/lessons/ua/<page>.md
```

Three copies exist because a lesson is fetched as a plain `.md` by the content
worker, at `lessons/<lang>/<page>.md`. There is no server to assemble one on
request — the site is a folder of files on GitHub Pages, so the assembling
happens at build time and the result is committed.

## Working on the course

Changing a lesson rather than writing or translating one — the loop to keep
running while you edit, where the styles actually live, what a change to a
page's structure costs, how a page is added, and how the search finds it.

These five used to sit under Translation, where nobody would look for them.

### Working on the lessons locally

Two terminals:

```
npm run watch      rebuilds a page the moment its source changes
npm start          serves public/ at localhost:8181 and reloads the browser
```

Edit `content/lessons/<page>.md` or `content/messages/<page>.json`, save, and
the page is rebuilt — only that page, in a few milliseconds — and live-server
reloads the tab. Nothing to run by hand.

The watcher writes only when the output actually differs, so a save that
changes nothing leaves the browser alone.

A reload is still a reload: whatever the page was holding - a scroll position,
an open block of questions, something typed into a demo - starts over. When
that is in the way:

```
RELOAD=off npm start
```

The watcher still rebuilds on every save; what stops is the tab being taken
away while you read it. Refresh it when you want to see the change.

**The service worker stays out of the way on localhost.** It caches lessons,
which is the point in production and a trap while writing one: a rebuilt page
would keep coming back from the cache. On localhost it is not registered, and
any registration left from an earlier visit is removed. To test it locally
anyway, in the console:

```
localStorage.setItem('service-worker', 'on')    // reload
localStorage.removeItem('service-worker')       // back to out of the way
```

Nothing about this changes the deployed site.

### Editing the styles

The styles are not CSS files the browser fetches. They are template strings in
`src/styles/*.js`, compiled into `public/index.js` and handed to each
component — most of them render into a shadow root, which is why there is one
file per component rather than one stylesheet:

```
src/styles/pageStyles.js       the lesson body
src/styles/footerStyles.js     the footer
src/styles/menuStyles.js       the navigation
src/styles/codeOutputStyles.js the example blocks
src/styles/errorAndWarning.js  console output in an example
```

`src/css/main.css` and `src/css/for-rainbow.css` are ordinary stylesheets,
imported by `src/start.js` and bundled the same way.

**So an edit here is invisible until webpack runs.** `npm run watch` watches
`src/` as well as `content/` and rebuilds the bundles — about two seconds —
so with the watcher running there is nothing to do but save. Without it:

```
npm run prod
```

Two things that look like styles and are not. `public/for-rainbow.css` is a
stray copy that nothing loads — the file that counts is `src/css/`. And
`public/index.js` is build output: editing it works until the next build.

**`prod` alone leaves the cache map behind.** What the service worker
refetches is decided by `public/versions.json`, and that file is written by
`npm run service-worker`, not by `npm run prod`. Build the bundles on their
own and the map still carries the previous hashes: a worker that has them
concludes nothing changed and serves what it cached, reload after reload,
with nothing to say so.

On localhost this is usually invisible — `registerServiceWorker.js` keeps the
worker out of the way there and unregisters any that was left behind. It
bites where the worker is in charge: after
`localStorage.setItem('service-worker', 'on')`, and anywhere the site is
served from that is not localhost. CI always runs `npm run full`, which ends
with `service-worker`, so what is published is consistent; a hand-made build
is not.

So either finish with

```
npm run service-worker
```

or use `npm run full`. And when a change still refuses to show: DevTools →
Application → Service Workers → Unregister, then Clear site data.

#### The highlighter and `#private`

Code blocks are coloured by Rainbow, vendored as `public/rainbow.js`, with the
course's own patterns added in `src/configs/rainbowExtends.js`.

Rainbow's generic language — the one every language falls back on — reads `#`
as the start of a line comment. It is one in Python, in Ruby, in a shell;
ES2022 gave JavaScript the same character for the opposite meaning. Every
`#private` was greyed out from the hash to the end of the line, taking the rest
of the line with it — eleven of them on the lesson about classes alone.

Two things fix it, and both are needed:

```
src/configs/rainbowExtends.js   a pattern that names #field, so it has a class
npm run rainbow                 takes the # branch out of the comment rule
```

The pattern alone is not enough: where two patterns start at the same place
Rainbow keeps the longer match, so `#status` on its own went to the new rule
while `this.#status = status` was still won by the comment. `extend()` only
adds patterns — there is no way to replace one — so the rule itself is edited,
by a script rather than by hand so that it is described and repeatable.
`npm run rainbow -- --check` says whether it is still patched, which is worth
running if the library is ever updated.

A private name is drawn like any other property, which is what DevTools does.
`#000` inside a string is left alone: the pattern wants a letter after the hash.

> There used to be an `npm run dev` here — webpack in watch mode. It is gone:
> it wrote a development bundle, the same code 170 KB larger, and
> `public/index.js` is committed, so that bundle would have gone to the live
> site. `npm run watch` watches `src/` as well and builds in production mode,
> which is why it replaced it.

### Editing a page's markup

The markup lives in `content/lessons/<page>.md` — the skeleton, with `{{keys}}`
where the prose goes. Edit it, then:

```
npm run lessons
```

Same as for a message: nothing on the site changes until that runs.

A few pages have no keys, because they have nothing to gain from them. They
live in `content/static/` and the build copies them across unchanged:

| Here | Shown when |
|---|---|
| `eng/not-translated.md` `ua/not-translated.md` | the lesson exists but is not translated into the language being read |
| `offline.md` | the service worker has no cached copy and no network |

The 404 is not among them — it is an ordinary lesson with keys, built per
language like any other. It used to be two files that looked like one: a
trilingual `public/lessons/404.md` with no source anywhere, and a keyed
`<lang>/404.md` that was really the untranslated notice. Editing either had no
effect on the other.

### Adding a page

A new lesson starts as a draft — an ordinary page in Russian, in the markup
above:

```
1.  content/drafts/<name>.md             write it here
2.  node tools/i18n-extract.js <name> --write
3.  npm run content
```

Step 2 takes it apart into `content/lessons/<name>.md` and
`content/messages/<name>.json`, then rebuilds it and compares byte for byte —
a page that fails that check is not written, so a mistake in the markup is
caught before anything is saved. It also points any repeated phrase at the
phrase book. The draft can be deleted afterwards; everything it held is in
`content/` by then.

Step 3 builds the page and regenerates `public/lessons/index.json`, the
registry of which pages exist in which language. Until it runs the site does
not know the page exists and answers with the 404. No webpack is involved:
the registry is fetched, not compiled in.

After that the page answers at `?<name>`, and two things still have to be done
by hand, because nothing can guess either of them:

- **the menu** — `content-worker/src/assets/mainMenu.js`. A page reaches the
  menu only by being named there.
- **the keywords** — `content-worker/src/assets/keywords.js`. The page is
  found by its title without them, but not by what it is about.

Both are compiled into the content worker, so after editing either run
`npm run content-worker` (or `npm run full`).

### Keywords: how a lesson is found

The search box does not read the lessons. It looks for what was typed among
the words each lesson is known by, and narrows the menu to the lessons that
have it. A lesson is known by what it is about — never by what it merely uses:
a reader who types a concept wants the lesson on it, not every page that
happens to call it. What it is about is:

| Words | Where they come from |
|---|---|
| its keywords | `content-worker/src/assets/keywords.js`, by hand |
| where it sits on the course map | `public/maps/course.json`, by way of `rings.js` |
| its title, and its section's title | `mainMenu.js`, in all three languages |

Nothing depends on the interface language. A lesson is found by an English
word in the Ukrainian interface and by a Russian word in the English one: the
words are one pool.

#### One concept, said once

`content-worker/src/assets/dictionary.js` holds the concepts the course talks
about, each with its words in each language:

```js
closure: { eng: ['closure'], ru: ['замыкание'], ua: ['замикання'] },
'functional programming': {
  eng: ['functional programming', 'fp', 'func stuff', 'func staff', …],
  ru: ['функциональное программирование', 'функциональщина', 'функциональ'],
  ua: ['функціональне програмування', 'функціональщина', 'функціональ']
},
```

A lesson never repeats those words. Its keywords — or the ring it sits in —
name the concept, and search gives it every word of the entry. `closure` in a lesson's
list is also «замыкание» and «замикання»; the English list doubles as the
names a concept goes by, so a lesson whose keywords say `cycle` gets
everything `loop` has, and `fabric` is `factory`. A word should sit in one
entry only, and `npm run rings` says so when it finds one in two.

To add a word a reader types — a translation, a bit of slang, a synonym — add
it to the entry. It reaches every lesson that has the concept.

#### Where a lesson sits on the map

The course map (`public/maps/course.json`, the one the menu opens) already
lays the lessons out by meaning: four rings from the core outwards, their
branches, the points on the branches, and the satellites on the outer orbit —
each with its title in three languages and the lessons it refers to.

`npm run rings` (`tools/rings.js`) turns that into
`content-worker/src/assets/rings.js`: every place on the map with its titles,
once, and for each lesson only the places on the way to wherever it sits. A
lesson is found by every one of those titles. `inheritance-model` is found by
«Прототипное наследование», «Модель наследования» and «Цепочка прототипов»,
in each language — so «наследование» finds the whole ring, and «цепочка
прототипов» the one point.

The rings and the satellites are also concepts of the dictionary — the second
ring is `inheritance`, the third `functional programming` — which brings the
names the map does not print: `fp` and "func staff" for the third ring,
`async` for the fourth. Which is which is `CONCEPTS` in `tools/rings.js`.

`rings.js` is generated, and `npm run content-worker` rewrites it, so a
lesson placed on the map with the map editor becomes findable by its place
with the next build. A lesson that is not on the map is still found by its
keywords and its title.

#### How a word is compared

In `content-worker/src/helpers/match.js`:

- **case does not matter**, and a trailing space is not a different query;
- **endings do not matter** in Russian and Ukrainian: both sides lose their
  ending before they are compared, so «функции» finds «функция», «промисы»
  finds «промис», «типов» finds «типы»;
- **a word may be found inside the query** when the query is that word with an
  ending: `promises` has `promise`, «асинхронщина» has the root «асинхрон».
  Never a short English word (`set` would be found in `settimeout`), and never
  more than an ending left over (функци was the beginning of функциональ);
- **several words** are first looked for as one phrase — "func staff", "event
  loop", «приведение типов» — and only if no lesson has the phrase, word by
  word.

#### Drafting a lesson's keywords

```
npm run keywords              draft for every lesson that has none
npm run keywords -- --all     draft for every lesson
npm run keywords -- <page>    for one
```

It draws on two things the lesson already says: the identifiers it gives a
heading to — those are its subject — and the code terms in its fragment table,
which are what it handles. It prints and never writes. The draft is a starting
point to paste in and edit, not an answer; and a word that names a concept of
the dictionary is worth more than a word that does not, because it brings the
other two languages with it.

## How it is built

Four independent npm projects share one repository:

| Project | Builds | Does |
|---|---|---|
| root | `index.js`, `main-menu.js`, `donate.js` | the custom elements that render a page |
| `content-worker/` | `content.worker.js` | fetches lessons and the page registry, builds the menu, runs the search |
| `icons-worker/` | `icons.worker.js` | serves inlined icons |
| `service-worker/` | `service-worker.js` | caching and offline |

`public/` is both source and output: the lessons, images and sounds live there
alongside the bundles the build writes into it. The whole folder is what gets
published.

Two files are generated during the build and should not be edited by hand.
Both sit in `public/` and are fetched at runtime rather than compiled into a
bundle, so that a change to the content never changes a bundle:

| File | Is | Written by |
|---|---|---|
| `public/lessons/index.json` | which pages exist, in which languages | `content-worker/build-content.js` |
| `public/versions.json` | the content hash of every cached resource | `service-worker/config-service-worker.js --versions` |

They used to be modules inside the workers, which meant translating a page
rewrote `content.worker.js` and fixing one word in a lesson rewrote
`service-worker.js`. Both are on the service worker's "never cached" list, so
a new page is never hidden behind a stale copy of the registry.

`npm run content` regenerates both, and rebuilds the lessons, in about a
second and a half without running webpack at all.

### Checking the workers

```
npm run workers
```

loads the built `content.worker.js` and `service-worker.js` into a sandbox,
points them at a real server over `public/`, and asks them what the page asks:
a lesson that exists, one that does not, one that is untranslated, the menu,
the search box, and — for the service worker — caching, revalidation and
offline.

Webpack compiling a worker without an error says nothing about whether it
still works. When `getMainMenu` became asynchronous, `search` went on calling
it synchronously and mapped over a promise: the build was green, every page
opened, and the search box silently returned nothing. CI runs this after the
build for that reason.

### Caching

The service worker versions every cached resource by a hash of its contents.
Anything whose hash changed is refetched; everything else is served from cache.
Fonts and images are never revalidated — they are assumed immutable — so a bad
copy of an image survives until the site data is cleared.

If a page looks wrong after a deploy and a normal reload does not fix it:
DevTools → Application → Service Workers → Unregister, then Clear site data.

## Where it is published

Every push to `master` publishes the site twice, independently, from the same
build:

| Address | Where | How |
|---|---|---|
| [garevna.github.io/js-lessons](https://garevna.github.io/js-lessons/) | GitHub Pages, the `gh-pages` branch | `git subtree` push from the workflow |
| [js-lessons.pp.ua](https://js-lessons.pp.ua/) | Cloudflare Pages, project `garevna-js-lessons` | `wrangler pages deploy public` |
| [garevna-js-lessons.pages.dev](https://garevna-js-lessons.pages.dev/) | the same Cloudflare project | — |

The project is not called `js-lessons`. A `pages.dev` name is global rather
than per account, that one answers for somebody else's site, and a project
cannot be renamed — only deleted and remade. Nobody is sent to this address
anyway; readers arrive at the domain.

Two sites, not one with a redirect. A custom domain on GitHub Pages would
send `garevna.github.io/js-lessons` to the domain and leave the course with a
single address to lose; this way, if the domain lapses or Cloudflare has a bad
day, github.io goes on serving.

One build serves both. Everything `public/index.html` references is
referenced relatively, so the same folder works under `/js-lessons/` and at
the root of a domain — there is no base path to rewrite and nothing to build
twice.

### Setting the domain up

Needed once; until the token is set the Cloudflare step prints a notice and
skips, and github.io is unaffected.

1. **The domain in Cloudflare.** cloudflare.com → Add a domain →
   `js-lessons.pp.ua`, Free plan. Cloudflare answers with two nameservers.
   They are issued per account, so the pair is the same one
   `kcc-bible.pp.ua` and `pagewright.pp.ua` already use — but read it off the
   dashboard rather than trusting that.

2. **The nameservers at the registrar.** nic.ua → this domain → DNS servers:
   replace `parked1.uadns.com` / `parked2.uadns.com` with the two Cloudflare
   gave. Delegation takes anywhere from minutes to a few hours.

3. **The custom domain on the project.** Cloudflare → Workers & Pages →
   `js-lessons` → Custom domains → add `js-lessons.pp.ua`. The DNS record is
   made for you; the certificate follows within minutes.

4. **The API token.** Cloudflare → My Profile → API Tokens → Create Token →
   Custom: Account · Cloudflare Pages · Edit. It goes into the repository as
   the secret `CLOUDFLARE_API_TOKEN` (GitHub → Settings → Secrets and
   variables → Actions), and the account id as the variable
   `CLOUDFLARE_ACCOUNT_ID`.

The feedback Worker already answers `https://js-lessons.pp.ua` — see
`ALLOWED` in `feedback-api/src/index.js`. Anything else that keeps a list of
origins has to learn the domain too, or the page will load and the request
will not.

**Still pointing at github.io:** a handful of images in the lessons
(`content/lessons/hw-16.md`, `promise.md`, the donate button's background)
are written as `https://garevna.github.io/js-lessons/…`. They load on the
domain, from github.io. Nothing breaks, but the two sites are not independent
until those are relative.

## Gotchas

**Do not edit `public/lessons/`.** See [Where to edit](#where-to-edit) — it is
the mistake this repository invites most, and the one that leaves no trace.

**A language file appears only once the page has a translation.** The build
writes `public/lessons/eng/<page>.md` when at least one key is translated, not
for all 167 pages — otherwise the menu would report the whole course as
translated and most of it would be Russian under an English name.

**`content/orphans/` is a holding pen, not part of the build.** When the
three-language message files were merged, 364 values turned out to be keyed to
paragraphs that no longer existed — a page's Russian had been edited, the keys
renumbered, and the translations left pointing at numbers. They are somebody's
work, so they were set aside rather than deleted. Nothing reads them. The
extractor now carries translations across by text, so the folder should not
grow.

**Page names are case-sensitive.** `Classes` and `classes` are the same file on
Windows and two different ones on GitHub. The tools normalise a name to the
spelling on disk and say so; git does not.

**The root package is not ESM.** The source mixes `export` with `require()`,
which webpack accepts only in `javascript/auto` mode. Adding `"type": "module"`
to `package.json` makes every `.js` strict ESM, where `require` is undefined —
the build still succeeds and the bundle throws on load.

**Line endings vary between lesson files.** Tools that split on `
` alone
leave a `
` behind and stop recognising headings.
