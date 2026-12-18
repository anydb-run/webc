# Pug: isomorf kompilering og inkrementel DOM-opdatering

Kompilerer Pug-skabeloner til server-side HTML-renderingsfunktioner og browser-side moduler med fin granulær DOM-opdatering. Browser-udgaven indeholder ikke Pug-parseren, kun en letvægts-runtime.

## Brug

Demonstrationen stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Samme Pug-skabelon genererer både server-side HTML og browser-side modul med inkrementelle opdateringer
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponent', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Grænseflade

### ssrCompile

Importér `ssrCompile` og `ssrCompileFile` fra `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilerer Pug-kildekode og returnerer renderingsfunktionen `(...args) => html`. `filename` bruges til at løse relative `include`-stier, `basedir` angiver basismappen for inklusionsstier, og `param_li` angiver parameternavne til renderingsfunktionen.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` læser og kompilerer skabelonfilen direkte. Hvis `basedir` er tom, bruges mappen, hvor skabelonen ligger.
- Standardparametrene er `['p', 's', 'c', 'h']`, og i skabelonen kan man hente sidedata med `- const [...] = p`. Dynamisk tekst og attributter escapes automatisk, mens `!=` udskriver rå HTML. Understøtter tags, attributter, betingelser, `each` og `include`.
- Den genererede funktion er kun afhængig af runtime-hjælpfunktioner og indlæser ikke Pug-modulet. Hvis skabelonparsningen mislykkes, udløses `ERR_PUGC_PARSE`; hvis der stødes på en endnu ikke understøttet nodetype, udløses `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importer `domCompile` og `domCompileFile` fra standardindgangen `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilerer til en streng med et selvstændigt ESM-modul. `filename` og `basedir` bruges til at analysere `include`, `rt_spec` angiver runtime-modulets specifikation, og `param_sig` angiver parameter-signaturen for modulets standardeksportfunktion.
- Modulets standardeksport er `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` er et dokumentfragment, der kan indsættes direkte på siden, `node_li` er en statisk skeletnode, `patch(...args)` opdaterer tekst, attributter, betingelser og lister på stedet, og `unmount()` rydder undernoder.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` læser og kompilerer skabelonfilen; hvis `basedir` er tom, bruges skabelonens mappe.
- Efter kompilering af lister genbruges noder efter nøgle; der anvendes ikke virtuel DOM, og runtime importerer kun hjælpefunktioner.

### pugAstParse og pugFileParse

Importer `pugAstParse` og `pugFileParse` fra `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analyserer kildestrengen og udvider `include` via `pug-load`. Den returnerer en flad Pug AST; hvis analysen mislykkes, udløses `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` læser og analyserer skabelonfilen; hvis `basedir` er tom, bruger `pug-load` skabelonens mappe.

### Hjælp til attributter og betingelser

Importer fra `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escaper HTML-tekst og attributværdier.
- `attrHtml(name, val)`: Genererer et enkelt HTML-attributstykke. `null`, `undefined` og `false` returnerer en tom streng; `true` udskriver kun attributnavnet; andre værdier escapes og indsættes i dobbeltanførselstegn.
- `attrParts(attr_li = [], strip_key = false)`: Opdeler en liste med `{ name, val }`-attributter i statiske stykker og dynamiske udtryk og returnerer `[parts, dynamic_class_li]`, mens attributternes rækkefølge bevares. `strip_key` udelader `key`-attributten.

Importer `condChain(node)` fra `@webc.site/pugc/analyze.js`: Udvider indlejrede Pug-betingelsesnoder til `[[test, block], ...]`; den sidste `else`-gren bruger en tom streng som testudtryk.

### Runtime og konstanter

- `@webc.site/pugc/rt.js` stiller `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` og `$rmBlock` til rådighed for de kompilerede resultater.
- `$tpl(html)` returnerer en kloningsfunktion for fragmenter, som ved kald returnerer `[frag, node_li]`. `$f(node)` og `$n(node)` læser henholdsvis den første undernode og den næste søsternode. `$t(node, val)` opdaterer tekst, `$a(el, key, val)` opdaterer attributter, `$cls(...parts)` slår klassenavne sammen, `$c(el, val)` sætter `className`, og `$h(el, html)` sætter betroet HTML.
- `$if(anchor, branch_li)` returnerer `[update, unmount]`, hvor `update(index, arg_li)` skifter og genbruger betingede grene på den oprindelige position; hvert element i `branch_li` er en funktion, der returnerer et renderingsinstans. `$each(anchor, itemMake, keyFn)` returnerer `[update, unmount]`, hvor `update(list, outer_li)` genbruger listeemner baseret på nøgler; når `keyFn(item, index)` udelades, bruges indekset. `$rmBlock(node_li, un_li)` udfører oprydningsfunktionerne efter hinanden og fjerner nodelisten.
- `@webc.site/pugc/const.js` eksporterer `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` og `VOID_TAG_SET`.
- Kompileringens instruktionskoder `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) og `OP_EACH` (6) bruges til at overføre en mellemrepræsentation mellem `analyze.js` og `dom.js`.
