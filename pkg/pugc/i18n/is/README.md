# Samhverf Pug-þýðing og aukningardreifing DOM

Þýddu Pug-sniðmát í HTML-vörpunarfall fyrir bakhlið og DOM-uppfærslueiningu með fíngerðri stýringu fyrir vafora. Útkoman fyrir vafora inniheldur engan Pug-skilgreinara og er aðeins háð léttum keyrslutíma.

## Notkun

Dæmið kemur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Sama Pug-sniðmát myndar bæði HTML fyrir bakhlið og uppfærslueiningu fyrir vafora
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['þáttur', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Viðmót

### ssrCompile

Flýttu inn `ssrCompile` og `ssrCompileFile` úr `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` þýðir Pug-frumkóða og skilar vörpunarfalli af gerðinni `(...args) => html`. `filename` er notað til að skilgreina hlutfallslegar `include`-tilvísanir, `basedir` er grundvallarmappa fyrir innifalin skrár og `param_li` ákvarðar nöfn argenta vörpunarfallsins.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` les og vinnur upp málmynstr og ger það í einu skrefi; þegar `basedir` er auð, er skráasömálnið notað.
- Gagnverðir fastar eru `['p', 's', 'c', 'h']`; síðuvögn má ná í innan málmynstrs með `- const [...] = p`. Vídd teksti og eiginleikar eru sjálfkrafa forritaðir; `!=` gefur út hráan HTML. Gæti við einkennslur, eiginleika, skilyrði, `each` og `include`.
- Uppgervdu fallin velta aðeins til rántímasstoðfalla og hlaða ekki Pug-eininguna. Þegar málmynstruparsing mistekst er `ERR_PUGC_PARSE` kastað; ósteyddur hnútatís er kastað `ERR_PUGC_UNSUPPORTED`.

### domCompile

Flyttu inn `domCompile` og `domCompileFile` frá sjálfgefnu mótinu `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` vinna upp í sjálfstæða ESM-einingarskrun. `filename` og `basedir` eru notuð til að leysa `include`; `rt_spec` skilgreinir rántíma-einingarskyrtulu; `param_sig` skilgreinir atkvæðavillu sjálfgefnar útgerðarfals einingarinnar.
- Sjálfgefn útgerð fal einingarinnar er `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` er skjalaþætur sem er hægt að setja beint inn í síðu; `node_li` er fastur einangrunarhnútur; `patch(...args)` uppfærir texta, eiginleika, skilyrði og listur á staðnum; `unmount()` hreinsar barnahnuti.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` les málmynstrskrá og vinna upp hana; þegar `basedir` er auð, er skráasömálnið notað.
- Listar endurnýta hnuta eftir lykli eftir vinnslu; enginn sýnilegur DOM er til staðar — aðeins stoðföll eru flytt inn við rántíma.

### pugAstParse og pugFileParse

Flyttu inn `pugAstParse` og `pugFileParse` frá `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ferlestr upptökuskrun og liggur út `include` með `pug-load`; skilar flöttuðri Pug AST. Kastar `[ERR_PUGC_PARSE, filename, message]` ef parsing mistekst.
- `pugFileParse(file_path, basedir = '')` les og ferlestr málmynstrskrá; þegar `basedir` er auð, notar `pug-load` skráasömálnið.

### Eiginleika- og skilyrðisstoð

Flyttu inn frá `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Forritar HTML-tekst og eiginleikagildi.
- `attrHtml(name, val)`: Myndar eitt HTML-eiginleikaspennu. `null`, `undefined` og `false` skila tómi skrun; `true` gefur aðeins út eiginleikasmanið; önnur gildi eru forrituð og ritað innan tvennra gerkappa.
- `attrParts(attr_li = [], strip_key = false)`: Skilur `{ name, val }`-eiginleikalista í fasta spennur og víðaútreiðingar, skilar `[parts, dynamic_class_li]` og varðveitir röð eiginleika. `strip_key` sleppur yfir `key`-eiginleika.

Flyttu inn `condChain(node)` frá `@webc.site/pugc/analyze.js`: Liggur út staðbundna Pug-skilyrðis hnuta í `[[test, block], ...]`; síðasta `else`-grein notar tóma skrun sem prófútreiðingu.

### Rántími og fastar

- `@webc.site/pugc/rt.js` veitir `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` og `$rmBlock` sem vinnsluvögn nota.
- `$tpl(html)` skilar þætarhliðunarfalli; við gögn skilar `[frag, node_li]`. `$f(node)` og `$n(node)` lesa fyrsta barnahnut og næsta systrahnut. `$t(node, val)` uppfærir texta; `$a(el, key, val)` uppfærir eiginleika; `$cls(...parts)` sameinar flokkasmani; `$c(el, val)` setur `className`; `$h(el, html)` setur traustan HTML.
- `$if(anchor, branch_li)` skilar `[update, unmount]`, `update(index, arg_li)` skiptir um skilyrta grein á staðnum og endurnýtir hana, hvert atriði í `branch_li` er fall sem skilar vörpunarheiði. `$each(anchor, itemMake, keyFn)` skilar `[update, unmount]`, `update(list, outer_li)` endurnýtir listaatriði með lykli, þegar `keyFn(item, index)` er sleppt er notuð vísi. `$rmBlock(node_li, un_li)` keyrir hreinsiföll í röð og fjarlægir hnútalistann.
- `@webc.site/pugc/const.js` útflýtur `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` og `VOID_TAG_SET`.
- Þýðunarleiðbeiningakóðarnir `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） og `OP_EACH`（6） eru notaðir til að miðla milliforsendu milli `analyze.js` og `dom.js`.
