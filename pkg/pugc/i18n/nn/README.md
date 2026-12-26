# Isomorf kompilering av Pug og inkrementelle DOM-oppdateringar

Kompilerer Pug-mallar til ein HTML-avrenderingsfunksjon for serveren og ein modul for detaljerte DOM-oppdateringar i nettlesaren. Produktet som blir sendt til nettlesaren inneheld ikkje Pug-parseren, men er berre avhengig av ein lett køyretid.

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Same Pug-mall genererer både HTML for serveren og ein inkrementell oppdateringsmodul i nettlesaren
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

Importer `ssrCompile` og `ssrCompileFile` frå `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilerer Pug-kjeldekode og returnerer ein avrenderingsfunksjon med forma `(...args) => html`. `filename` blir brukt til å tolke relative `include`-referansar, `basedir` er rotkatalogen for relative stiar, og `param_li` spesifiserar parameternamna til avrenderingsfunksjonen.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` les og kompilerer malldirekte. Når `basedir` er tom, blir katalogen malen liggjer i brukt.
- Standardparametrane er `['p', 's', 'c', 'h']`. I mallen kan du bruke `- const [...] = p` til å hente ut sidesdata. Dynamisk tekst og eigenskapar blir automatisk skalerte, medan `!=` skriv ut rå HTML. Støytte for taggar, eigenskapar, vilkår, `each` og `include`.
- Den genererte funksjonen er berre avhengig av hjelpefunksjonar i køyretida og lastar ikkje Pug-modulen. Dersom parsinga av mallen mislykkast, blir `ERR_PUGC_PARSE` kasta. Dersom ein ikkje-støtta nodetype blir funnen, blir `ERR_PUGC_UNSUPPORTED` kasta.

### domCompile

Importer `domCompile` og `domCompileFile` frå standardinngangen `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilerer mallen til ei streng med ein frittståande ESM-modul. `filename` og `basedir` blir brukte til å tolke `include`, `rt_spec` spesifiserer modulskildringa for køyretida, og `param_sig` spesifiserer parametertekna til den standardeksporterte funksjonen i modulen.
- Modulen eksporterer som standard `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` er eit dokumentfragment som kan setjast direkte inn i sida, `node_li` er statiske skellett-nodar, `patch(...args)` oppdaterer tekst, eigenskapar, vilkår og listar på staden, og `unmount()` ryddar undernodene.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` les og kompilerer malldirekte. Når `basedir` er tom, blir katalogen malen liggjer i brukt.
- Etter kompilering blir nodene i lister gjenbrukte etter nøkkel; det finst ikkje noko virtuelt DOM, og køyretida importerer berre hjelpefunksjonar.

### pugAstParse og pugFileParse

Importer `pugAstParse` og `pugFileParse` frå `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parser kjeldekodestrengen og utvidar `include`-referansar med `pug-load`. Han returnerer ei flata Pug AST og kastar `[ERR_PUGC_PARSE, filename, message]` dersom parsinga mislykkast.
- `pugFileParse(file_path, basedir = '')` les og parser malldirekte. Når `basedir` er tom, bruker `pug-load` katalogen malen liggjer i.

### Hjelpemiddel for eigenskapar og vilkår

Importer frå `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: skalerer HTML-tekst og eigenskapsverdiar.
- `attrHtml(name, val)`: genererer eitt enkelt HTML-eigenskapsfragment. `null`, `undefined` og `false` returnerer ei tom streng, `true` skriv berre ut eigenskapsnamnet, medan alle andre verdiar blir skalerte og skrivne inn i doble anførselsteikn.
- `attrParts(attr_li = [], strip_key = false)`: deler ei liste med eigenskapar på forma `{ name, val }` opp i statiske fragment og dynamiske uttrykk, og returnerer `[parts, dynamic_class_li]`. Rekkjefølgja til eigenskapane blir halden. `strip_key` gjer at `key`-eigenskapen blir hoppa over.

Importer `condChain(node)` frå `@webc.site/pugc/analyze.js`: utvidar fletta Pug-vilkårsnodar til `[[test, block], ...]`, der den siste `else`-greina bruker ei tom streng som testuttrykk.

### Køyretid og konstantar

- `@webc.site/pugc/rt.js` tilhandlar `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` og `$rmBlock` som blir brukte av det kompilerte resultatet.
- `$tpl(html)` returnerer ein funksjon som klonar eit fragment; når ho blir kalla, returnerer ho `[frag, node_li]`. `$f(node)` og `$n(node)` les høvesvis den første undernoden og den neste syskonnoden. `$t(node, val)` oppdaterer tekst, `$a(el, key, val)` oppdaterer eigenskapar, `$cls(...parts)` slår saman klassenamn, `$c(el, val)` set `className`, og `$h(el, html)` set tillitssikra HTML.
- `$if(anchor, branch_li)` returnerer `[update, unmount]`, `update(index, arg_li)` byter og gjenbrukar vilkårsgreiner på originalplass, kvar post i `branch_li` er ein funksjon som returnerer ei renderingsinstans. `$each(anchor, itemMake, keyFn)` returnerer `[update, unmount]`, `update(list, outer_li)` gjenbrukar listeinnslag etter nøkkel, når `keyFn(item, index)` utelatst brukast indeks. `$rmBlock(node_li, un_li)` køyrer ryddingsfunksjonar i rekkjefølgje og fjernar nodelisten.
- `@webc.site/pugc/const.js` eksporterer `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` og `VOID_TAG_SET`.
- Kompileringsskodane `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) og `OP_EACH` (6) blir brukte til å overføre mellombels representasjon mellom `analyze.js` og `dom.js`.
