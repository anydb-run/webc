# Интегрирано компилиране на Pug и инкрементално обновяване на DOM

Компилира шаблоните на Pug във функция за рендериране на HTML на сървърната страна и модул за фино обновяване на DOM в браузъра. Крайният продукт за браузъра не съдържа парсера на Pug и разчита само на лек времеви изпълнител.

## Използване

Демонстрацията е от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Един и същ шаблон на Pug генерира едновременно HTML за сървърната страна и модул за инкрементално обновяване в браузъра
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

Импортирайте `ssrCompile` и `ssrCompileFile` от `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` компилира изходния код на Pug и връща функция за рендериране `(...args) => html`. `filename` служи за разрешаване на относителни `include`, `basedir` е базовата директория за пътищата на включванията, а `param_li` задава имената на параметрите на функцията за рендериране.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` чете и компилира директно файла с шаблона; когато `basedir` е празен, се използва директорията, в която се намира шаблонът.
- Параметрите по подразбиране са `['p', 's', 'c', 'h']`, а в шаблона можете да извлечете данните на страницата с `- const [...] = p`. Динамичният текст и атрибутите се екранират автоматично, а `!=` извежда необработен HTML. Поддържат се тагове, атрибути, условия, `each` и `include`.
- Генерираната функция разчита само на помощни функции на времевия изпълнител и не зарежда модула на Pug. При неуспешно парсиране на шаблона се хвърля `ERR_PUGC_PARSE`, а при среща с временно неподдържан тип възел — `ERR_PUGC_UNSUPPORTED`.

### domCompile

Импортирайте `domCompile` и `domCompileFile` от входната точка по подразбиране `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` компилира в низ, представляващ самостоятелен ESM модул. `filename` и `basedir` служат за разрешаване на `include`, `rt_spec` задава спецификатора на модула на времевия изпълнител, а `param_sig` задава сигнатурата на параметрите на функцията, експортирана по подразбиране от модула.
- Модулът експортира по подразбиране `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` е документен фрагмент, който може да се вмъкне директно в страницата, `node_li` са възлите на статичния скелет, `patch(...args)` обновява на място текста, атрибутите, условията и списъците, а `unmount()` изчиства дъщерните възли.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` чете и компилира файла с шаблона; когато `basedir` е празен, се използва директорията, в която се намира шаблонът.
- След компилирането списъците преизползват възлите по ключ; няма виртуален DOM, а времевият изпълнител импортира само помощни функции.

### pugAstParse и pugFileParse

Импортирайте `pugAstParse` и `pugFileParse` от `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` парсира изходния низ и разгръща `include` чрез `pug-load`, връщайки изравненото Pug AST; при неуспешно парсиране се хвърля `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` чете и парсира файла с шаблона; когато `basedir` е празен, `pug-load` използва директорията, в която се намира шаблонът.

### Помощни функции за атрибути и условия

Импортирайте от `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: екраниране на HTML текст и стойности на атрибути.
- `attrHtml(name, val)`: генерира единичен фрагмент с HTML атрибут. `null`, `undefined` и `false` връщат празен низ, `true` извежда само името на атрибута, а останалите стойности се екранират и записват в двойни кавички.
- `attrParts(attr_li = [], strip_key = false)`: разделя списъка с атрибути `{ name, val }` на статични фрагменти и динамични изрази и връща `[parts, dynamic_class_li]`, запазвайки реда на атрибутите. `strip_key` пропуска атрибута `key`.

Импортирайте `condChain(node)` от `@webc.site/pugc/analyze.js`: разгръща вложените условни възли на Pug до `[[test, block], ...]`, като последният клон `else` използва празен низ като тестов израз.

### Времеви изпълнител и константи

- `@webc.site/pugc/rt.js` предоставя използваните от компилираните продукти `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` и `$rmBlock`.
- `$tpl(html)` връща функция за клониране на фрагмент, която при извикване връща `[frag, node_li]`. `$f(node)` и `$n(node)` четат първия дъщерен възел и следващия съседен възел. `$t(node, val)` обновява текста, `$a(el, key, val)` обновява атрибут, `$cls(...parts)` обединява имена на класове, `$c(el, val)` задава `className`, а `$h(el, html)` задава доверен HTML.
- `$if(anchor, branch_li)` връща `[update, unmount]`, `update(index, arg_li)` превключва на текущата позиция и повторно използва условния клон, като всеки елемент на `branch_li` е функция, връщаща рендеринг инстанция. `$each(anchor, itemMake, keyFn)` връща `[update, unmount]`, `update(list, outer_li)` повторно използва елементите на списъка според ключа, а при пропуснат `keyFn(item, index)` се използва индексът. `$rmBlock(node_li, un_li)` последователно изпълнява функциите за почистване и премахва списъка с възли.
- `@webc.site/pugc/const.js` експортира `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` и `VOID_TAG_SET`.
- Компилационните инструкции `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) и `OP_EACH` (6) се използват за предаване на междинно представяне между `analyze.js` и `dom.js`.
