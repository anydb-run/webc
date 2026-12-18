# Cùmhaich co-structar Pug agus ùrachadh meudach DOM

Cùmhaich foimrean Pug gu foincsean render HTML air an searbharis agus moduloan ùrachaidh DOM mion-sònraichte air taobh a' bhrabhsair. Chan eil toradh a' bhrabhsair a' toirt a-steach parser Pug, dìreach a' brùthadh air runtime shoimeil.

## Cleachdadh

Seallaidhean bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// An aon fhoirm Pug a' cruthachadh HTML air an searbharis agus modulo ùrachaidh meudach brabhsair aig an aon àm
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['co-phàirt', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Eadar-aghaidh

### ssrCompile

Cuir a-steach `ssrCompile` agus `ssrCompileFile` bho `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` Cùmhaich tùs Pugu, a' tilleadh foincsean render `(...args) => html`. Cleachdar `filename` airson seòrsachadh `include` co-cheanglach, `basedir` mar dhàil bhunaiteach airson slighean a-steach, `param_li` a' seòrsachadh ainmean foincsean render.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` Cùmhaich a' lèirmheas an fhaidhle-fhoirm gu dìreach; nuair a tha `basedir` fallain, cleachdar an dàil far a bheil an foirm.
- Is e `['p', 's', 'c', 'h']` an t-fhoillseachadh, faodar `- const [...] = p` a chleachdadh anns a' fhoirm gus dàta an duilleig a tharraing. Tha teacsa dinimigeach agus buairean air an seòrsachadh gu fèin-ghluasadach, bidh `!=` a' toirt a-mach HTML tùr. Tha taic ri tagaichean, buairean, cumhaichean, `each` agus `include`.
- Chan eil an foincsean a chaidh a chruthachadh a' brùthadh ach air foincsean cuideachaidh aig an runtime, chan eil modulo Pug air a lorg. Ma dh'fhaillicheas mìnicheamh foirm, bidh `ERR_PUGC_PARSE` air a bualadh; ma chithear seòrsa nod nach eil taiceil fhathast, bidh `ERR_PUGC_UNSUPPORTED` air a bualadh.

### domCompile

Cuir a-steach `domCompile` agus `domCompileFile` bho phrìomh-bhonn `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` Cùmhaich gu crìoch ESM modulo neo-ghnàthach. Cleachdar `filename` agus `basedir` airson seòrsachadh `include`, `rt_spec` a' seòrsachadh ainm-modulo aig an runtime, `param_sig` a' seòrsachadh seòrsa foincsean aon-ghnàthach aon-modulo.
- Aon-ghnàthach aon-modulo: `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` mar phàirt-dhual a gabh a chur a-steach gu tur sa duilleag, `node_li` mar nodan fraes staitigeach, bidh `patch(...args)` a' ùrachadh teacsa, buairean, cumhaichean agus liostaichean anns a' phlann, bidh `unmount()` a' glanadh nan nodan cloinne.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` Leugh faile teamplaid is co-dhèan. Nuair a tha `basedir` bàn, thathar a' gabhail an phasgain far a bheil an teamplaid.
- Nuair a thathar a' cur liosta ri chèile, thathar a' cleachdadh nodan a-rithist le iuchair; chan eil DOM fhìor-ghhath ann, aig àm-rèidh thathar a' tairg a-steach gnìomhan cuideachaidh a-mhàin.

### pugAstParse is pugFileParse

Thairg `pugAstParse` is `pugFileParse` a-steach bho `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` Mìnich sreang fhoinse is leudach `include` tro `pug-load`, a' tilleadh AST Pug còmhnard; ma thig mearachd mìneachaidh a-mach, tilg `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` Leugh is mìnich faile teamplaid; nuair a tha `basedir` bàn, cleachdas `pug-load` pasgan an teamplaide.

### Cuideachaidhean feart is cumha

Thairg a-steach bho `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Sgaoileadh teacsa is luachan feart HTML.
- `attrHtml(name, val)`: Dèan pìos feart HTML aon. `null`, `undefined` is `false` a' tilleadh sreang bhàn, `true` a' cur a-mach ainm an fheart a-mhàin, luachan eile air an sgaoileadh is air an cur ann an cànanan dùbailte.
- `attrParts(attr_li = [], strip_key = false)`: Sgar liosta feart `{ name, val }` gu pìosan stèidhichte is abairtean dinimigeach, a' tilleadh `[parts, dynamic_class_li]`, a' cumail òrdugh nan feart. Bidh `strip_key` a' leum feart `key`.

Thairg `condChain(node)` a-steach bho `@webc.site/pugc/analyze.js`: Leudaich nodan cumha Pug nesteadh gu `[[test, block], ...]`; bidh an eadar-ghlùbh `else` mu dheireadh a' cleachdadh sreang bhàn mar abairt deuchainn.

### Àm-rèidh is cunbhalach

- Bidh `@webc.site/pugc/rt.js` a' toirt seachad `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` is `$rmBlock` airson toraidhean co-dhèanta.
- Thilleas `$tpl(html)` gnìomh claonaidh fragmaid, is nuair a chuirear e gu obair thilleas e `[frag, node_li]`. Leughas `$f(node)` is `$n(node)` a' chiad chloich is a' chomhlaire a dh'fheàbras. Nuair a chuireas tu `$t(node, val)` gu obair, ath-aighnicheas e an teacsa; `$a(el, key, val)` ath-aighnicheas feart; `$cls(...parts)` aonaicheas ainmean clas; `$c(el, val)` socraich `className`; `$h(el, html)` socraich HTML earbsach.
- `$if(anchor, branch_li)` a' tilleadh `[update, unmount]`, bidh `update(index, arg_li)` a' tionndadh aig an dearbh àite agus a' ath-chleachdadh a' ghrimh sho-raghaidh, agus is e gach earrann de `branch_li` gnìomh a thilleas eisimpleir rèndachaidh. `$each(anchor, itemMake, keyFn)` a' tilleadh `[update, unmount]`, bidh `update(list, outer_li)` a' ath-chleachdadh earrannan a' liosta a rèir a' chlàir-luirg, agus ma thèid `keyFn(item, index)` fhàgail às, cleachdar an t-ìre. Bidh `$rmBlock(node_li, un_li)` a' ruith ghnìomhan glanaidh ann an òrdugh agus a' toirt air falbh liosta nan nódan.
- `@webc.site/pugc/const.js` a' às-mhalairt `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` agus `VOID_TAG_SET`.
- Tha na h-òrdughan co-dhèanta `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）agus `OP_EACH`（6）air an cleachdadh gus riochdachadh eadar-mheadhanach a phasgadh eadar `analyze.js` agus `dom.js`.
