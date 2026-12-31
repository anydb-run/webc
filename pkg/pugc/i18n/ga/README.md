# Comhthráchadh comhionann Pug agus nuashonrú méadaitheach DOM

Comhthraiceann sé teimpléid Pug ina bhfeidhmeanna render HTML ar an taobh fhreastalaí agus ina mheadúin nuashonraithe DOM tanaí ar an taobh bhrabhsálaí. Ní áirítear parséadar Pug i dtáirge an bhrabhsálaí; ní bhraitheann sé ach ar réamhphlean éadrom.

## Úsáid

Léirithe ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js)：

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Gineann an teimpléad Pug céanna HTML don fhreastalaí agus modúl nuashonraithe méadaitheach don bhrabhsálaí ag an am céanna
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['comhpháirt', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Comhéadan

### ssrCompile

Impórtáil `ssrCompile` agus `ssrCompileFile` ó `@webc.site/pugc/ssr.js`.

- Comhthraiceann `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` foinsechód Pug agus filleann sé ar fheidhm render `(...args) => html`. Úsáidtear `filename` chun `include` coibhneasta a pharsáil; is é `basedir` an babhta bunaidh do pháirteanna ábhair; sainíonn `param_li` ainmneacha pharaiméadair na feidhme render.
- Lehainn `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` an comhad teimpléid go díreach agus é a chomhthráchadh; má tá `basedir` folamh, úsáidtear an babhta ina bhfuil an teimpléad.
- Is iad `['p', 's', 'c', 'h']` na paraiméadair réamhshocraithe; is féidir sonraí an leathanaigh a fháil sa teimpléad le `- const [...] = p`. Déantar téacs agus airíonna dinimiciúla a sheachantáirgeadh go huathoibríoch; eascraíonn `!=` an HTML bunaidh. Tacaítear le clibeanna, airíonna, coinníollacha, `each` agus `include`.
- Ní bhraitheann an fheidhm a ghintear ach ar fheidhmeanna cúnta an réamhphlean; ní luchtófar modúl Pug. Má theipeann ar pharsáil an teimpléid, scaoiltear `ERR_PUGC_PARSE`; má thagtar ar chineál nód nach dtacaítear leis faoi láthair, scaoiltear `ERR_PUGC_UNSUPPORTED`.

### domCompile

Impórtáil `domCompile` agus `domCompileFile` ón iontráil réamhshocraithe `@webc.site/pugc`.

- Comhthraiceann `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` ina shreang mhodúil ESM neamhspleách. Úsáidtear `filename` agus `basedir` chun `include` a pharsáil; sainíonn `rt_spec` sonraíocht an mhodúil réamhphlean; sainíonn `param_sig` sínithe pharaiméadair an fheidhme as a n-easpórtáiltear an modúl go réamhshocraithe.
- As a n-easpórtáiltear `(p, s, c, h) => [frag, node_li, patch, unmount]` go réamhshocraithe ón modúl. Is codán doiciméid é `frag` is féidir a chur go díreach isteach sa leathanach; is nód seasta é `node_li`; nuashonraíonn `patch(...args)` téacs, airíonna, coinníollacha agus liostaí in situ; glanann `unmount()` na nód fo.
- Lehainn `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` an comhad teimpléid agus é a chomhthráchadh; má tá `basedir` folamh, úsáidtear an babhta ina bhfuil an teimpléad.
- Tar éis comhthráchta liostaí, athúsáidtear nód de réir eochire; níl DOM fhíorúil ann, agus ní impórtáiltear ach fheidhmeanna cúnta ag an am rite.

### pugAstParse agus pugFileParse

Impórtáil `pugAstParse` agus `pugFileParse` ó `@webc.site/pugc/parse.js`.

- Pharsálann `pugAstParse(src, filename = 'tpl.pug', basedir = '')` sreang foinsechóid agus leathnaíonn sé `include` trí `pug-load`; filleann sé ar AST Pug atá leathnaithe agus cothromaithe. Má theipeann ar an bparsáil, scaoiltear `[ERR_PUGC_PARSE, filename, message]`.
- Lehainn `pugFileParse(file_path, basedir = '')` an comhad teimpléid agus é a pharsáil; má tá `basedir` folamh, úsáideann `pug-load` an babhta ina bhfuil an teimpléad.

### Cúnamh d'airíonna agus do choinníollacha

Impórtáil ó `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Seachantáirgeadh téacs HTML agus luachanna airíonna HTML.
- `attrHtml(name, val)`: Gineann sé codán aonair airí HTML. Má tá `null`, `undefined` nó `false` ann, filleann sé ar shreang fholamh; má tá `true` ann, ní dhéantar ach ainm an airí a thaispeáint; seachantáirgeadh luachanna eile agus cuirtear i ndubhphéireanna é.
- `attrParts(attr_li = [], strip_key = false)`: Roinneann sé liosta airíonna `{ name, val }` ina gcodáin statacha agus ina n-eispresíní dinimiciúla, agus filleann sé ar `[parts, dynamic_class_li]`, ag coinneáil ord na n-airíonna. Má tá `strip_key` fíor, fágfar an t-airí `key` ar lár.

Impórtáil `condChain(node)` ó `@webc.site/pugc/analyze.js`: Leathnaíonn sé nód coinníollacha nestaithe Pug ina `[[test, block], ...]`; úsáideann an scian `else` deireanach sreang fholamh mar eispresín tástála.

### Réamhphlean agus tairisigh

- Soláthraíonn `@webc.site/pugc/rt.js` na fheidhmeanna `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` agus `$rmBlock` a úsáidtear i dtáirgí comhthráchta.
- `$tpl(html)` filleann ar fheidhm atáirgthe codáin; nuair a thugtar glaoch uirthi, filleann sí ar `[frag, node_li]`. Léann `$f(node)` agus `$n(node)` an chéad nód fo agus an chéad nód comhcheangailte eile faoi seach. Nuashonraíonn `$t(node, val)` an téacs, nuashonraíonn `$a(el, key, val)` airíonna, comhcheanglaíonn `$cls(...parts)` ainmneacha catagóirí, socraíonn `$c(el, val)` `className`, agus socraíonn `$h(el, html)` HTML iontaofa.
- Filleann `$if(anchor, branch_li)` `[update, unmount]`; athraíonn `update(index, arg_li)` agus athúsáideann sé na dáiltí coinníollacha ag an suíomh reatha, agus is feidhm í gach eintreis in `branch_li` a thugann sampla rendertha ar ais. Filleann `$each(anchor, itemMake, keyFn)` `[update, unmount]`; athúsáideann `update(list, outer_li)` eintreais an liosta de réir eochair, agus nuair a fhaightear `keyFn(item, index)` ar lár, úsáidtear an t-innéacs. Ríonann `$rmBlock(node_li, un_li)` na feidhmeanna glantacháin in ord agus baineann sé liosta na nódanna.
- Easpórtálann `@webc.site/pugc/const.js` `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` agus `VOID_TAG_SET`.
- Úsáidtear na códú treoracha compordaithe `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) agus `OP_EACH` (6) chun ionadaíocht idirmheánach a sheoladh idir `analyze.js` agus `dom.js`.
