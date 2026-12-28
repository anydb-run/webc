# Kompîlasyona îsomorfîk a Pug û nûvekirina zêdeyî ya DOM

Şablona Pugê tê veguherandin fonksiyonên renderkirina HTMLê ya aliyê serverê û modûlên nûvekirina hûrgilî ya DOM ya aliyê gerokê. Berhema gerokê analîzkera Pugê nahewîne, tenê bi runtime-a sivik ve girêdayî ye.

## Bikaranîn

Mînak ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) tê:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Heman şablona Pugê bi hevbirî HTML-a aliyê serverê û modûla nûvekirina zêdeyî ya gerokê çêdike
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['pêkhate', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Enterefes

### ssrCompile

Ji `@webc.site/pugc/ssr.js` `ssrCompile` û `ssrCompileFile` împort bikin.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` koda çavkaniyê ya Pugê kompîl dike û fonksiyona renderkirinê ya `(...args) => html` vedigere. `filename` ji bo analîzkirina `include`-yên nisbî tê bikaranîn, `basedir` peldanka bingehîn a rêyên têkelkirinê ye, û `param_li` navên parametreyên fonksiyona renderkirinê diyar dike.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` pelê şablonê rasterast dixwîne û kompîl dike; heke `basedir` vala be, peldanka ku şablon tê de ye tê bikaranîn.
- Parametreya bingehîn `['p', 's', 'c', 'h']` e; di şablonê de bi `- const [...] = p` daneyên rûpelê tên derxistin. Nivîs û taybetmendiyên dînamîk bi xweber tên escapistkirin, `!=` HTML-a orîjînal derdixe. Etîket, taybetmendî, şert, `each` û `include` tên piştgirîkirin.
- Fonksiyona çêbûyî tenê bi fonksiyonên alîkar ên runtimeê ve girêdayî ye û modûla Pugê bar nake. Heke analîzkirina şablonê têk biçe, `ERR_PUGC_PARSE` tê avêtin; heke cureyek girêka ne-piştgirîkirî were dîtin, `ERR_PUGC_UNSUPPORTED` tê avêtin.

### domCompile

Ji xalê destpêkê yê bingehîn `@webc.site/pugc` `domCompile` û `domCompileFile` împort bikin.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` veguherîne rêzeke modûla ESM-a serbixwe. `filename` û `basedir` ji bo analîzkirina `include` tên bikaranîn, `rt_spec` danasîna modûla runtimeê diyar dike, û `param_sig` îmzeya parametreyan a fonksiyona eksportkirina bingehîn a modûlê diyar dike.
- Modûl bi awayekî bingehîn `(p, s, c, h) => [frag, node_li, patch, unmount]` derdixe. `frag` parçeyeke belgeyê ye ku dikare rasterast têxistin rûpelê, `node_li` girêka skeleta statîk e, `patch(...args)` di cih de naverok, taybetmendî, şert û lîsteyan nû dike, `unmount()` jî girêkên zarok paqij dike.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` pelê şablonê dixwîne û pêşkêş dike; dema `basedir` vala be, peldanka ku şablon tê de ye tê bikaranîn.
- Piştî kompîlasyona lîsteyê, girêk bi serekeyî (key) ji nû ve tê bikaranîn; DOM-a virtual nîne, di dema xebatê de tenê fonksiyonên alîkar tên importkirin.

### pugAstParse û pugFileParse

Ji `@webc.site/pugc/parse.js` `pugAstParse` û `pugFileParse` tê importkirin.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` zincira çavkaniyê analîz dike û bi `pug-load` `include` berfireh dike, AST-ya Pug-a rastkirî vedigere; dema analîz têk biçe `[ERR_PUGC_PARSE, filename, message]` derdixe.
- `pugFileParse(file_path, basedir = '')` pelê şablona dixwîne û analîz dike; dema `basedir` vala be, `pug-load` peldanka ku şablon tê de ye bi kar tîne.

### Alîkarên taybetmendî û şertan

Ji `@webc.site/pugc/attr.js` tê importkirin:

- `htmlEsc(val)`: Teksît û nirxên taybetmendiyên HTML-ê ji nû ve kod dike (escape dike).
- `attrHtml(name, val)`: Parçeyek taybetmendiya HTML-ê diafirîne. `null`, `undefined` û `false` zincira vala vedigerînin, `true` tenê navê taybetmendiyê derdixe, nirxên din piştî escapekirinê di nav du qursan de têne nivîsandin.
- `attrParts(attr_li = [], strip_key = false)`: Lîsteya taybetmendiyên `{ name, val }` dabeşî parçeyên statîk û îfadeyên dînamîk dike, `[parts, dynamic_class_li]` vedigere, rêza taybetmendiyan diparêze. `strip_key` taybetmendiya `key` derbas dike.

Ji `@webc.site/pugc/analyze.js` `condChain(node)` tê importkirin: girêkên şertê Pug ên navxweyî berfireh dike dibe `[[test, block], ...]`, şaxa dawî ya `else` zincira vala wek îfadeya testê bi kar tîne.

### Dema xebatê û sabît

- `@webc.site/pugc/rt.js` `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` û `$rmBlock` peyda dike ku hilbera kompîleyê bi kar tîne.
- `$tpl(html)` fonksiyoneka klona perçeyan vedigere, piştî bangkirinê `[frag, node_li]` vedigere. `$f(node)` û `$n(node)` girêka zarokê yekem û girêka bira ya din dixwînin. `$t(node, val)` tefsîrê nû dike, `$a(el, key, val)` taybetmendiyê nû dike, `$cls(...parts)` navên polan bi hev re dike, `$c(el, val)` `className` datîne, `$h(el, html)` HTML-ê bawerbar datîne.
- `$if(anchor, branch_li)` vedigerîne `[update, unmount]`, `update(index, arg_li)` li cihê xwe şertên şertî diguherîne û dîsa bikar tîne, her hêmanekî `branch_li` fonksiyonek e ku nimûneya renderê vedigerîne. `$each(anchor, itemMake, keyFn)` vedigerîne `[update, unmount]`, `update(list, outer_li)` li gorî mifteyê hêmanên lîsteyê dîsa bikar tîne; heke `keyFn(item, index)` neyê diyarkirin, indeks tê bikaranîn. `$rmBlock(node_li, un_li)` fonksiyonên paqijkirinê bi rêzê pêk tîne û lîsteya nodan radike.
- `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` û `VOID_TAG_SET` derdixe.
- Kodên fermanên kompîlasyonê `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） û `OP_EACH`（6） ji bo veguhastina temsîla navîn di navbera `analyze.js` û `dom.js` de tên bikaranîn.
