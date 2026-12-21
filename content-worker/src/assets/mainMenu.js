export const mainMenu = [
  {
    ref: 'introduction-basics',
    ua: 'Вступ. Основи',
    eng: 'Introduction. Basics',
    ru: 'Введение. Основы',
    items: [
      { ref: 'Block-diagram', ua: 'Блок-схема алгоритму', eng: 'Flowchart of the algorithm', ru: 'Блок-схема алгоритма' },
      { ref: 'Developer-tools', ua: 'Інструменти розробника', eng: 'Developer tools', ru: 'Инструменты разработчика' },
      { ref: 'Chrome-dev-tools', ua: 'Chrome DevTools', eng: 'Chrome DevTools', ru: 'Chrome DevTools' },
      { ref: 'global-object-and-memory', ua: 'Глобальний об\'єкт. Пам\'ять', eng: 'Global object. Memory', ru: 'Глобальный объект. Память' },
      { ref: 'hw-01', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'data-types',
    ua: 'Змінні. Типи даних',
    eng: 'Variables. Data types',
    ru: 'Переменные. Типы данных',
    items: [
      { ref: 'variable-declaration', ua: 'Оголошення змінних', eng: 'Variable declaration', ru: 'Объявление переменных' },
      { ref: 'var', ua: 'Примітивні типи даних', eng: 'Primitive data types', ru: 'Примитивные типы данных' },
      { ref: 'typeof', ua: 'Оператор typeof', eng: 'Operator typeof', ru: 'Оператор typeof' },
      { ref: 'NaN-null-Infinity', ua: 'NaN / null / Infinity', eng: 'NaN / null / Infinity', ru: 'NaN / null / Infinity' },
      { ref: 'data-structures', ua: 'Структури даних', eng: 'Data structures', ru: 'Структуры данных' },
      { ref: 'length', ua: 'Властивість length', eng: 'The length property', ru: 'Свойство length' },
      { ref: 'Boolean', ua: 'Логічні конструкції', eng: 'Logical constructs', ru: 'Логические конструкции' },
      { ref: 'function', ua: 'Функції', eng: 'Functions', ru: 'Функции' },
      { ref: 'Assignments', ua: 'Оператори присвоювання', eng: 'Assignment operators', ru: 'Операторы присваивания' },
      { ref: 'literals', ua: 'Шаблонні літерали', eng: 'Template literals', ru: 'Темплейтные литералы' },
      { ref: 'hw-02', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'type-coercion',
    ua: 'Приведення типів.',
    eng: 'Type coercion.',
    ru: 'Приведение типов.',
    items: [
      { ref: 'Explicit-type-conversion', ua: 'Явне приведення типів', eng: 'Explicit type coercion', ru: 'Явное приведение типов' },
      { ref: 'Implicit-type-conversion', ua: 'Неявне приведення типів', eng: 'Implicit type coercion', ru: 'Неявное приведение типов' },
      { ref: 'BigInt', ua: 'BigInt (ES10)', eng: 'BigInt (ES10)', ru: 'BigInt (ES10)' },
      { ref: 'hw-type-coercion', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'operators',
    ua: 'Оператори. Вирази.',
    eng: 'Operators. Expressions.',
    ru: 'Операторы. Выражения.',
    items: [
      { ref: 'Conditional-operators', ua: 'Умовні оператори', eng: 'Conditional operators', ru: 'Условные операторы' },
      { ref: 'Increment', ua: 'Інкремент', eng: 'Increment', ru: 'Инкремент' },
      { ref: 'switch', ua: 'Оператор switch', eng: 'The \'switch\' operator', ru: 'Оператор switch' },
      { ref: 'for', ua: 'Оператор for', eng: 'The \'for\' operator', ru: 'Оператор for' },
      { ref: 'while', ua: 'Цикли while | do ... while', eng: 'while | do ... while', ru: 'Циклы while | do ... while' },
      { ref: 'for-of-for-in', ua: 'Цикли for...of | for...in', eng: 'for...of | for...in', ru: 'Циклы for...of | for...in' },
      { ref: 'hw-operators', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },

  {
    ref: 'function',
    ua: 'Методи.',
    eng: 'Methods.',
    ru: 'Методы',
    items: [
      { ref: 'methods', ua: 'Методи', eng: 'Methods', ru: 'Методы' },
      { ref: 'String-methods', ua: 'Методи рядків', eng: 'Methods of strings', ru: 'Методы строк' },
      { ref: 'String-fromCharCode', ua: 'String.fromCharCode()', eng: 'String.fromCharCode()', ru: 'String.fromCharCode()' },
      { ref: 'UTF-8', ua: 'UTF-8', eng: 'UTF-8', ru: 'UTF-8' },
      { ref: 'Array-methods', ua: 'Методи масивів', eng: 'Methods of arrays', ru: 'Методы массивов' },
      { ref: 'Date-constructor', ua: 'Конструктор Date', eng: 'Constructor Date', ru: 'Конструктор Date' },
      { ref: 'self-work-02', ua: 'Самостійна робота', eng: 'Self-study', ru: 'Самостоятельная работа' },
      { ref: 'practice-with-XSS', ua: 'Практика (XSS)', eng: 'Practice (XSS)', ru: 'Практика (XSS)' },
      { ref: 'hw-functions', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'function-object',
    ua: 'Функція як об\'єкт',
    eng: 'Function as an object',
    ru: 'Функция как объект',
    items: [
      { ref: 'stack-and-heap', ua: 'Стек і купа', eng: 'The stack and the heap', ru: 'Стек и куча' },
      { ref: 'function-object', ua: 'Функція як об\'єкт', eng: 'Function as an object', ru: 'Функция как объект' },
      { ref: 'practice-03', ua: 'Практика', eng: 'Practice', ru: 'Практика' },
      { ref: 'hw-03', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'prototypal-inheritance',
    ua: 'Прототипне наслідування',
    eng: 'Prototypal inheritance',
    ru: 'Прототипное наследование',
    items: [
      { ref: 'native-and-host-objects', ua: 'Об\'єкти JS', eng: 'Native and host objects', ru: 'Объекты JS' },
      { ref: 'inheritance-model', ua: 'Модель успадкування JS', eng: 'JS inheritance model', ru: 'Модель наследования JS' },
      { ref: 'value-of', ua: 'Метод valueOf()', eng: 'The \'valueOf\' method', ru: 'Метод valueOf()' },
      { ref: 'in-operator', ua: 'Оператор in', eng: 'The \'in\' operator', ru: 'Оператор in' },
      { ref: 'Error', ua: 'Конструктор Error', eng: 'Constructor Error', ru: 'Конструктор Error' },
      { ref: 'hw-04', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'Change-call-context',
    ua: 'Зміна контексту виклику',
    eng: 'Changing the call context',
    ru: 'Изменение контекста вызова',
    items: [
      { ref: 'get-and-set', ua: 'Обчислювані властивості', eng: 'Computed properties', ru: 'Вычисляемые свойства' },
      { ref: 'call-apply-bind', ua: 'Зміна контексту виклику', eng: 'Changing the call context', ru: 'Изменение контекста вызова' },
      { ref: 'hw-05', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'functional-programming-stuff',
    ua: 'Функціональщина',
    eng: 'Functional stuff',
    ru: 'Функциональщина',
    items: [
      { ref: 'let-const', ua: 'let | const', eng: 'let | const', ru: 'let | const' },
      { ref: 'arrow-function', ua: 'Стрілочні функції', eng: 'Arrow functions', ru: 'Стрелочные функции' },
      { ref: 'functionality', ua: 'Функціональщина', eng: 'Functional programming stuff', ru: 'Функциональщина' },
      { ref: 'recursion', ua: 'Рекурсія', eng: 'Recursion', ru: 'Рекурсия' },
      { ref: 'call-apply-bind-currying', ua: 'Каррування', eng: 'Currying', ru: 'Каррирование' },
      { ref: 'hw-08', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'browser-object-model',
    ua: 'BOM & DOM',
    eng: 'BOM & DOM',
    ru: 'BOM & DOM',
    items: [
      { ref: 'BOM', ua: 'Об\'єктна модель браузера', eng: 'Browser Object Model', ru: 'Объектная модель браузера' },
      { ref: 'DOM', ua: 'Об\'єктна модель документа', eng: 'Document Object Model', ru: 'Объектная модель документа' },
      { ref: 'DOM-elements', ua: 'Елементи DOM', eng: 'DOM elements', ru: 'Элементы DOM' },
      { ref: 'scroll', ua: 'Розміри та прокручування елемента', eng: 'Element size and scrolling', ru: 'Размеры и прокрутка элемента' },
      { ref: 'hw-06', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'async-staff',
    ua: 'Асинхронщина',
    eng: 'Async staff',
    ru: 'Асинхронщина',
    items: [
      { ref: 'Event-Loop', ua: 'Event Loop', eng: 'Event Loop', ru: 'Event Loop' },
      { ref: 'Timers', ua: 'Таймери', eng: 'Timers', ru: 'Таймеры' },
      { ref: 'BOM-postMessage', ua: 'window.postMessage', eng: 'window.postMessage', ru: 'window.postMessage' },
      { ref: 'DOM-events', ua: 'Події елементів DOM', eng: 'DOM events', ru: 'События элементов DOM' },
      { ref: 'DOM-MutationObserver', ua: 'MutationObserver', eng: 'MutationObserver', ru: 'MutationObserver' },
      { ref: 'forms', ua: 'Елементи форм', eng: 'Form elements', ru: 'Элементы форм' },
      { ref: 'hw-07', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'closure-recursion-timers',
    ua: 'Контекст. Замикання. Throttling',
    eng: 'Context. Closure. Throttling',
    ru: 'Контекст. Замыкание. Throttling',
    items: [
      { ref: 'Closure', ua: 'Замикання', eng: 'Closure', ru: 'Замыкание' },
      { ref: 'Context', ua: 'Контекст виклику', eng: 'Call context', ru: 'Контекст вызова' },
      { ref: 'throttling-and-debouncing', ua: 'Throttling and debouncing', eng: 'Throttling and debouncing', ru: 'Throttling and debouncing' }
    ]
  },
  {
    ref: 'array-iterating-methods',
    ua: 'Ітерування масивів. SHA',
    eng: 'Array iterating methods. SHA',
    ru: 'Итерирование массивов. SHA',
    items: [
      { ref: 'Array-iterating-methods', ua: 'Ітеруючі методи масивів', eng: 'Array iterating methods', ru: 'Итерирующие методы массивов' },
      { ref: 'SHA', ua: 'Secure Hash Algorithm', eng: 'Secure Hash Algorithm', ru: 'Secure Hash Algorithm' },
      { ref: 'hw-09', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'object-static-props',
    ua: 'Статичні методи конструктора Object',
    eng: 'Static methods of the Object constructor',
    ru: 'Статические методы конструктора Object',
    items: [
      { ref: 'Object-static-props', ua: 'Статичні методи конструктора Object', eng: 'Static methods of the Object constructor', ru: 'Статические методы конструктора Object' },
      { ref: 'hw-10', ua: 'Homework', ru: 'Homework', eng: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'ajax-promise',
    ua: 'AJAX. Promise',
    eng: 'AJAX. Promise',
    ru: 'AJAX. Promise',
    items: [
      { ref: 'JSON', ua: 'JSON', eng: 'JSON', ru: 'JSON' },
      { ref: 'curl', ua: 'Утиліта curl', eng: 'Command-line utility curl', ru: 'Утилита командной строки curl' },
      { ref: 'XMLHttpRequest', ua: 'XMLHttpRequest', eng: 'XMLHttpRequest', ru: 'XMLHttpRequest' },
      { ref: 'Content-Type', ua: 'Заголовок Content-Type', eng: 'Content-Type header', ru: 'Заголовок Content-Type' },
      { ref: 'promise', ua: 'Promise', eng: 'Promise', ru: 'Promise' },
      { ref: 'promise-constructor', ua: 'Конструктор Promise', eng: 'Promise constructor', ru: 'Конструктор Promise' },
      { ref: 'hw-11', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'fetch-cors',
    ua: 'Fetch API. CORS',
    eng: 'Fetch API. CORS',
    ru: 'Fetch API. CORS',
    items: [
      { ref: 'fetch-API', ua: 'Fetch API', eng: 'Fetch API', ru: 'Fetch API' },
      { ref: 'CORS', ua: 'CORS', eng: 'CORS', ru: 'CORS' },
      { ref: 'cookie', ua: 'cookie', eng: 'cookie', ru: 'cookie' },
      { ref: 'localStorage', ua: 'localStorage', eng: 'localStorage', ru: 'localStorage' },
      { ref: 'hw-12', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'file-api-and-formdata',
    ua: 'File API. FormData',
    eng: 'File API. FormData',
    ru: 'File API. FormData',
    items: [
      { ref: 'named-item', ua: 'namedItem', eng: 'namedItem', ru: 'namedItem' },
      { ref: 'readableStream', ua: 'Streams API', eng: 'Streams API', ru: 'Streams API' },
      { ref: 'arrayBuffer', ua: 'ArrayBuffer', eng: 'ArrayBuffer', ru: 'ArrayBuffer' },
      { ref: 'FileReader', ua: 'FileReader', eng: 'FileReader', ru: 'FileReader' },
      { ref: 'File-API', ua: 'File API', eng: 'File API', ru: 'File API' },
      { ref: 'FormData', ua: 'FormData', eng: 'FormData', ru: 'FormData' },
      { ref: 'hw-13', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'asynchronous-function',
    ua: 'Асинхронна функція',
    eng: 'Asynchronous function',
    ru: 'Асинхронная функция',
    items: [
      { ref: 'async-is-good', ua: 'Чим корисні обіцянки?', eng: 'Why are promises good?', ru: 'Чем хороши обещания?' },
      { ref: 'async-await', ua: 'async | await', eng: 'async | await', ru: 'async | await' },
      { ref: 'async-constructor', ua: 'Конструктор асинхронної функції', eng: 'Asynchronous function constructor', ru: 'Конструктор асинхронной функции' },
      { ref: 'async-vs-Promise-all', ua: 'async function vs Promise.all', eng: 'async function vs Promise.all', ru: 'async function vs Promise.all' },
      { ref: 'hw-14', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'rest-api',
    ua: 'REST API',
    eng: 'REST API',
    ru: 'REST API',
    items: [
      { ref: 'API', ua: 'API', eng: 'API', ru: 'API' },
      { ref: 'REST', ua: 'REST API', eng: 'REST API', ru: 'REST API' },
      { ref: 'REST-status', ua: 'Код статусу відповіді сервера', eng: 'Response status codes', ru: 'Код статуса ответа сервера' },
      { ref: 'JSON-placeholder', ua: 'JSON-placeholder', eng: 'JSON-placeholder', ru: 'JSON-placeholder' },
      { ref: 'json-server', ua: 'json-server', eng: 'json-server', ru: 'json-server' },
      { ref: 'fake-chat', ua: 'Fake chat', eng: 'Fake chat', ru: 'Fake chat' },
      { ref: 'hw-15', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'classes',
    ua: 'Класи',
    eng: 'Classes',
    ru: 'Классы',
    items: [
      { ref: 'strict-mode', ua: 'Strict mode', eng: 'Strict mode', ru: 'Строгий режим' },
      { ref: 'computed-prop-names', ua: 'Обчислювані імена властивостей', eng: 'Computed property names', ru: 'Вычисляемые имена свойств' },
      { ref: 'short-method-syntax', ua: 'Короткий синтаксис методів', eng: 'Short method syntax', ru: 'Краткий синтаксис методов' },
      { ref: 'shorthand-object-literal', ua: 'Коротка форма літерала об\'єкта', eng: 'Shorthand object literal', ru: 'Краткая форма литерала объекта' },
      { ref: 'Classes', ua: 'Класи', eng: 'Classes', ru: 'Классы' },
      { ref: 'super-in-object-literals', ua: 'super у літералах об\'єктів', eng: 'super in object literals', ru: 'super в литералах объектов' },
      { ref: 'hw-16', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'generators-and-iterators',
    ua: 'Генератори та ітератори',
    eng: 'Generators and iterators',
    ru: 'Генераторы и итераторы',
    items: [
      { ref: 'fabric', ua: 'Фабричні методи. Поліморфізм', eng: 'Factory method. Polymorphism', ru: 'Фабричные методы. Полиморфизм' },
      { ref: 'Destructuring', ua: 'Деструктуризація', eng: 'Destructuring', ru: 'Деструктуризация' },
      { ref: 'generators', ua: 'Генератори та ітератори', eng: 'Generators and iterators', ru: 'Генераторы и итераторы' },
      { ref: 'generators-async', ua: 'Асинхронні генератори', eng: 'Asynchronous generators', ru: 'Асинхронные генераторы' },
      { ref: 'generators-yield', ua: 'Зміна протоколу ітерування (yield*)', eng: 'Switching the iteration protocol (yield*)', ru: 'Изменение протокола итерирования (yield*)' },
      { ref: 'generators-arg', ua: 'Передача параметрів генератору', eng: 'Passing parameters to a generator', ru: 'Передача параметров генератору' },
      { ref: 'hw-17', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
      ]
  },
  {
    ref: 'web-components',
    ua: 'Веб-компоненти',
    eng: 'Web-components',
    ru: 'Веб-компоненты',
    items: [
      { ref: 'not-defined', ua: 'Селектор :not(:defined)', eng: 'Selector :not(:defined)', ru: 'Селектор :not(:defined)' },
      { ref: 'Shadow-DOM', ua: 'Shadow DOM', eng: 'Shadow DOM', ru: 'Shadow DOM' },
      { ref: 'custom-elements', ua: 'Custom Elements', eng: 'Custom Elements', ru: 'Custom Elements' },
      { ref: 'life-cycle-hooks', ua: 'Хуки життєвого циклу', eng: 'Lifecycle hooks', ru: 'Хуки жизненного цикла' },
      { ref: 'when-defined', ua: 'whenDefined', eng: 'whenDefined', ru: 'whenDefined' },
      { ref: 'template', ua: '&lt;template&gt;', eng: '&lt;template&gt;', ru: '&lt;template&gt;' },
      { ref: 'slots', ua: 'Слоти', eng: 'Slots', ru: 'Слоты' },
      { ref: 'web-component-samples', ua: 'Приклади веб-компонентів', eng: 'Web-component examples', ru: 'Примеры веб-компонентов' },
      { ref: 'hw-18', ua: 'Homework', eng: 'Homework', ru: 'Homework', hidden: true }
    ]
  },
  {
    ref: 'webpack',
    ua: 'Webpack',
    eng: 'Webpack',
    ru: 'Webpack',
    items: [
      { ref: 'npm', ua: 'Пакетний менеджер npm', eng: 'Package manager npm', ru: 'Пакетный менеджер npm' },
      { ref: 'webpack', ua: 'Webpack', eng: 'Webpack', ru: 'Webpack' },
      { ref: 'webpack-es-modules', ua: 'ES Modules', eng: 'ES Modules', ru: 'ES Modules' },
      { ref: 'dynamic-import', ua: 'Dynamic import (ES10)', eng: 'Dynamic import (ES10)', ru: 'Dynamic import (ES10)' },
      { ref: 'webpack-mode', ua: 'Опція --mode', eng: '--mode option', ru: 'Опция --mode' },
      { ref: 'webpack-package-json', ua: 'package.json', eng: 'package.json', ru: 'package.json' },
      { ref: 'webpack-css-loaders', ua: 'Завантажувачі стилів', eng: 'Style loaders', ru: 'Загрузчики стилей' },
      { ref: 'webpack-exercise-6', ua: 'Завантажувачі файлів', eng: 'File loaders', ru: 'Загрузчики файлов' },
      { ref: 'webpack-exercise-7', ua: 'Іменований експорт', eng: 'Named export', ru: 'Именованный экспорт' },
      { ref: 'webpack-exercise-8', ua: 'Впровадження шрифтів', eng: 'Embedding fonts', ru: 'Подключение шрифтов' }
    ]
  },
  // Раздел «Final project» снят с меню по просьбе автора: задание есть
  // (content/lessons/Final-project.md, три спринта), но показывать его
  // пока не нужно. Сам урок на месте и вернётся сюда, когда понадобится.
  {
    ref: 'other-important',
    ua: 'Вбудовані об\'єкти',
    eng: 'Built-in objects',
    ru: 'Встроенные объекты',
    items: [
      { ref: 'Symbol', ua: 'Symbol', eng: 'Symbol', ru: 'Symbol' },
      { ref: 'Set', ua: 'Конструктор Set', eng: 'Set constructor', ru: 'Конструктор Set' },
      { ref: 'Map', ua: 'Конструктор Map', eng: 'Map constructor', ru: 'Конструктор Map' },
      { ref: 'Proxy', ua: 'Конструктор Proxy', eng: 'Proxy constructor', ru: 'Конструктор Proxy' }
    ]
  },
  {
    ref: 'design-patterns',
    ua: 'Design Patterns',
    eng: 'Design Patterns',
    ru: 'Design Patterns',
    items: [
      { ref: 'SOLID', ua: 'Принципи SOLID', eng: 'SOLID principles', ru: 'Принципы SOLID' },
      { ref: 'patterns', ua: 'Design Patterns', eng: 'Design Patterns', ru: 'Design Patterns' },
      { ref: 'pattern-Observer', ua: 'Pattern Observer', eng: 'Pattern Observer', ru: 'Паттерн Observer' },
      { ref: 'pattern-Decorator', ua: 'Pattern Decorator', eng: 'Pattern Decorator', ru: 'Паттерн Decorator' },
      { ref: 'pattern-Strategy', ua: 'Pattern Strategy', eng: 'Pattern Strategy', ru: 'Паттерн Strategy' }
    ]
  },
  {
    ref: 'indexed-db',
    ua: 'IndexedDB',
    eng: 'IndexedDB',
    ru: 'IndexedDB',
    items: [
      { ref: 'IndexedDB', ua: 'IDBFactory API', eng: 'IDBFactory API', ru: 'IDBFactory API' },
      { ref: 'IndexedDB-store', ua: 'Сховища даних IndexedDB', eng: 'IndexedDB store', ru: 'Хранилища данных IndexedDB' },
      { ref: 'IndexedDB-index', ua: 'IDBIndex', eng: 'IDBIndex', ru: 'IDBIndex' },
      { ref: 'IndexedDB-transaction', ua: 'Transaction', eng: 'Transaction', ru: 'Transaction' },
      { ref: 'NoSQL', ua: 'Засади баз даних', eng: 'Database basics', ru: 'Основы баз данных' }
    ]
  },
  {
    ref: 'additional-material',
    ua: 'Браузерні API',
    eng: 'Browser APIs',
    ru: 'Браузерные API',
    items: [
      { ref: 'web-workers', ua: 'Web-workers', eng: 'Web-workers', ru: 'Web-workers' },
      { ref: 'NotificationAPI', ua: 'Notification API', eng: 'Notification API', ru: 'Notification API' },
      { ref: 'performance', ua: 'Performance API', eng: 'Performance API', ru: 'Performance API' },
      // Страница называется «Тестирование производительности», а файл —
      // JS-heap-memory-allocation: имя файла старше текста. Лежала она в
      // разделе «Итерирование массивов. SHA», куда попала когда-то за
      // компанию; её место здесь, рядом с Performance API, которым то же
      // самое измеряют из кода.
      { ref: 'JS-heap-memory-allocation', ua: 'Тестування продуктивності', eng: 'Performance testing', ru: 'Тестирование производительности' },
      { ref: 'web-socket', ua: 'Web-socket', eng: 'Web-socket', ru: 'Web-socket' }
    ]
  },
  {
    ref: 'reference-material',
    ua: 'Довідковий матеріал',
    eng: 'Reference material',
    ru: 'Справочный материал',
    items: [
      { ref: 'git', ua: 'Git', eng: 'Git', ru: 'Git' },
      { ref: 'git-bash', ua: 'Git Bash', eng: 'Git Bash', ru: 'Git Bash' },
      { ref: 'tcp-ip', ua: 'TCP/IP', eng: 'TCP/IP', ru: 'TCP/IP' },
      { ref: 'localhost', ua: 'localhost', eng: 'localhost', ru: 'localhost' }
    ]
  },
  {
    ref: 'ecma-script',
    ua: 'ECMAScript',
    eng: 'ECMAScript',
    ru: 'ECMAScript',
    items: [
      { ref: 'ECMA', ua: 'ECMAScript® Language Specification',  eng: 'ECMAScript® Language Specification', ru: 'ECMAScript® Language Specification' }
    ]
  }
]
