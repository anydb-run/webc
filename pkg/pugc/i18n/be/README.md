# Ізамаўфнае кампіляванне Pug і інкрэментнае абнаўленне DOM

Кампілюе шаблон Pug у функцыю рэндэрынгу HTML на баку сервера і модуль дэталёвага абнаўлення DOM на баку браўзера. Браўзерны вынік не ўключае парсэр Pug і залежыць толькі ад лёгкага часу выканання.

## Выкарыстанне

Дэманстрацыя ўзята з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Адзін і той жа шаблон Pug адначасова генеруе серверны HTML і модуль інкрэментальных абнаўленняў для браўзера
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['кампанент', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Інтэрфейс

### ssrCompile

Імпартаваць `ssrCompile` і `ssrCompileFile` з `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` кампілюе зыходны код Pug і вяртае функцыю рэндэрынгу `(...args) => html`. `filename` выкарыстоўваецца для разбору адносных `include`, `basedir` задае базавы каталог для шляхоў уключэння, `param_li` указвае імёны параметраў функцыі рэндэрынгу.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` непасрэдна чытае і кампілюе файл шаблона; калі `basedir` пусты, выкарыстоўваецца каталог, у якім знаходзіцца шаблон.
- Параметр па змаўчанні — `['p', 's', 'c', 'h']`; у шаблоне можна атрымаць даныя старонкі праз `- const [...] = p`. Дынамічны тэкст і атрыбуты аўтаматычна экранируюцца, `!=` выводзіць сыры HTML. Падтрымліваюцца тэгі, атрыбуты, умовы, `each` і `include`.
- Генеруемая функцыя залежыць толькі ад дапаможных функцый часу выканання і не загружае модуль Pug. Пры няўдачным разборы шаблона выбрасваецца `ERR_PUGC_PARSE`, а пры сустрэчы з часова непадтрымліваемым тыпам вузла выбрасваецца `ERR_PUGC_UNSUPPORTED`.

### domCompile

Імпартаваць `domCompile` і `domCompileFile` з асноўнай кропкі ўваходу `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` кампілюе ў радок незалежнага модуля ESM. `filename` і `basedir` выкарыстоўваюцца для разбору `include`, `rt_spec` задае спецыфікатар модуля часу выканання, `param_sig` указвае сигнатуру параметраў функцыі, якую модуль экспартуе па змаўчанні.
- Модуль па змаўчанні экспартуе `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` — фрагмент дакумента, які можна непасрэдна ўставіць на старонку, `node_li` — статычныя каркасныя вузлы, `patch(...args)` абнаўляе на месцы тэкст, атрыбуты, умовы і спісы, `unmount()` ачышчае даччыныя вузлы.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` чытае і кампілюе файл шаблона; калі `basedir` пусты, выкарыстоўваецца каталог, у якім знаходзіцца шаблон.
- Пасля кампіляцыі спісаў вузлы паўторна выкарыстоўваюцца паводле ключоў; віртуальнага DOM няма, у час выканання імпартаюцца толькі дапаможныя функцыі.

### pugAstParse і pugFileParse

Імпартаваць `pugAstParse` і `pugFileParse` з `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` разбірае радок зыходнага коду і праз `pug-load` раскрывае `include`, вяртаючы сплясканае Pug AST; пры няўдачным разборы выбрасваецца `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` чытае і разбірае файл шаблона; калі `basedir` пусты, `pug-load` выкарыстоўвае каталог, у якім знаходзіцца шаблон.

### Дапаможныя сродкі для атрыбутаў і умоў

Імпартаваць з `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Эскапіраванне HTML-тэксту і значэнняў атрыбутаў.
- `attrHtml(name, val)`: Стварае асобны фрагмент HTML-атрыбута. `null`, `undefined` і `false` вяртаюць пустой радок, `true` выводзіць толькі назву атрыбута, а іншыя значэнні эскапіруюцца і пішуцца ў двойныя цытаты.
- `attrParts(attr_li = [], strip_key = false)`: Разбівае спіс атрыбутаў `{ name, val }` на статычныя фрагменты і дынамічныя выразы, вяртаючы `[parts, dynamic_class_li]`, захоўваючы парадак атрыбутаў. Пры зададзеным `strip_key` атрыбут `key` прапускаецца.

Імпартаваць `condChain(node)` з `@webc.site/pugc/analyze.js`: разгортвае ўкладзеныя ўмовныя вузлы Pug у выглядзе `[[test, block], ...]`; апошняя галіна `else` выкарыстоўвае пустой радок як тэставы выраз.

### Час выканання і канстанты

- `@webc.site/pugc/rt.js` прадастаўляе `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` і `$rmBlock` для выкарыстання ў выніку кампіляцыі.
- `$tpl(html)` вяртае функцыю кланавання фрагмента, якая пасля выкліку вяртае `[frag, node_li]`. `$f(node)` і `$n(node)` чытаюць адпаведна першы даччыны вузел і наступны вузел-браць. `$t(node, val)` абнаўляе тэкст, `$a(el, key, val)` абнаўляе атрыбут, `$cls(...parts)` аб'ядноўвае імёны класаў, `$c(el, val)` задае `className`, а `$h(el, html)` задае давераны HTML.
- `$if(anchor, branch_li)` вяртае `[update, unmount]`, `update(index, arg_li)` пераключае і паўторна выкарыстоўвае ўмоўныя галіны на месцы, кожны элемент `branch_li` з'яўляецца функцыяй, якая вяртае асобнік рэндэрынгу. `$each(anchor, itemMake, keyFn)` вяртае `[update, unmount]`, `update(list, outer_li)` паўторна выкарыстоўвае элементы спісу паводле ключа, калі `keyFn(item, index)` апушчаны, выкарыстоўваецца індэкс. `$rmBlock(node_li, un_li)` паслядоўна выконвае функцыі ачысткі і выдаляе спіс вузлоў.
- `@webc.site/pugc/const.js` экспартуе `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` і `VOID_TAG_SET`.
- Коды кампіляцыйных інструкцый `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) і `OP_EACH` (6) выкарыстоўваюцца для перадачы прамежкавага прадстаўлення паміж `analyze.js` і `dom.js`.
