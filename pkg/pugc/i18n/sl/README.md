# Enakotipna kompilacija Puga in inkrementalne posodobitve DOM-a

Pug predloge kompilirajte v funkcijo za upodabljanje HTML-ja na strežniku in modul za drobnozrnate posodobitve DOM-a v brskalniku. Izdelek za brskalnik ne vsebuje parserja Puga, temveč je odvisen le od lahkega modula časa izvajanja.

## Uporaba

Demonstracija izvira iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Enaka predloga Puga hkrati ustvari HTML za strežnik in modul za inkrementalne posodobitve v brskalniku
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponenta', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Vmesnik

### ssrCompile

Iz `@webc.site/pugc/ssr.js` uvozite `ssrCompile` in `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilira izvorno kodo Puga in vrne funkcijo za upodabljanje `(...args) => html`. `filename` se uporablja za razčlenjevan
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` neposredno prebere in prevede datoteko predloge; če je `basedir` prazen, se uporabi imenik, v katerem je predloga.
- Privzeti parametri so `['p', 's', 'c', 'h']`, podatke o strani pa je v predlogi mogoče pridobiti z `- const [...] = p`. Dinamično besedilo in lastnosti se samodejno poberejo, `!=` pa izpiše izvorni HTML. Podprte so oznake, lastnosti, pogoji, `each` in `include`.
- Generirana funkcija je odvisna samo od pomožnih funkcij v času izvajanja in ne nalaga modula Pug. Če razčlenjevanje predloge ne uspe, se sproži `ERR_PUGC_PARSE`; ob naletu na za zdaj nepodprt tip vozlišča se sproži `ERR_PUGC_UNSUPPORTED`.

### domCompile

Iz privzetega vhoda `@webc.site/pugc` uvozite `domCompile` in `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` prevede v niz samostojnega modula ESM. `filename` in `basedir` se uporabljata za razčlenjevanje `include`, `rt_spec` določa specifikator modula za čas izvajanja, `param_sig` pa podpis parametrov privzeto izvožene funkcije modula.
- Privzeto izvoz modula je `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` je dokumentni odlomek, ki ga je mogoče neposredno vstaviti na stran, `node_li` so statična ogrodna vozlišča, `patch(...args)` na mestu posodobi besedilo, lastnosti, pogoje in sezname, `unmount()` pa počisti podvozlišča.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` prebere in prevede datoteko predloge; če je `basedir` prazen, se uporabi imenik, v katerem je predloga.
- Po prevodu se seznamski vozlišča ponovno uporabljajo po ključu; virtualnega DOM-a ni, v času izvajanja pa se uvozijo samo pomožne funkcije.

### pugAstParse in pugFileParse

Iz `@webc.site/pugc/parse.js` uvozite `pugAstParse` in `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` razčleni izvorni niz in z `pug-load` razširi `include`, nato pa vrne sploščeno Pug AST. Če razčlenjevanje ne uspe, se sproži `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` prebere in razčlani datoteko predloge; če je `basedir` prazen, `pug-load` uporabi imenik, v katerem je predloga.

### Pomožne funkcije za lastnosti in pogoje

Iz `@webc.site/pugc/attr.js` uvozite:

- `htmlEsc(val)`: pobiranje HTML besedila in vrednosti lastnosti.
- `attrHtml(name, val)`: ustvari posamezen fragment HTML lastnosti. `null`, `undefined` in `false` vrnejo prazen niz, `true` izpiše samo ime lastnosti, ostale vrednosti pa se po pobiranju zapišejo v narekovaje.
- `attrParts(attr_li = [], strip_key = false)`: seznam lastnosti `{ name, val }` razdeli na

Uvozite `condChain(node)` iz `@webc.site/pugc/analyze.js`: razširi vložena pogojna vozlišča Pug v `[[test, block], ...]`, kjer zadnja veja `else` kot testni izraz uporabi prazni niz.

### Čas izvrševanja in konstante

- `@webc.site/pugc/rt.js` zagotavlja `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` in `$rmBlock`, ki jih uporablja prevedeni izdelek.
- `$tpl(html)` vrne funkcijo za kloniranje fragmentov, ki ob klicu vrne `[frag, node_li]`. `$f(node)` in `$n(node)` prebereta prvo podvozlišče oziroma naslednje sorodno vozlišče. `$t(node, val)` posodobi besedilo, `$a(el, key, val)` posodobi lastnost, `$cls(...parts)` združi imena razredov, `$c(el, val)` nastavi `className`, `$h(el, html)` pa nastavi zaupanja vreden HTML.
- `$if(anchor, branch_li)` vrne `[update, unmount]`, `update(index, arg_li)` preklopi na prvotnem mestu in ponovno uporabi pogojno vejo, vsak element v `branch_li` pa je funkcija, ki vrne renderirano instanco. `$each(anchor, itemMake, keyFn)` vrne `[update, unmount]`, `update(list, outer_li)` ponovno uporabi elemente seznama po ključu, `keyFn(item, index)` pa se ob izpuščanju uporabi indeks. `$rmBlock(node_li, un_li)` zaporedoma izvede funkcije za čiščenje in odstrani seznam vozlišč.
- `@webc.site/pugc/const.js` izvaža `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` in `VOID_TAG_SET`.
- Kode prevajanja `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5）in `OP_EACH`（6）se uporabljajo za prenos vmesne predstave med `analyze.js` in `dom.js`.
