# Pug-тің изоморфты компиляциясы және DOM-ды іріктеп жаңарту

Pug шаблондарын сервер жағындағы HTML рендерлеу функциясына және браузер жағындағы DOM-ды ұсақ дәрежеде жаңарту модуліне компиляциялайды. Браузерлік нәтиже Pug талдағышын қамтымайды, тек жеңіл жұмыс істеу ортасына сүйенеді.

## Қолдану

Мысал [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) файлынан алынған:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Бірдей Pug шаблony сервер жағындағы HTML-ді және браузердегі іріктеп жаңарту модулін қатар жасайды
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

## Интерфейстер

### ssrCompile

`@webc.site/pugc/ssr.js` модулінен `ssrCompile`, `ssrCompileFile` импорттау.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Pug бастапқы кодын құрастырып, `(...args) => html` рендерлеу функциясын қайтарады. `filename` салыстырмалы `include` жолдарын талдау үшін, `basedir` қосу жолдарының базалық каталогы үшін, ал `param_li` рендерлеу функциясының параметр атауларын көрсету үшін қолданылады.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` үлгі файлын тікелей оқып құрастырады, `basedir` бос болғанда үлгі орналасқан каталогты пайдаланады.
- Әдепкі параметрлер — `['p', 's', 'c', 'h']`, үлгіде `- const [...] = p` арқылы бет деректерін алуға болады. Динамикалық мәтін мен атрибуттар автоматты түрде экрандалады, `!=` өңделмеген HTML шығарады. Тегтер, атрибуттар, шарттар, `each` және `include` қолдау көрсетіледі.
- Жасалған функция тек орындалу кезіндегі көмекші функцияларға тәуелді, Pug модулін жүктемейді. Үлгіні талдау сәтсіз болса `ERR_PUGC_PARSE` лақтырылады, әзірге қолдау көрсетілмейтін түйін түрі кездессе `ERR_PUGC_UNSUPPORTED` лақтырылады.

### domCompile

Әдепкі кіру нүктесі `@webc.site/pugc` модулінен `domCompile`, `domCompileFile` импорттау.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` дербес ESM модуль жолына құрастырады. `filename` пен `basedir` `include` жолдарын талдау үшін, `rt_spec` орындалу кезіндегі модуль сипаттамасын, ал `param_sig` модульдің әдепкі экспортталатын функциясының параметр қолтаңбасын көрсетеді.
- Модуль әдепкі бойынша `(p, s, c, h) => [frag, node_li, patch, unmount]` экспорттайды. `frag` — бетке тікелей кіргізуге болатын құжат үзіндісі, `node_li` — статикалық қаңқа түйіндері, `patch(...args)` мәтінді, атрибуттарды, шарттарды және тізімдерді сол орнында жаңартады, `unmount()` бала түйіндерді тазалайды.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` үлгі файлын оқып құрастырады, `basedir` бос болғанда үлгі орналасқан каталогты пайдаланады.
- Тізімдер құрастырылғаннан кейін түйіндер кілт бойынша қайта пайдаланылады; виртуалды DOM жоқ, орындалу кезінде тек көмекші функциялар импортталады.

### pugAstParse және pugFileParse

`@webc.site/pugc/parse.js` модулінен `pugAstParse`, `pugFileParse` импорттау.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` бастапқы код жолын талдап, `pug-load` арқылы `include` жолдарын ашады және жазықталған Pug AST қайтарады; талдау сәтсіз болса `[ERR_PUGC_PARSE, filename, message]` лақтырылады.
- `pugFileParse(file_path, basedir = '')` үлгі файлын оқып талдайды, `basedir` бос болғанда `pug-load` үлгі орналасқан каталогты пайдаланады.

### Атрибут пен шарт көмекшілері

`@webc.site/pugc/attr.js` модулінен импорттау:

- `htmlEsc(val)`: HTML мәтіні мен атрибут мәнін экрандау.
- `attrHtml(name, val)`: бір HTML атрибут үзіндісін жасайды. `null`, `undefined` және `false` бос жол қайтарады, `true` тек атрибут атауын шығарады, қалған мәндер экрандалып, қос тырнақшаға жазылады.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` атрибуттар тізімін статикалық үзінділер мен динамикалық өрнектерге бөліп, `[parts, dynamic_class_li]` қайтарады, атрибут ретін сақтайды. `strip_key` `key` атрибутын өткізіп жібереді.

`@webc.site/pugc/analyze.js` модулінен `condChain(node)` импорттау: кірістірілген Pug шарт түйіндерін `[[test, block], ...]` түрінде ашады, соңғы `else` тармағы сынақ өрнегі ретінде бос жолды пайдаланады.

### Орындалу кезі мен тұрақтылар

- `@webc.site/pugc/rt.js` құрастырылған өнім пайдаланатын `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` және `$rmBlock` ұсынады.
- `$tpl(html)` үзіндіні клондау функциясын қайтарады, шақырғанда `[frag, node_li]` қайтарады. `$f(node)` және `$n(node)` бірінші бала түйінді және келесі бауыр түйінді оқиды. `$t(node, val)` мәтінді жаңартады, `$a(el, key, val)` атрибутты жаңартады, `$cls(...parts)` класс атауларын біріктіреді, `$c(el, val)` `className` орнатады, `$h(el, html)` сенімді HTML орнатады.
- `$if(anchor, branch_li)` `[update, unmount]` қайтарады, `update(index, arg_li)` бастапқы позицияда шартты тармақты ауыстырып, оны қайта пайдаланады, `branch_li`-тің әр элементі рендерлеу инстансын қайтаратын функция. `$each(anchor, itemMake, keyFn)` `[update, unmount]` қайтарады, `update(list, outer_li)` кілт бойынша тізім элементтерін қайта пайдаланады, `keyFn(item, index)` келтірілмесе, тәртіптік сан қолданылады. `$rmBlock(node_li, un_li)` тазалау функцияларын кезекпен орындап, түйіндер тізімін жояды.
- `@webc.site/pugc/const.js` файл `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` және `VOID_TAG_SET` мәндерін экспорттайды.
- Компиляциялық нұсқау кодтары `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) және `OP_EACH` (6) `analyze.js` пен `dom.js` арасында аралық өрнектеуді беру үшін қолданылады.
