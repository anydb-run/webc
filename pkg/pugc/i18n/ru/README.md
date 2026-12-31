# Изоморфная компиляция Pug и инкрементное обновление DOM

Шаблоны Pug компилируются в функции рендеринга HTML на стороне сервера и модули тонко-зернистого обновления DOM в браузере. Браузерный артефакт не содержит парсера Pug и зависит только от лёгкого рантайма.

## Использование

Демо из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Один и тот же шаблон Pug генерирует и серверный HTML, и модуль инкрементного обновления в браузере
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

## Интерфейс

### ssrCompile

Из `@webc.site/pugc/ssr.js` импортируются `ssrCompile`, `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` компилирует исход
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` — непосредственно читает шаблонный файл для компиляции; если `basedir` пуст, используется каталог, в котором находится шаблон.
- Параметры по умолчанию — `['p', 's', 'c', 'h']`; в шаблоне можно извлечь данные страницы через `- const [...] = p`. Динамический текст и атрибуты автоматически экранируются, `!=` выводит сырой HTML. Поддерживаются теги, атрибуты, условия, `each` и `include`.
- Генерируемые функции зависят только от вспомогательных функций времени выполнения и не загружают модуль Pug. При ошибке разбора шаблона выбрасывается `ERR_PUGC_PARSE`, при встрече неподдерживаемого типа узла — `ERR_PUGC_UNSUPPORTED`.

### domCompile

Импорт `domCompile`, `domCompileFile` из модуля по умолчанию `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` компилирует шаблон в строку автономного ESM-модуля. `filename` и `basedir` используются для разрешения `include`, `rt_spec` задаёт спецификатор модуля времени выполнения, `param_sig` задаёт сигнатуру параметров функции по умолчанию экспорта модуля.
- Функция по умолчанию экспорта модуля — `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` — фрагмент документа, который можно вставить на страницу, `node_li` — статические узлы-скелеты, `patch(...args)` обновляет текст, атрибуты, условия и списки на месте, `unmount()` очищает дочерние узлы.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` — чтение шаблонного файла и компиляция; если `basedir` пуст, используется каталог, в котором находится шаблон.
- После компиляции списки переиспользуют узлы по ключу; виртуального DOM нет, во время выполнения импортируются только вспомогательные функции.

### pugAstParse и pugFileParse

Импорт `pugAstParse`, `pugFileParse` из `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` разбирает строку-исходник и раскрывает `include` через `pug-load`, возвращает сплющенное дерево AST Pug; при ошибке разбора выбрасывается `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` читает и разбирает шаблонный файл; если `basedir` пуст, `pug-load` использует каталог, в котором находится шаблон.

### Атрибуты и условия: вспомогательные функции

Импорт из `@webc.site/pugc/attr.js`:

- `htmlEsc(val)` — экранирование HTML-текста и значений атрибутов.
- `attrHtml(name, val)` — генерация одного фрагмента HTML-атрибута. Значения `null`, `undefined` и `false` дают пустую строку, `true` выводит только имя атрибута, остальные значения экранируются и записываются в двойные кавычки.
- `attrParts(attr_li = [], strip_key = false)` — разделяет список атрибутов `{ name, val }` на статические фрагменты и динамические выражения, возвращает `[parts, dynamic_class_li]`, сохраняя порядок атрибутов. Флаг `strip_key` пропускает атрибут `key`.

Импорт `condChain(node)` из `@webc.site/pugc/analyze.js`: раскрывает вложенные узлы условий Pug в `[[test, block], ...]`; последний блок `else` использует пуст

### Время выполнения и константы

- `@webc.site/pugc/rt.js` предоставляет используемые в результатах компиляции `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` и `$rmBlock`.
- `$tpl(html)` возвращает функцию клонирования фрагмента, вызов которой возвращает `[frag, node_li]`. `$f(node)` и `$n(node)` считывают первый дочерний узел и следующий узел-брат. `$t(node, val)` обновляет текст, `$a(el, key, val)` обновляет атрибут, `$cls(...parts)` объединяет имена классов, `$c(el, val)` устанавливает `className`, `$h(el, html)` устанавливает доверенный HTML.
- `$if(anchor, branch_li)` возвращает `[update, unmount]`, `update(index, arg_li)` переключает и повторно использует условную ветку на исходном месте, каждый элемент `branch_li` — функция, возвращающая экземпляр рендеринга. `$each(anchor, itemMake, keyFn)` возвращает `[update, unmount]`, `update(list, outer_li)` повторно использует элементы списка по ключу, при опущении `keyFn(item, index)` используется индекс. `$rmBlock(node_li, un_li)` последовательно выполняет функции очистки и удаляет список узлов.
- `@webc.site/pugc/const.js` экспортирует `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` и `VOID_TAG_SET`.
- Коды инструкций компиляции `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） и `OP_EACH`（6） используются для передачи промежуточного представления между `analyze.js` и `dom.js`.
