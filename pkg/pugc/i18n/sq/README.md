# Kompilimi izomorfik i Pug-ut dhe përditësimi inkremental i DOM-it

Komponentet Pug kompjilohen në funksion renderimi HTML për anën e serverit dhe në modul për përditësimet e imëta të DOM-it në shfletues. Produkti për shfletues nuk përmban analizuesin Pug, por mbështetet vetëm në një runtime të lehtë.

## Përdorimi

Shembilli vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// I njëjti komponent Pug gjeneron njëkohësisht HTML për anën e serverit dhe modul për përditësimet inkrementale në shfletues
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

## Interfaçet

### ssrCompile

Importoni `ssrCompile` dhe `ssrCompileFile` nga `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompjilon kodin burimor Pug dhe kthen funksionin e renderimit `(...args) => html`. `filename` përdoret për të zgjidhur `include`-et relative, `basedir` është direktoria bazë për rrugët e përfshirjes, ndërsa `param_li` specifikon emrat e parametrave të funksionit të renderimit.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` lexon dhe kompjilon drejtpërdrejt skedarin e komponentit; kur `basedir` është bosh, përdoret direktoria ku ndodhet komponenti.
- Vlera parazgjedhëse është `['p', 's', 'c', 'h']`; në komponent mund të përdorni `- const [...] = p` për të nxjerrë të dhënat e faqes. Teksti dhe atributet dinamike i escapo-ohen automatikisht, ndërsa `!=` prodhon HTML-in e papërpunuar. Mbështeten etiketat, atributet, kushtet, `each` dhe `include`.
- Funksioni i gjeneruar mbështetet vetëm në funksionet ndihmëse të runtime-it dhe nuk ngarkon modulën Pug. Dështimi i analizimit të komponentit hedh `ERR_PUGC_PARSE`, ndërsa llojet e nyjeve që nuk mbështeten ende hedhin `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importoni `domCompile` dhe `domCompileFile` nga pika hyrëse parazgjedhëse `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompjilon në një varg që përfaqëson një modul ESM të pavarur. `filename` dhe `basedir` përdoren për të zgjidhur `include`-et, `rt_spec` specifikon specifikimin e modulës së runtime-it, ndërsa `param_sig` specifikon firmën e parametrave të funksionit të eksportuar parazgjedhur nga modula.
- Modula eksporton parazgjedhur `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` është një fragment dokumenti që mund të futet drejtpërdrejt në faqe, `node_li` përmban nyjet statike të skeletit, `patch(...args)` përditëson në vend tekstet, atributet, kushtet dhe listat, ndërsa `unmount()` pastron nyjet fëmijë.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` lexon dhe kompjilon skedarin e komponentit; kur `basedir` është bosh, përdoret direktoria ku ndodhet komponenti.
- Pas kompjilimit, listat ripërdorin nyjet sipas çelësit; nuk përdoret DOM virtual dhe runtime-i importon vetëm funksione ndihmëse.

### pugAstParse dhe pugFileParse

Importoni `pugAstParse` dhe `pugFileParse` nga `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analizon vargun e kodit burimor dhe zgjeron `include`-et përmes `pug-load`, duke kthyer AST-në e sheshtë të Pug-ut. Në rast dështimi, hedh `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` lexon dhe analizon skedarin e komponentit; kur `basedir` është bosh, `pug-load` përdor direktorinë ku ndodhet komponenti.

### Ndihmëse për atributet dhe kushtet

Importoni nga `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escap-ojnë tekstin HTML dhe vlerat e atribueteve.
- `attrHtml(name, val)`: Prodhon një fragment të vetëm të atributit HTML. `null`, `undefined` dhe `false` kthejnë varg të zbrazët; `true` shfaq vetëm emrin e atributit, ndërsa vlerat e tjera shkruhen brenda thonjëzave të dyfishta pas escap-imit.
- `attrParts(attr_li = [], strip_key = false)`: Ndarë listën e atribueteve `{ name, val }` në fragmente statike dhe shprehje dinamike, duke kthyer `[parts, dynamic_class_li]` dhe duke ruajtur rendin e atribueteve. `strip_key` anashkalon atributin `key`.

Importoni `condChain(node)` nga `@webc.site/pugc/analyze.js`: Zgjeron nyjet e ngulitura të kushteve Pug në `[[test, block], ...]`; dega e fundit `else` përdor një varg të zbrazët si shprehje testimi.

### Runtime-i dhe konstantet

- `@webc.site/pugc/rt.js` ofron `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` dhe `$rmBlock` që përdoren nga produktet e kompjiluara.
- `$tpl(html)` kthen një funksion për klonimin e fragmentit; pas thirrjes, ai kthen `[frag, node_li]`. `$f(node)` dhe `$n(node)` lexojnë përkatësisht nyjen e parë fëmijë dhe nyjen vëlla pasuese. `$t(node, val)` përditëson tekstin, `$a(el, key, val)` përditëson atributin, `$cls(...parts)` bashkon emrat e klasave, `$c(el, val)` cakton `className`, ndërsa `$h(el, html)` cakton HTML të besueshëm.
- `$if(anchor, branch_li)` kthen `[update, unmount]`, `update(index, arg_li)` ndërron dhe ripërdor degën kushtore në vendin origjinal; çdo element i `branch_li` është një funksion që kthen një instancë renderimi. `$each(anchor, itemMake, keyFn)` kthen `[update, unmount]`, `update(list, outer_li)` ripërdor elementet e listës sipas çelësit; kur `keyFn(item, index)` mungon, përdoret indeksi. `$rmBlock(node_li, un_li)` ekzekuton në radhë funksionet e pastrimit dhe heq listën e nyjeve.
- `@webc.site/pugc/const.js` eksporton `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` dhe `VOID_TAG_SET`.
- Kodet e udhëzimeve të kompilimit `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) dhe `OP_EACH` (6) përdoren për të kaluar përfaqësimin e ndërmjetëm mes `analyze.js` dhe `dom.js`.
