# Pug-ның изоморф компиляциясе һәм өлешчә DOM яңарту

Pug шаблонын сервер ягында HTML рендерлау функциясенә һәм браузер ягында нечкә дәрәҗәдә DOM яңарту модуленә компиляцияләгез. Браузер өчен чыгарылган продукт Pug парсерын үз эченә алмый, ул бары җиңел йөртүче мохиткә генә таяна.

## Куллану

Демонстрация [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) файлыннан алынган:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Бер үк Pug шаблоны сервер ягында HTML-ны да, браузер өчен өлешчә яңарту модулен дә генерацияли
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

## Интерфейслар

### ssrCompile

`@webc.site/pugc/ssr.js` модуленнән `ssrCompile` һәм `ssrCompileFile` функцияләрен импортлагыз.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug чыганак кодын компиляцияли һәм `(...args) => html` рендерлау функциясен кайтара. `filename` релятив `include` белән эшләү өчен кулланыла, `basedir` — кертелгән файлларның базис каталогы, ә `param_li` рендерлау функциясе параметрларының исемнәрен билгели.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` шаблон файлын турыдан-туры укып компиляцияли; `basedir` буш булса, шаблон урнашкан каталог кулланыла.
- Параметрларның стандарт кыйммәте — `['p', 's', 'c', 'h']`; шаблонда `- const [...] = p` ярдәмендә бит мәгълүматын алырга мөмкин. Динамик текстлар һәм атрибутлар автоматик рәвештә эскепәсләнә, ә `!=` башлангыч HTML-ны чыгара. Теглар, атрибутлар, шартлар, `each` һәм `include` хуплана.
- Генерацияләнгән функция бары йөртүче ярдәмче функцияләренә генә таяна, Pug модулен йөкләми. Шаблонны парсерлау уңышсыз булса, `ERR_PUGC_PARSE` хатасы ташлана, ә әлегә хупланмаган төр элемент очраганда — `ERR_PUGC_UNSUPPORTED`.

### domCompile

Стандарт кереш ноктасы булган `@webc.site/pugc` модуленнән `domCompile` һәм `domCompileFile` функцияләрен импортлагыз.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` кодын аерым ESM модуле юлтамасы итеп компиляцияли. `filename` һәм `basedir` `include` белән эшләү өчен кулланыла, `rt_spec` йөртүче модуленең спецификациясен, ә `param_sig` модульнең стандарт экспортланган функциясе параметрларының сигнатурасын билгели.
- Модуль стандарт рәвештә `(p, s, c, h) => [frag, node_li, patch, unmount]` функциясен экспортлый. `frag` — биткә турыдан-туры кертелә торган документ фрагменты, `node_li` — статик каркас элементлар исемлеге, `patch(...args)` текстны, атрибутларны, шартларны һәм исемлекләрне урынында яңарта, ә `unmount()` аскы элементларны чистарта.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` шаблон файлын укып компиляцияли, `basedir` буш булганда шаблон урнашкан директория кулланыла.
- Тизлеме компиляцияләнгәннән соң төерләр ачкыч буенча кабат кулланыла; виртуаль DOM юк, runtime-да ярдәмче функцияләр генә кертелә.

### pugAstParse һәм pugFileParse

`@webc.site/pugc/parse.js` дән `pugAstParse`, `pugFileParse` кертелә.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` чыганма код юлын анализлап, `pug-load` аша `include` киңәйтә, ясрылаштырылган Pug AST кире кайтара, анализ буш киткәндә `[ERR_PUGC_PARSE, filename, message]` таша.
- `pugFileParse(file_path, basedir = '')` шаблон файлын укып анализлый, `basedir` буш булганда `pug-load` шаблон урнашкан директорияне куллана.

### Үзенлекләр һәм шарт ярдәмчеләре

`@webc.site/pugc/attr.js` файлыннан импортлау:

- `htmlEsc(val)`: HTML текстын һәм атрибут кыйммәтләрен экранизацияләү.
- `attrHtml(name, val)`: бер HTML атрибуты фрагментын төзи. `null`, `undefined` һәм `false` буш юл кайтара, `true` бары тик атрибут исемен чыгара, башка кыйммәтләр экранизацияләнә һәм куш тырнак эченә языла.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` атрибутлар исемлеген статик фрагментларга һәм динамик аңлатмаларга бүлә, `[parts, dynamic_class_li]` кайтара, атрибутлар тәртибен саклый. `strip_key` `key` атрибутын үткәреп җибәрә.

`@webc.site/pugc/analyze.js` файлыннан `condChain(node)` импортлау: ул бер-берсенә кертелгән Pug шартлы төеннәрен `[[test, block], ...]` рәвешенә җәя, соңгы `else` тармагы сынау аңлатмасы буларак буш юл куллана.

### Эшләү вакыты һәм константалар

- `@webc.site/pugc/rt.js` компиляцияләнгән нәтиҗәләрдә кулланыла торган `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` һәм `$rmBlock` тәэмин итә.
- `$tpl(html)` фрагментның клонлаштыру функциясен кайтара, чакырылганнан соң `[frag, node_li]` кайтара. `$f(node)` һәм `$n(node)` беренче бала төенне һәм киләсе кардәш төенне укый. `$t(node, val)` текстны яңарта, `$a(el, key, val)` атрибутны яңарта, `$cls(...parts)` класс исемнәрен берләштерә, `$c(el, val)` `className` куя, `$h(el, html)` ышанычлы HTML куя.
- `$if(anchor, branch_li)` `[update, unmount]` кайтара, `update(index, arg_li)` баштапкы урында шартлы тармакларны алыштыра һәм аларны кабат куллана, `branch_li`-ның һәр elementi рендерлау инстансын кайтара торган функция. `$each(anchor, itemMake, keyFn)` `[update, unmount]` кайтара, `update(list, outer_li)` ачкыч буенча исемлек элементларын кабат куллана, `keyFn(item, index)` күрсәтелмәгәндә индекс кулланыла. `$rmBlock(node_li, un_li)` чистарту функцияләрен чиратлап башкара һәм төйеннәр исемлеген бетерә.
- `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` һәм `VOID_TAG_SET` кыйммәтләрен экспортлый.
- Компиляция кодлары `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) һәм `OP_EACH` (6) `analyze.js` белән `dom.js` арасында арадаш күрсәтелешне тапшыру өчен кулланыла.
