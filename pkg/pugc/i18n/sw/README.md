# Ukomishaji wa Isomorphic wa Pug na Usasishaji wa DOM kwa Hatua

Inakomisha templeti za Pug kuwa kazi za kutoa HTML ya upande wa seva na moduli za usasishaji wa DOM ya kiwango cha ndani upande wa kivinjari. Mazao ya kivinjari hayajumuishi changanuzi cha Pug, bali hutegemea tu runtime nyepesi.

## Matumizi

Mfano umechukuliwa kutoka [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Templeti ile hiyo ya Pug inazalisha HTML ya upande wa seva na moduli ya usasishaji wa hatua kwa hatua ya kivinjari kwa wakati mmoja
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Kipengele', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Vifungo

### ssrCompile

Weka `ssrCompile` na `ssrCompileFile` kutoka `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` inakomisha msimbo wa chanzo wa Pug na kurudisha kazi ya kutoa ya `(...args) => html`. `filename` hutumiwa kuchanganua `include` za relativni, `basedir` ni saraka ya msingi ya njia za kujumuisha, `param_li` huamua majina ya vigezo vya kazi ya kutoa.
- Inasoma moja kwa moja faili ya kiolezo na kuikompyla; `basedir` ikiwa tupu, inatumia direktori ambako kiolezo kilipo.
- Vigezo vya chaguo-msingi ni `['p', 's', 'c', 'h']`, inaweza kutumia `- const [...] = p` ndani ya kiolezo kuchukua data ya ukurasa. Maandishi na sifa zinazobadilika hupandikizwa kiotomatiki, `!=` hutoa HTML ya asili. Inaunga mkono lebo, sifa, masharti, `each` na `include`.
- Funksiyo zinazozalishwa zinategemea tu funksiyo za msaada za wakati wa utekelezaji, hazipaki moduli ya Pug. Kushindwa kwa uchanganuzi wa kiolezo hutupa `ERR_PUGC_PARSE`, kunakutana na aina ya nodi isiyodhibitiwa kwa wakati hutupa `ERR_PUGC_UNSUPPORTED`.

### domCompile

Ingiza `domCompile` na `domCompileFile` kutoka kwenye sehemu ya kuingilia chaguo-msingi `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` huikompyla kuwa stringi ya moduli huru ya ESM. `filename` na `basedir` hutumiwa kuchanganua `include`, `rt_spec` huainisha kifupisho cha moduli ya wakati wa utekelezaji, `param_sig` huainisha saini ya vigezo vya funksiyo ya chaguo-msingi cha moduli.
- Chaguo-msingi cha moduli ni `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` ni sehemu ya hati inayoweza kuingizwa moja kwa moja kwenye ukurasa, `node_li` ni nodi za mzunguko wa asili, `patch(...args)` huasasisha maandishi, sifa, masharti na orodha mahali pale, `unmount()` huaondoa nodi za ndani.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` inasoma faili ya kiole
- Baada ya kutungwa kwa orodha, nodi zinatumiwa tena kwa kiufungaji; hakuna DOM bandia, wakati wa uendeshaji kazi msaada pekee ndizo zinazohitajika.

### pugAstParse na pugFileParse

Kagua `pugAstParse` na `pugFileParse` kutoka `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` huchanganua mstari wa chanzo na kupanua `include` kwa kutumia `pug-load`, hurudisha Pug AST iliyorarishwa, na kutoa hitilafu ya `[ERR_PUGC_PARSE, filename, message]` ikiwa uchanganuzi umeshindwa.
- `pugFileParse(file_path, basedir = '')` husoma na kuchanganua faili ya kiolezo; ikiwa `basedir` ni mtupu, `pug-load` hutumia saraka ambapo kiolezo kiko.

### Kazi msaada za sifa na masharti

Kagua kutoka `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Huhifadhi maandishi na thamani za sifa za HTML.
- `attrHtml(name, val)`: Huzalisha sehemu moja ya sifa ya HTML. `null`, `undefined`, na `false` hurejesha mstari mtupu; `true` hutoa jina la sifa pekee; thamani nyingine zote zimehifadhiwa na kuandikwa ndani ya alama mbili za nyeusi.
- `attrParts(attr_li = [], strip_key = false)`: Hugawanya orodha ya sifa `{ name, val }` kuwa sehemu zisizobadilika na usemi unaobadilika, hurudisha `[parts, dynamic_class_li]`, ikidumisha mpangilio wa sifa. `strip_key` hupuuza sifa ya `key`.

Kagua `condChain(node)` kutoka `@webc.site/pugc/analyze.js`: Hupanua nodi za masharti za Pug zilizojikita kuwa `[[test, block], ...]`; tawi la mwisho la `else` hutumia mstari mtupu kama usemi wa upimaji.

### Wakati wa uendeshaji na vigezo

- `@webc.site/pugc/rt.js` hutoa `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each`, na `$rmBlock` zinazotumiwa na matokeo ya utungaji.
- `$tpl(html)` hurejesha kazi ya kunakili sehemu; inapoitwa, hurudisha `[frag, node_li]`. `$f(node)` na `$n(node)` hulia nodi ya kwanza ya mtoto na nodi ya kaka inayofuata. `$t(node, val)` hajasili maandishi, `$a(el, key, val)` hajasili sifa, `$cls(...parts)` huchanganya majina ya darasa, `$c(el, val)` haweka `className`, `$h(el, html)` haweka HTML inayotegemezwa.
- `$if(anchor, branch_li)` inarudisha `[update, unmount]`, `update(index, arg_li)` hubadilisha na kutumia tena tawi la sharti katika nafasi yake, na kila kipengele cha `branch_li` ni funksi inayorudisha mfano wa uchoraji. `$each(anchor, itemMake, keyFn)` inarudisha `[update, unmount]`, `update(list, outer_li)` hutumia tena vipengele vya orodha kwa ufunguo, na ikiwa `keyFn(item, index)` haijatolewa, mfululizo hutumiwa. `$rmBlock(node_li, un_li)` hutekeleza kwa mfululizo mafunksi ya usafishaji na kuondoa orodha ya nodi.
- `@webc.site/pugc/const.js` hutoa `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` na `VOID_TAG_SET`.
- Makodi ya maagizo ya ukusanyaji `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）na `OP_EACH`（6）hutumiwa kuhamisha uwakilishi wa kati kati ya `analyze.js` na `dom.js`.
