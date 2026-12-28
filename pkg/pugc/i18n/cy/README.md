# Cyfansoddi unigol Pug a diweddaru DOM cynyddol

Cyfansoddir temlau Pug yn ffwythiant rhedeg HTML ar y gweinydd ac yn fodiwl diweddaru DOM manwl ar y porwr. Nid yw'r cynnyrch porwr yn cynnwys dehonglydd Pug, ond yn dibynnu ar amser rhedeg ysgafn yn unig.

## Defnydd

Mae'r esiampl yn dod o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Mae'r un deml Pug yn cynhyrchu HTML ar y gweinydd a modiwl diweddaru cynyddol ar y porwr ar yr un pryd
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['组件', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Rhyngwyneb

### ssrCompile

Mewnforiwch `ssrCompile` a `ssrCompileFile` o `@webc.site/pugc/ssr.js`.

- Mae `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` yn cyfansoddi cod ffynhonnell Pug ac yn dychwelyd ffwythiant rhedeg `(...args) => html`. Defnyddir `filename` i ddehonglio `include` cymharol, `basedir` yw'r cyfeiriadur sylfaenol ar gyfer llwybrau cynnwys, a `param_li` yn pennu enwau paramedrau'r ffwythiant rhedeg.
- Mae `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` yn darllen a chyfansoddi ffeil deml yn uniongyrchol; pan fo `basedir` yn wag, defnyddir y cyfeiriadur lle mae'r deml.
- Y paramedr rhagosodedig yw `['p', 's', 'c', 'h']`; gellir defnyddio `- const [...] = p` yn y deml i dynnu data'r dudalen. Mae testun a phriodoleddau dynamig yn cael eu hescapi'n awtomatig, ac mae `!=` yn allbynnu HTML gwreiddiol. Mae'n cefnogi tagiau, priodoleddau, amodau, `each` a `include`.
- Mae'r ffwythiant a gynhyrchir yn dibynnu ar ffwythiannau cymorth yr amser rhedeg yn unig, heb lwytho modiwl Pug. Pan fethu ag dadansoddi'r deml, caiff `ERR_PUGC_PARSE` ei daflu; pan ddarganfod math o nod sydd ddim yn cael ei gefnogi ar hyn o bryd, caiff `ERR_PUGC_UNSUPPORTED` ei daflu.

### domCompile

Mewnforiwch `domCompile` a `domCompileFile` o'r mynediad rhagosodedig `@webc.site/pugc`.

- Mae `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` yn cyfansoddi i ddynodwr modiwl ESM annibynnol. Defnyddir `filename` a `basedir` i ddehonglio `include`, pennir `rt_spec` fersiwn y modiwl amser rhedeg, a phennir `param_sig` arwyddocâd paramedrau'r ffwythiant allforio rhagosodedig y modiwl.
- Mae'r modiwl yn allforio'n rhagosodedig `(p, s, c, h) => [frag, node_li, patch, unmount]`. Mae `frag` yn ddarn dogfen y gellir ei fewnosod yn uniongyrchol i'r dudalen, `node_li` yn nodau craig sefydlog, `patch(...args)` yn diweddaru testun, priodoleddau, amodau a rhestrau yn eu lle, ac `unmount()` yn glirio nodau is.
- Mae `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` yn darllen a chyfansoddi ffeil deml; pan fo `basedir` yn wag, defnyddir y cyfeiriadur lle mae'r deml.
- Ar ôl cyfansoddi rhestrau, defnyddir nodau yn ail yn ôl allweddi; nid oes DOM rhithwir, ac dim ond ffwythiannau cymorth sy'n cael eu mewnforio ar yr amser rhedeg.

### pugAstParse a pugFileParse

Mewnforiwch `pugAstParse` a `pugFileParse` o `@webc.site/pugc/parse.js`.

- Mae `pugAstParse(src, filename = 'tpl.pug', basedir = '')` yn dadansoddi dynodwr cod ffynhonnell ac yn ehangu `include` drwy `pug-load`, gan ddychwelyd AST Pug wedi'i fflatio; pan fethu â dadansoddi, caiff `[ERR_PUGC_PARSE, filename, message]` ei daflu.
- Mae `pugFileParse(file_path, basedir = '')` yn darllen a dadansoddi ffeil deml; pan fo `basedir` yn wag, defnyddir `pug-load` y cyfeiriadur lle mae'r deml.

### Cymorth priodoleddau ac amodau

Mewnforiwch o `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Escapi testun a gwerthoedd priodoleddau HTML.
- `attrHtml(name, val)`: Cynhyrchu darn priodoledd HTML sengl. Pan fo `null`, `undefined` neu `false`, dychwelir llinell wag; pan fo `true`, dim ond enw'r priodoledd sy'n cael ei allbynnu; mae gwerthoedd eraill yn cael eu hescapi ac yn cael eu hysgrifennu mewn dwy ddwbl.
- `attrParts(attr_li = [], strip_key = false)`: Rhannu rhestr o briodoleddau `{ name, val }` yn ddarnau sefydlog ac mynegiadau dynamig, gan ddychwelyd `[parts, dynamic_class_li]` a chadw trefn y priodoleddau. Os yw `strip_key` yn true, yna caiff priodoledd `key` ei hepgor.

Mewnforiwch `condChain(node)` o `@webc.site/pugc/analyze.js`: Mae'n ehangu nodau amodau nythol Pug yn `[[test, block], ...]`; defnyddir llinell wag fel mynegiad profi ar gyfer y clais `else` olaf.

### Amser rhedeg a chysonion

- Mae `@webc.site/pugc/rt.js` yn darparu `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` a `$rmBlock` a ddefnyddir gan y cynnyrch cyfansoddi.
- Mae `$tpl(html)` yn dychwelyd ffwythiant clonio darn; ar ôl ei alw, dychwelir `[frag, node_li]`. Mae `$f(node)` a `$n(node)` yn darllen y nod is cyntaf a'r nod brawd nesaf. Mae `$t(node, val)` yn diweddaru testun, `$a(el, key, val)` yn diweddaru priodoleddau, `$cls(...parts)` yn uno enwau dosbarthiadau, `$c(el, val)` yn gosod `className`, a `$h(el, html)` yn gosod HTML dibynadwy.
- Mae `$if(anchor, branch_li)` yn dychwelyd `[update, unmount]`, mae `update(index, arg_li)` yn newid yn y safle gwreiddiol ac yn ail-ddefnyddio'r cangen amodol, ac mae pob eitem yn `branch_li` yn ffwythiant sy'n dychwelyd enghraifft arddangos. Mae `$each(anchor, itemMake, keyFn)` yn dychwelyd `[update, unmount]`, mae `update(list, outer_li)` yn ail-ddefnyddio eitemau'r rhestr yn ôl yr allwedd, ac os caiff `keyFn(item, index)` ei heithrio, defnyddir y mynegai. Mae `$rmBlock(node_li, un_li)` yn gweithredu'r ffwythiannau glanhau yn olynol ac yn tynnu'r rhestr nodau.
- Mae `@webc.site/pugc/const.js` yn allforio `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` a `VOID_TAG_SET`.
- Mae codau'r cyfarwyddyd cyfieithu `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）a `OP_EACH`（6）yn cael eu defnyddio i drosglwyddo'r cynrychioliad canolradd rhwng `analyze.js` a `dom.js`.
