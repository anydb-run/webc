# Pug isomorf kompilering og inkrementell DOM-oppdatering

Kompiler Pug-maler til en HTML-gjengivelsesfunksjon for serveren og en modul for finmaskert DOM-oppdatering i nettleseren. Nettleserproduktet inneholder ikke Pug-parseren og er bare avhengig av en lett kjøretid.

## Bruk

Demonstrasjonen er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Samme Pug-mal genererer både server-HTML og en modul for inkrementell oppdatering i nettleseren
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

## Grensesnitt

### ssrCompile

Importer `ssrCompile` og `ssrCompileFile` fra `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilerer Pug-kildekoden og returnerer en gjengivelsesfunksjon av formen `(...args) => html`. `filename` brukes til å løse relative `include`-er, `basedir` er basiskatalogen for inkluderingsstier, og `param_li` angir parameternavnene til gjengivelsesfunksjonen.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` leser og kompilerer malsfilen direkte. Når `basedir` er tom, brukes katalogen der malen ligger.
- Standardparameterne er `['p', 's', 'c', 'h']`, og i malen kan sidedata hentes med `- const [...] = p`. Dynamisk tekst og attributter escapes automatisk, og `!=` skriver ut rå HTML. Støtter tagger, attributter, betingelser, `each` og `include`.
- Den genererte funksjonen er bare avhengig av hjelpefunksjoner i kjøretiden og laster ikke Pug-modulen. Hvis malen ikke kan parses, kastes `ERR_PUGC_PARSE`; hvis en nodetype som ennå ikke støttes, påtreffes, kastes `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importer `domCompile` og `domCompileFile` fra standardinngangen `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilerer til en selvstendig ESM-modulstreng. `filename` og `basedir` brukes til å løse `include`-er, `rt_spec` angir spesifikatoren for kjøretidsmodulen, og `param_sig` angir parametersignaturen til modulens standardeksporterte funksjon.
- Modulen eksporterer som standard `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` er et dokumentfragment som kan settes direkte inn i siden, `node_li` er statiske skjelettnoder, `patch(...args)` oppdaterer tekst, attributter, betingelser og lister på stedet, og `unmount()` rydder opp undernodene.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` leser og kompilerer malsfilen. Når `basedir` er tom, brukes katalogen der malen ligger.
- Etter kompilering gjenbrukes noder i lister etter nøkkel; det finnes ingen virtuell DOM, og kjøretiden importerer bare hjelpefunksjoner.

### pugAstParse og pugFileParse

Importer `pugAstParse` og `pugFileParse` fra `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parser kildekodestrengen og utvider `include`-er via `pug-load`, og returnerer en flatet Pug AST. Ved parsefeil kastes `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` leser og parser malsfilen. Når `basedir` er tom, bruker `pug-load` katalogen der malen ligger.

### Hjelpefunksjoner for attributter og betingelser

Importer fra `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escaping av HTML-tekst og attributtverdier.
- `attrHtml(name, val)`: Genererer et enkelt HTML-attributtfragment. `null`, `undefined` og `false` returnerer en tom streng, `true` skriver bare ut attributtnavnet, og andre verdier escapes og skrives innenfor doble anførselstegn.
- `attrParts(attr_li = [], strip_key = false)`: Deler en attributtliste med `{ name, val }` opp i statiske fragmenter og dynamiske uttrykk, og returnerer `[parts, dynamic_class_li]` med attributtrekkefølgen bevart. `strip_key` hopper over `key`-attributtet.

Importer `condChain(node)` fra `@webc.site/pugc/analyze.js`: Utvider nestede Pug-betingelsesnoder til `[[test, block], ...]`. Den siste `else`-grenen bruker en tom streng som testuttrykk.

### Kjøretid og konstanter

- `@webc.site/pugc/rt.js` tilbyr `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` og `$rmBlock`, som brukes av kompilerte produkter.
- `$tpl(html)` returnerer en funksjon som kloner fragmentet; når den kalles, returnerer den `[frag, node_li]`. `$f(node)` og `$n(node)` leser henholdsvis første undernode og neste søskennode. `$t(node, val)` oppdaterer tekst, `$a(el, key, val)` oppdaterer attributter, `$cls(...parts)` slår sammen klassenavn, `$c(el, val)` setter `className`, og `$h(el, html)` setter klarert HTML.
- `$if(anchor, branch_li)` returnerer `[update, unmount]`, og `update(index, arg_li)` bytter ut og gjenbruker vilkårsforgreningen på opprinnelig plass. Hvert element i `branch_li` er en funksjon som returnerer en renderinginstans. `$each(anchor, itemMake, keyFn)` returnerer `[update, unmount]`, og `update(list, outer_li)` gjenbruker listeelementer etter nøkkel. Når `keyFn(item, index)` er utelatt, brukes indeksen. `$rmBlock(node_li, un_li)` utfører ryddingsfunksjonene sekvensielt og fjerner nodelisten.
- `@webc.site/pugc/const.js` eksporterer `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` og `VOID_TAG_SET`.
- Kodespennene for kompileringsinstruksene `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) og `OP_EACH` (6) brukes til å overføre mellomrepresentasjon mellom `analyze.js` og `dom.js`.
