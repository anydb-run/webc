# Izomorfa Pug-kompilado kaj kreskiga DOM-ĝisdatigo

Kompilu Pug-modelojn en HTML-renderman funkcion por la servilo kaj modulon por detalgrenaj DOM-ĝisdatigoj en la retumilo. La retumila produkto ne enhavas Pug-analizilon, sed dependas nur de malpeza rultempo.

## Uzo

Ekzemplo el [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// La sama Pug-modelo samtempe generas serveran HTML-on kaj kreskigan ĝisdatigan modulon por la retumilo
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponanto', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfacoj

### ssrCompile

Importu `ssrCompile` kaj `ssrCompileFile` el `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilas la Pug-fontkodon kaj returnas renderman funkcion de formo `(...args) => html`. `filename` servas por analizi relativajn `include`-jn, `basedir` estas la baza direktorio por inkludaj vojoj, kaj `param_li` specifas la parametrojn de la rendera funkcio.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` rekte legas kaj kompilas la modelan dosieron
- La defaŭltaj parametroj estas `['p', 's', 'c', 'h']`; en ŝablono oni povas uzi `- const [...] = p` por elpreni paĝdatumojn. Dinamika teksto kaj atributoj aŭtomate eskapiĝas; `!=` eligas la originalan HTML-on. Subtenataj estas etikedoj, atributoj, kondiĉoj, `each` kaj `include`.
- La generata funkcio dependas nur de la funkciadtempaj helpaj funkcioj kaj ne ŝargas la Pug-modulon. Ĉe malsukceso de ŝablona analizo oni ĵetas `ERR_PUGC_PARSE`; ĉe renkonto de ne ankoraŭ subtenata nodotipo oni ĵetas `ERR_PUGC_UNSUPPORTED`.

### domCompile

Oni importas `domCompile` kaj `domCompileFile` el la defaŭlta enirejo `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilas al sendependa ESM-modula ĉeno. `filename` kaj `basedir` servas por rezolvi `include`; `rt_spec` specifas la modulspecifilon de la funkciadtempo; `param_sig` specifas la parametrsignaturon de la defaŭlta eksporta funkcio de la modulo.
- La modulo defaŭlte eksportas `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` estas dokumenta fragmento, kiu povas esti rekte enmetita en la paĝon; `node_li` estas statika skeleta nodo; `patch(...args)` ĝisdatigas tekston, atributojn, kondiĉojn kaj listojn surloke; `unmount()` purigas la subnodojn.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` legas kaj kompilas la ŝablonan dosieron; kiam `basedir` estas malplena, oni uzas la direktorion de la ŝablono.
- Post kompilo, listojnodoj reuziĝas laŭ ŝlosilo; ne ekzistas vorta DOM, kaj dum funkciado-tempo oni importas nur la helpajn funkciojn.

### pugAstParse kaj pugFileParse

Oni importas `pugAstParse` kaj `pugFileParse` el `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analizas la fontĉenon kaj per `pug-load` disvolvas `include`; ĝi revenigas la plataigitan Pug-AST-on. Ĉe malsukceso de analizo ĝi ĵetas `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` legas kaj analizas la ŝablonan dosieron; kiam `basedir` estas malplena, `pug-load` uzas la direktorion de la ŝablono.

### Atributa kaj kondiĉa helpiloj

Oni importas el `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Eskapo de HTML-teksto kaj atributvaloroj.
- `attrHtml(name, val)`: Generas unuopan HTML-atributan fragmenton. `null`, `undefined` kaj `false` revenigas malplenan ĉenon; `true` eligas nur la atributnomon; aliaj valoroj, post eskapo, skribiĝas inter duoblaj citiloj.
- `attrParts(attr_li = [], strip_key = false)`：Dividas atributan liston de `{ name, val }` en statikajn fragmentojn kaj dinamikajn esprimojn, kaj returnas `[parts, dynamic_class_li]`, konservante la ordon de atributoj. `strip_key` preterlasas la atributon `key`.

Importas `condChain(node)` el `@webc.site/pugc/analyze.js`：Disvolvas nestitajn kondiciajn nodojn de Pug en `[[test, block], ...]`; la fina `else`-branĉo uzas malplenan ĉenon kiel testa esprimo.

### Rultempa medio kaj konstantoj

- `@webc.site/pugc/rt.js` provizas `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` kaj `$rmBlock` por uzo en la kompilita rezulto.
- `$tpl(html)` returnas funkcion por kloni fragmentojn; post alvoko ĝi returnas `[frag, node_li]`. `$f(node)` kaj `$n(node)` legas respektive la unuan subnodon kaj la sekvan fratan nodon. `$t(node, val)` ĝisdatigas tekston, `$a(el, key, val)` ĝisdatigas atributon, `$cls(...parts)` kunigas klasnomojn, `$c(el, val)` starigas `className`, kaj `$h(el, html)` starigas fidindan HTML-on.
- `$if(anchor, branch_li)` redonas `[update, unmount]`, `update(index, arg_li)` ŝanĝas kaj reuzas la kondiĉan branĉon ĉe la origina pozicio, kaj ĉiu elemento de `branch_li` estas funkcio, kiu redonas rendertan instancon. `$each(anchor, itemMake, keyFn)` redonas `[update, unmount]`, `update(list, outer_li)` reuzas listerojn laŭ la ŝlosilo, kaj se `keyFn(item, index)` estas preterlasita, oni uzas la indicon. `$rmBlock(node_li, un_li)` sinsekve plenumas purigajn funkciojn kaj forigas la nodliston.
- `@webc.site/pugc/const.js` eksportas `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` kaj `VOID_TAG_SET`.
- La kompilaj instrukcikodoj `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) kaj `OP_EACH` (6) estas uzataj por transdoni interan reprezenton inter `analyze.js` kaj `dom.js`.
