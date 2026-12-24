# ![ico-50 npm] npm⟪npm⟫

Менеджер пакетів **npm** — це найбільший у світі реєстр програмного забезпечення
(близько 3 мільярдів завантажень на тиждень)

У реєстрі міститься понад 600 000 пакетів

Розробники відкритого програмного забезпечення з усього світу використовують **npm**
для спільного використання та запозичення пакетів

___

## ![ico-25 icon] Installation⟪Installation⟫

Оскільки **npm** входить до складу **Node.js**, необхідно встановити [![ico-70 node]](https://nodejs.org)

Далі заходимо в ![ico-25 bash]

___

## ![ico-40 npm] Commands⟪Commands⟫

![ico-20 bash] which npm

![](https://lh6.googleusercontent.com/w65C2Uqbs47V9db_Yn_oR4ui2MUFvFWnl6Yb4riD4zImCTTPUWSLDNXiUD7VuJdl0eQgsK_iLfvTb2kBwLuq64VhDpXYUiTQctg2zbP3Vt-w34LtxtVjY7jHfX4wvY-prbVrtwZBh1UEf5M)

![ico-20 bash] npm --version

![](https://lh6.googleusercontent.com/cP5U5nwO7rgudZfLJCkqvRU9Am4wI7jzAJzz3G0iBG-Rt9pnrV9xpIFqTvcjJk-YgZSYhpe1qOwyqe6YxMdZbKI7HqnczyStJEO2F7Yve01Fcgs2_vio4ExYpaQmGV0TepBGbcvQYIdJ_oM)


![ico-20 bash] npm root

Папка для глобальної інсталяції пакетів

![](illustrations/npm-root.png)

___

### ![ico-40 npm] npm init⟪npm_init⟫

Ця команда створить файл [**~package.json~**](https://docs.npmjs.com/files/package.json) у поточній папці
^^Спочатку потрібно створити нову папку для проєкту та перейти до неї^^

![ico-20 warn] **~package.json~** зберігає залежності проєкту, тобто список пакетів, необхідних для проєкту
^^( для кожного пакета вказано потрібну версію )^^

^^Під час створення файлу **~package.json~** **npm** задасть низку запитань про проєкт,^^
^^який буде розташований у поточній папці^^

^^Ваші відповіді будуть використані для встановлення значень полів:^^

|•| **~name~**        | ^^назва проєкту^^ |
|•| **~version~**     | ^^версія^^ |
|•| **~description~** | ^^короткий опис^^ |
|•| **~author~**      | ^^автор (ви)^^ |
|•| **~repository~**  | ^^посилання на репозиторій проєкту^^ |
|•| **~keywords~**    | ^^ключові слова^^ |
|•| **~scripts~**     | ^^об’єкт, що описує команди запуску скриптів за допомогою **~npm run~**^^ |

^^^[npm init]

![](https://lh4.googleusercontent.com/ZfltZTmbCAsgDdV4IMmNt92vXLdwU5pLyl446vLzdZ5bfuOVx_GIGW-WP2TtxVLriNWUrhkAn2JnNdmYEUszIiQKNkIsGKiuJEfW4t9c3L2-HnhTYjmTaQwW6vmDb1snqoyQ6w0IcjsvR9E)

^^^

^^Оскільки надалі ви зможете редагувати файл **~package.json~**,^^
^^можна не надто перейматися початковими налаштуваннями^^ ![ico-20 wink]

___

### ![ico-40 npm] package.json⟪package.json⟫

Тепер під час встановлення будь-якого пакета запис про цей пакет автоматично додаватиметься до  розділу **_~dependencies~_**
файлу **~package.json~**

Усі пакети, необхідні для проєкту, будуть описані в розділах

| ![ico-20 folder] | **~dependencies~**    | ^^**залежності пакета**<br>ці пакети будуть безпосередньо включені до збірки додатка^^ |
| ![ico-20 folder] | **~devDependencies~** | ^^**пакети, необхідні на етапі збірки**<br>у сам додаток не вбудовуються^^ |

___

### ![ico-40 npm] .npmrc⟪.npmrc⟫

Файл конфігурації, звідки (разом із ~package.json~) npm зчитуватиме налаштування

^^Файл  .npmrc  може існувати для кожного проєкту,^^
^^для кожного користувача,^^
^^та глобально^^

Переглянути налаштування за замовчуванням можна за допомогою команди

••![ico-20 bash] npm config ls -l••

Змінити налаштування можна за допомогою команди

••![ico-20 bash] npm config••

Наприклад, для автоматичного збереження залежностей:

••![ico-20 bash] npm config set save=**_true_**••

а для збереження залежностей із зазначенням точної версії пакета:

••![ico-20 bash] npm config set save-exact=**_true_**••

___

### ![ico-40 npm] npm install⟪npm_install⟫

У своїх проєктах ви будете використовувати різні пакети, що полегшують життя ![ico-20 wink]

^^Частина цих пакетів знадобиться для збірки вашого додатка,^^
^^його тестування, налагодження, транспіляції тощо.^^
^^Ці пакети не будуть включатися до тіла додатка^^
^^Вони допоможуть це тіло зібрати^^

^^Однак у самому додатку ви будете використовувати сторонні бібліотеки, фреймворки тощо.^^
^^Ці пакети будуть включені до збірки вашого додатка^^

^^Коротше кажучи, усі ці пакети потрібно встановити^^

^^Для цього вам знадобиться команда **~npm install~**^^

___

![ico-20 npm] Опція  **~-g~**  дозволяє встановити пакет **глобально**, щоб він був доступний для всіх ваших додатків

^^![ico-20 pin] **Глобальна інсталяція пакета** з назвою &lt;назва пакета>:^^

••![ico-20 bash] npm install -g &lt;назва пакета>••

^^![ico-20 pin] **Локальна інсталяція пакета** з назвою &lt;назва пакета>:^^

••![ico-20 bash] npm install &lt;назва пакета>••

![ico-20 speach] ^^_Локальна_ — це означає, що пакет буде встановлено в тій директорії (папці проєкту), в якій ви перебуваєте на момент виклику  **~npm~**^^

___

![ico-20 npm] Під час встановлення пакетів з опцією _~--save~_   або _~--save-dev~_

**~npm~**   додаватиме відповідні записи до розділу ![ico-20 dir] **~dependencies~**  або  ! [ico-20 dir] **~devDependencies~**

![ico-20 cap] Наприклад, команда

••![ico-20 bash] npm install  -g  css-loader  --save-dev••

^^встановить завантажувач  **~css-loader~**  глобально^^
^^і внесе відповідний запис у **_~devDependencies~_**^^

___

### ![ico-30 folder] node_modules⟪node_modules⟫

Усі встановлені локально пакети будуть знаходитися в папці ![ico-20 dir] **~node_modules~**  поточного проєкту

![ico-20 warn] Папку **~node_modules~** необхідно завжди додавати до **~gitignore~**

![ico-30 git] gitignore

![](https://lh6.googleusercontent.com/SLXHR8Om5imjD3M9PUDQeB8WmOoBDYBYZYGxJC1IhdUji_AxJca4r_c9sxL1nK7Ly-naC8DX9vKDaf03a3w2E3zYUxnXeatwEfu8oe0jlGOlfqkO0Fftlrb8JJFoA-odZqTAzbuur3SD_ZQ)

^^У git-репозиторії ніхто ніколи не зберігає папку ![ico-20 dir] **~node_modules~**,^^
^^проте якщо клонувати репо,^^
^^то встановити всі необхідні пакети за наявності файлу **~package.json~**  дуже легко^^

^^достатньо виконати консольну команду ![ico-20 bash] ~npm install~,^^
^^і всі пакети, перелічені в package.json, будуть встановлені^^
^^відповідно до вказаних версій^^

___

### ![ico-40 npm] npm run⟪npm_run⟫

Перш ніж використовувати цю команду, потрібно внести певні зміни до файлу **~package.json~**

Конкретніше — у розділ **_~scripts~_**:

~~~js
"scripts": {
    "алиас" : "путь_к_файлу_скрипта"
    ...
}
~~~

У цьому розділі ми описуємо скрипти або пакети, які будемо запускати за допомогою команди  ~npm run~

Ця команда запускає вказаний скрипт

~~~js
"scripts": {
    "start" : "node index.js",
    "build" : "webpack"
}
~~~

___

### ![ico-40 npm] npm list⟪npm_list⟫

**Виведення списку встановлених пакетів**

Для виведення списку пакетів, встановлених глобально, використовуйте опцію **~-g~**

••![ico-20 bash] npm list -g••

![](https://lh6.googleusercontent.com/MCZpi5JBh9OCJmvpvl139V_WNTvFRlhf_qoDsLRh4eETCYDngtEeiuLxiipbaiqfs-zizH5SVgUbKgOpvXMNkoA-88_9TdjKSbp7qBIAb5Px51_x_Z89MpuhJU0UcSvt-Vg-04nHlz2c6s8)

••![ico-20 bash] npm list --depth=0••

Для виведення стислого списку (без детальної інформації про кожен пакет) використовується опція **~--depth=0~**

![](http://icecream.me/uploads/ca3c97a33ec377e15452bfcc82615ab9.png)

___

### ![ico-40 npm] npm search⟪npm_search⟫

**Пошук пакетів**

••![ico-20 bash] npm search babel••

![](https://lh4.googleusercontent.com/oo2pdarDWkeQdqJVNbF8-LI4Z0Ki6DpzQsNyaRdY7zsjKByhVHDNw2t9v2RoUNw1HAUhj6YhlUAX3kYfemfira5X2Zgmp2MYIX0SJXAI0Iviv4LJRUl3DLCoJFirCr9lh3TcnQBEs1sQkRU)

___

### ![ico-40 npm] npm link⟪npm_link⟫

**Створення символічних посилань**

Коли ви запускаєте ~npm link~ у кореневій папці проєкту, **~npm~** створює символічне посилання з вашого каталогу **_~global node_modules~_** на папку проєкту

**~global node_modules~** — це спеціальна папка, у якій зберігаються всі глобально встановлені модулі

••![ico-20 bash] npm install -g••

Ви можете знайти шлях до вашого глобального каталогу ~node_modules~, запустивши

••![ico-20 bash] npm root -g••

^^^[Приклад 1]

Створення символічного посилання в глобальній папці ( ** ~** ) на пакет у локальній папці

Перейдемо до папки ~z/home/test/node_modules~ і створимо символічне посилання на пакет **~express~** у поточній папці

![](http://icecream.me/uploads/c822230d4ea7d8c23989faa08b7e0533.png)

^^^

^^^[Приклад 2]

Тепер перейдемо до папки іншого проєкту ( _~/z/home/js-samples~_ )
і створимо там символічне посилання на пакет **_express_**,
встановлений у папці ( _~/z/home/test/node_modules~_ ),
на який є символічне посилання з глобальної папки ( ** ~** )

![](http://icecream.me/uploads/68f176dd4c7535aeb9d3e1fbedfd9830.png)

^^^

![ico-20 warn] Команда **~link~** призначена для створення символічних посилань лише на пакети

Для скасування встановленого зв’язку використовуємо команду:

••![ico-20 bash] npm unlink images••
••![ico-20 bash] ls -al $(npm root -g)••

___

## ![ico-40 npm] package-lock.json⟪package-lock.json⟫

Щоразу під час встановлення нової залежності npm автоматично оновлює lock-файл з назвою **_~package-lock.json~_**

**_~package-lock.json~_** — це «зліпок» поточного дерева залежностей, який точно описує дерево папок у директорії ~node_modules~

![warn-25] **_~package-lock.json~_** ніколи не буде опубліковано, навіть якщо його явно включити до збірки

**_~package-lock.json~_** містить поле **_integrity_** для перевірки цілісності пакета

^^Вказання конкретної версії пакета в **_~package.json~_** фіксує залежності лише верхнього рівня^^

^^Якщо ваш додаток запускатиметься на іншому комп’ютері (користувача), то там можуть бути встановлені інші версії пакетів нижчого рівня, що може «зламати» роботу додатка^^

^^Щоб у кінцевого користувача вашого додатка завжди відтворювалося дерево залежностей, ідентичне вашому на момент публікації, слід використовувати **_~shrinkwrap~_** для створення точного знімка цих залежностей і публікації цього знімка разом із додатком^^

![](http://icecream.me/uploads/e5b85cfcb24ca4d34562e1e2ae37ae54.png)

___

## ![ico-40 npm] npm shrinkwrap⟪npm_shrinkwrap⟫

Щоразу, коли виконується розгортання ( _deploy_ ) додатка, Node.js запускає **_npm_**

^^Розгортання може суттєво затягнутися через встановлення нових версій пакетів, зазначених у списку залежностей вашого додатка^^

^^Уникнути оновлення залежностей можна шляхом створення файлу **_npm-shrinkwrap.json_**, який фіксує поточні версії залежностей вашого додатка^^

^^Формат цього файлу повністю ідентичний формату **_~package-lock.json~_**^^

![warn-25] **_~npm-shrinkwrap.json~_** може бути частиною опублікованого пакета

Якщо виконати команду **~npm shrinkwrap~** у папці, в якій уже є **_~package-lock.json~_**,

**npm** перейменує **_~package-lock.json~_** на **_~npm-shrinkwrap.json~_**

Якщо в папці проєкту будуть обидва файли, **npm** використовуватиме **_~npm-shrinkwrap.json~_** та ігноруватиме **_~package-lock.json~_**

[![ico-20 link] npm shrinkwrap](https://javascript.tutorialhorizon.com/2015/03/21/what-is-npm-shrinkwrap-and-when-is-it-needed/)
