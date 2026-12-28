# Ізоморфна компіляція Pug та інкрементне оновлення DOM

Компілює шаблони Pug у функцію рендерингу HTML для сервера та модуль детального оновлення DOM для браузера. Браузерний результат не містить парсера Pug, а залежить лише від легковажного середовища виконання.

## Використання

Демо взяте з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Один і той самий шаблон Pug одночасно генерує HTML для сервера та модуль інкрементного оновлення для браузера
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['компонент', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Інтерфейс

### ssrCompile

Імпортуйте `ssrCompile` та `ssrCompileFile` з `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` компілює вихідний код Pug і повертає функцію рендерингу `(...args) => html`. `filename` використовується для розв’язання відносних `include`, `basedir` задає базовий каталог для шляхів включення, а `param_li` визначає імена параметрів функції рендерингу.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` безпосередньо читає й компілює файл шаблону; якщо `basedir` порожній, використовується каталог, у якому розташований шаблон.
- Параметр за замовчуванням — `['p', 's', 'c', 'h']`; у шаблоні можна отримати дані сторінки за допомогою `- const [...] = p`. Динамічний текст і атрибути автоматично екрануються, а `!=` виводить вихідний HTML. Підтримуються теги, атрибути, умови, `each` та `include`.
- Згенерована функція залежить лише від допоміжних функцій середовища виконання й не завантажує модуль Pug. Помилка розбору шаблону спричиняє виникнення `ERR_PUGC_PARSE`, а натрапляння на поки що непідтримуваний тип вузла — `ERR_PUGC_UNSUPPORTED`.

### domCompile

Імпортуйте `domCompile` та `domCompileFile` із точки входу за замовчуванням `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` компілює шаблон у рядок із самостійним ESM-модулем. `filename` і `basedir` використовуються для розв’язання `include`, `rt_spec` задає специфікацію модуля середовища виконання, а `param_sig` визначає сигнатуру параметрів функції, що експортується модулем за замовчуванням.
- Модуль за замовчуванням експортує `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` — це фрагмент документа, який можна безпосередньо вставити на сторінку, `node_li` — статичний кістяковий вузол, `patch(...args)` оновлює на місці текст, атрибути, умови та списки, а `unmount()` очищає дочірні вузли.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` читає й компілює файл шаблону; якщо `basedir` порожній, використовується каталог, у якому розташований шаблон.
- Після компіляції списку вузли повторно використовуються за ключем; віртуального DOM немає, а під час виконання імпортуються лише допоміжні функції.

### pugAstParse та pugFileParse

Імпортуйте `pugAstParse` та `pugFileParse` з `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` розбирає рядок із вихідним кодом і розгортає `include` за допомогою `pug-load`, повертаючи спрощене AST Pug. У разі помилки розбору викидається `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` читає й розбирає файл шаблону; якщо `basedir` порожній, `pug-load` використовує каталог, у якому розташований шаблон.

### Допоміжні функції для атрибутів і умов

Імпортуйте з `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: екранує текст HTML і значення атрибутів.
- `attrHtml(name, val)`: генерує окрему частину атрибута HTML. `null`, `undefined` і `false` повертають порожній рядок, `true` виводить лише ім’я атрибута, а інші значення екрануються й укладаються в подвійні лапки.
- `attrParts(attr_li = [], strip_key = false)` розбиває список атрибутів `{ name, val }` на статичні частини та динамічні вирази, повертаючи `[parts, dynamic_class_li]` і зберігаючи порядок атрибутів. Якщо `strip_key` встановлено, атрибут `key` пропускається.

Імпортуйте `condChain(node)` з `@webc.site/pugc/analyze.js`: вона розгортає вкладені умовні вузли Pug у формат `[[test, block], ...]`, а для останньої гілки `else` використовує порожній рядок як вираз умови.

### Середовище виконання та константи

- Модуль `@webc.site/pugc/rt.js` надає використані в результаті компіляції `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` і `$rmBlock`.
- `$tpl(html)` повертає функцію клонування фрагмента, яка після виклику повертає `[frag, node_li]`. `$f(node)` і `$n(node)` отримують відповідно перший дочірній вузол і наступний вузол-брат. `$t(node, val)` оновлює текст, `$a(el, key, val)` оновлює атрибут, `$cls(...parts)` об’єднує імена класів, `$c(el, val)` задає `className`, а `$h(el, html)` задає довірений HTML.
- `$if(anchor, branch_li)` повертає `[update, unmount]`, `update(index, arg_li)` перемикає та повторно використовує умовну гілку на вихідному місці, а кожен елемент `branch_li` — це функція, що повертає екземпляр рендерингу. `$each(anchor, itemMake, keyFn)` повертає `[update, unmount]`, `update(list, outer_li)` повторно використовує елементи списку за ключем, а якщо `keyFn(item, index)` опущено, використовується індекс. `$rmBlock(node_li, un_li)` послідовно виконує функції очищення та видаляє список вузлів.
- `@webc.site/pugc/const.js` експортує `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` та `VOID_TAG_SET`.
- Коди інструкцій компілятора `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） та `OP_EACH`（6） використовуються для передавання проміжного представлення між `analyze.js` та `dom.js`.
