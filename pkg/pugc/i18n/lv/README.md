# Pug vienveidīga kompilēšana un inkrementālā DOM atjaunināšana

Pug veidnes tiek kompilētas par servera puses HTML renderēšanas funkciju un pārlūkprogrammas puses sīkgraudainas DOM atjaunināšanas moduli. Pārlūkprogrammas izlaide nesatur Pug parsētāju un ir atkarīga tikai no viegla izpildlaika.

## Lietošana

Piemērs no [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Ar vienu un to pašu Pug veidni vienlaikus tiek ģenerēta servera puses HTML un pārlūkprogrammas inkrementālās atjaunināšanas modulis
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponents', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfeiss

### ssrCompile

No `@webc.site/pugc/ssr.js` importējiet `ssrCompile` un `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilē Pug avotkodu un atgriež renderēšanas funkciju `(...args) => html`. `filename` tiek izmantots relatīvo `include` parsēšanai, `basedir` norāda iekļaušanas ceļa bāzes direktoriju, bet `param_li` nosaka renderēšanas funkcijas parametru nosaukumus.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` tieši nolasīta veidnes failu un kompilē to; ja `basedir` ir tukšs, tiek izmantota veidnes atrašanās direktorija.
- Noklusējuma parametri ir `['p', 's', 'c', 'h']`; veidnē ar `- const [...] = p` var iegūt lapas datus. Dinamiskais teksts un atribūti tiek automātiski ekšapejoti, bet `!=` izvada neekšapejotu HTML. Tiek atbalstītas tags, atribūti, nosacījumi, `each` un `include`.
- Ģenerētā funkcija ir atkarīga tikai no izpildlaika palīgfunkcijām un neielādē Pug moduli. Veidnes parsēšanas kļūdas gadījumā tiek izmests `ERR_PUGC_PARSE`, bet, sastopoties ar pagaidām neatbalstītu mezgla tipu, — `ERR_PUGC_UNSUPPORTED`.

### domCompile

No noklusējuma ieejas punkta `@webc.site/pugc` importējiet `domCompile` un `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilē veidni par neatkarīga ESM moduļa virkni. `filename` un `basedir` tiek izmantoti `include` parsēšanai, `rt_spec` norāda izpildlaika moduļa specifikāciju, bet `param_sig` — moduļa noklusējuma eksportētās funkcijas parametru signatūru.
- Moduļa noklusējuma eksports ir `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` ir dokumenta fragments, ko var tieši ievietot lapā, `node_li` — statiskie skeleta mezgli, `patch(...args)` vietas režīmā atjaunina tekstu, atribūtus, nosacījumus un sarakstus, bet `unmount()` notīra bērnu mezglus.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` nolasīta veidnes failu un kompilē to; ja `basedir` ir tukšs, tiek izmantota veidnes atrašanās direktorija.
- Sarakstu pēc kompilēšanas mezgli tiek pārlietoti, izmantojot atslēgas; virtuālā DOM nav, un izpildlaikā tiek importētas tikai palīgfunkcijas.

### pugAstParse un pugFileParse

No `@webc.site/pugc/parse.js` importējiet `pugAstParse` un `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parsē avotkoda virkni un ar `pug-load` palīdzību paplašina `include`, atgriežot saplacinātu Pug AST. Parsēšanas kļūdas gadījumā tiek izmests `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` nolasīta un parsē veidnes failu; ja `basedir` ir tukšs, `pug-load` izmanto veidnes atrašanās direktoriju.

### Atribūtu un nosacījumu palīgfunkcijas

Importēt no `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: HTML teksta un atribūtu vērtību ekšapešana.
- `attrHtml(name, val)`: ģenerē vienu HTML atribūta fragmentu. `null`, `undefined` un `false` atgriež tukšu virkni, `true` izvada tikai atribūta nosaukumu, pārējās vērtības tiek ekšapestas un ierakstītas dubultajās pēdiņās.
- `attrParts(attr_li = [], strip_key = false)`: sadala `{ name, val }` atribūtu sarakstu statiskos fragmentos un dinamiskās izteiksmēs, atgriežot `[parts, dynamic_class_li]`, saglabājot atribūtu secību. `strip_key` izlaiž `key` atribūtu.

Importēt `condChain(node)` no `@webc.site/pugc/analyze.js`: izvērš ieliktos Pug nosacījumu mezglus `[[test, block], ...]`, pēdējā `else` zara testa izteiksme ir tukša virkne.

### Darbalaiks un konstantes

- `@webc.site/pugc/rt.js` nodrošina kompilācijas produkta lietošanai paredzētos `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` un `$rmBlock`.
- `$tpl(html)` atgriež fragmenta klona funkciju; izsaukums atgriež `[frag, node_li]`. `$f(node)` un `$n(node)` lasa attiecīgi pirmo bērnu mezglu un nākamo brāļa mezglu. `$t(node, val)` atjaunina tekstu, `$a(el, key, val)` atjaunina atribūtu, `$cls(...parts)` apvieno klašu nosaukumus, `$c(el, val)` iestata `className`, `$h(el, html)` iestata uzticamu HTML.
- `$if(anchor, branch_li)` atgriež `[update, unmount]`, `update(index, arg_li)` pārslēdz un atkārtoti izmanto nosacījuma zaru sākotnējā pozīcijā, un katrs `branch_li` elements ir funkcija, kas atgriež renderēšanas instanci. `$each(anchor, itemMake, keyFn)` atgriež `[update, unmount]`, `update(list, outer_li)` atkārtoti izmanto saraksta elementus pēc atslēgas, un, ja `keyFn(item, index)` ir izlaists, tiek izmantots indekss. `$rmBlock(node_li, un_li)` secīgi izpilda tīrīšanas funkcijas un noņem mezglu sarakstu.
- `@webc.site/pugc/const.js` eksportē `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` un `VOID_TAG_SET`.
- Kompilācijas instruktu kodi `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）un `OP_EACH`（6）tiek izmantoti, lai starp `analyze.js` un `dom.js` pārraidītu starpnieka reprezentāciju.
