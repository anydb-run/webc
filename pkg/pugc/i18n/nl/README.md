# Isomorfie Pug-compilatie en incrementele DOM-updates

Compileert Pug-sjablonen tot een server-side HTML-renderingsfunctie en een client-side module voor gedetailleerde DOM-updates. De client-output bevat geen Pug-parser en is enkel afhankelijk van een lichtgewicht runtime.

## Gebruik

Voorbeeld afkomstig van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Met hetzelfde Pug-sjabloon worden zowel server-side HTML als een client-module voor incrementele updates gegenereerd
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['component', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## API

### ssrCompile

Importeer `ssrCompile` en `ssrCompileFile` uit `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compileert Pug-broncode en retourneert een renderingsfunctie `(...args) => html`. `filename` wordt gebruikt voor het oplossen van relatieve `include`-verwijzingen, `basedir` is de basismap voor inclusies en `param_li` specificeert de parameternamen van de renderingsfunctie.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` leest en compileert direct een sjabloonbestand. Als `basedir` leeg is, wordt de map van het sjabloonbestand gebruikt.
- De standaardparameters zijn `['p', 's', 'c', 'h']`. In het sjabloon kunt u met `- const [...] = p` de paginadata ophalen. Dynamische tekst en attributen worden automatisch geëscaped; `!=` geeft onbewerkte HTML weer. Tags, attributen, condities, `each` en `include` worden ondersteund.
- De gegenereerde functie is enkel afhankelijk van runtime-hulpfuncties en laadt de Pug-module niet. Een mislukte sjabloonparsing werpt `ERR_PUGC_PARSE`; een niet-ondersteund knooptype werpt `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importeer `domCompile` en `domCompileFile` vanuit de standaard-entrypoint `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compileert naar een onafhankelijke ESM-modulestring. `filename` en `basedir` worden gebruikt voor het oplossen van `include`-verwijzingen, `rt_spec` specificeert de runtime-modulespecificatie en `param_sig` bepaalt de parametersignatuur van de standaardexport van de module.
- De module exporteert standaard `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` is een documentfragment dat rechtstreeks in de pagina kan worden ingevoegd, `node_li` bevat de statische skeletknopen, `patch(...args)` werkt tekst, attributen, condities en lijsten ter plaatse bij en `unmount()` ruimt de kindknopen op.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` leest en compileert een sjabloonbestand. Als `basedir` leeg is, wordt de map van het sjabloonbestand gebruikt.
- Na compilatie worden knopen in lijsten via hun sleutel hergebruikt; er is geen virtuele DOM en de runtime importeert enkel hulpfuncties.

### pugAstParse en pugFileParse

Importeer `pugAstParse` en `pugFileParse` uit `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parseert een broncodestring en breidt `include`-verwijzingen uit via `pug-load`. Het retourneert een geflatteerde Pug AST en werpt bij een parseerfout `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` leest en parseert een sjabloonbestand. Als `basedir` leeg is, gebruikt `pug-load` de map van het sjabloonbestand.

### Hulpmiddelen voor attributen en condities

Importeer uit `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escapes HTML-tekst en attribuutwaarden.
- `attrHtml(name, val)`: Genereert een enkel HTML-attribuutfragment. `null`, `undefined` en `false` retourneren een lege string; `true` geeft alleen de attribuutnaam weer; andere waarden worden geëscaped en tussen aanhalingstekens geplaatst.
- `attrParts(attr_li = [], strip_key = false)`: Splits een `{ name, val }`-attributenlijst op in statische fragmenten en dynamische expressies en retourneert `[parts, dynamic_class_li]`, waarbij de volgorde van de attributen behouden blijft. `strip_key` slaat het `key`-attribuut over.

Importeer `condChain(node)` uit `@webc.site/pugc/analyze.js`: breidt geneste Pug-conditieknopen uit tot `[[test, block], ...]`. De laatste `else`-tak gebruikt een lege string als testexpressie.

### Runtime en constanten

- `@webc.site/pugc/rt.js` levert de door de gecompileerde output gebruikte variabelen `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` en `$rmBlock`.
- `$tpl(html)` retourneert een fragment-clonefunctie die bij aanroep `[frag, node_li]` oplevert. `$f(node)` en `$n(node)` lezen respectievelijk de eerste kindknoop en de volgende broederknoop. `$t(node, val)` werkt de tekst bij, `$a(el, key, val)` werkt een attribuut bij, `$cls(...parts)` voegt klassenamen samen, `$c(el, val)` stelt `className` in en `$h(el, html)` stelt vertrouwde HTML in.
- `$if(anchor, branch_li)` geeft `[update, unmount]` terug; `update(index, arg_li)` wisselt op de oorspronkelijke positie en hergebruikt de voorwaardelijke tak, waarbij elk item in `branch_li` een functie is die een render-instantie retourneert. `$each(anchor, itemMake, keyFn)` geeft `[update, unmount]` terug; `update(list, outer_li)` hergebruikt lijstitems op basis van de sleutel, en als `keyFn(item, index)` wordt weggelaten, wordt de index gebruikt. `$rmBlock(node_li, un_li)` voert de opruimfuncties achtereenvolgens uit en verwijdert de node-lijst.
- `@webc.site/pugc/const.js` exporteert `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` en `VOID_TAG_SET`.
- De compileringsinstructiecodes `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）en `OP_EACH`（6）worden gebruikt om een tussenrepresentatie over te dragen tussen `analyze.js` en `dom.js`.
