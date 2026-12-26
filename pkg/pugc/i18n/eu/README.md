# Pug-en konpilazio isomorfikoa eta DOMaren eguneratze inkrementala

Pug txantiloiak zerbitzariko HTML errendatze-funtzioetan eta arakatzaileko DOMaren eguneratze-modulu xeheetan konpilatzen ditu. Arakatzaileko emaitzak ez du Pug analizatzailerik barne hartzen; denbora-eragiketa arin batean baino ez da oinarritzen.

## Erabilera

Adibidea [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) fitxategitik dator:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Pug txantiloi bera erabiliz, zerbitzariko HTMLa eta arakatzaileko eguneratze inkrementaleko modulua sortzen dira aldi berean
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['osagaia', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfazeak

### ssrCompile

Inportatu `ssrCompile` eta `ssrCompileFile` `@webc.site/pugc/ssr.js` fitxategitik.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` funtzioak Pug iturri-kodea konpilatzen du, eta `(...args) => html` errendatze-funtzio bat itzultzen du. `filename` parametroa `include` erlatiboak analizatzeko erabiltzen da; `basedir` bide-erreferentzien oinarriko direktorioa da, eta `param_li` parametroak errendatze-funtzioko parametro-izenak zehazten ditu.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` funtzioak txantiloi-fitxategia zuzenean irakurri eta konpilatzen du; `basedir` hutsik badago, txantiloiaren direktorioa erabiltzen da.
- Lehenetsitako parametroa `['p', 's', 'c', 'h']` da; txantiloian `- const [...] = p` erabiliz lor daiteke orrialdeko datua. Testu eta atributu dinamikoak automatikoki etiketatzen dira; `!=` bidez, berriz, jatorrizko HTMLa inprimatzen da. Etiketak, atributuak, baldintzak, `each` eta `include` onartzen dira.
- Sortutako funtzioak denbora-eragiketako laguntza-funtzioak baino ez ditu behar, eta ez du Pug modulurik kargatzen. Txantiloia analizatzeak huts eginez gero, `ERR_PUGC_PARSE` salbuespena jaurtitzen da; oraingoz onartzen ez diren nodo motak aurkituz gero, berriz, `ERR_PUGC_UNSUPPORTED` jaurtitzen da.

### domCompile

Inportatu `domCompile` eta `domCompileFile` `@webc.site/pugc` sarrera lehenetsitik.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` funtzioak ESM modulu independente baten kate bat konpilatzen du. `filename` eta `basedir` parametroak `include` analizatzeko erabiltzen dira; `rt_spec` parametroak denbora-eragiketako moduluaren espezifikatzailea zehazten du, eta `param_sig` parametroak moduluko esportazio lehenetsiko funtzioaren parametro-sinadura zehazten du.
- Moduluak lehenetsiz `(p, s, c, h) => [frag, node_li, patch, unmount]` esportatzen du. `frag` orrialdean zuzenean txerta daitekeen dokumentu-fragmentua da; `node_li` estatu-kostrako nodoen zerrenda da; `patch(...args)` funtzioak testua, atributuak, baldintzak eta zerrendak bere lekuan eguneratzen ditu; `unmount()` funtzioak azpinodoak garbitzen ditu.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` funtzioak txantiloi-fitxategia irakurri eta konpilatzen du; `basedir` hutsik badago, txantiloiaren direktorioa erabiltzen da.
- Zerrendak konpilatu ondoren, nodoak giltzaren arabera berrerabiltzen dira; ez dago DOM birtualik, eta denbora-eragiketan laguntza-funtzioak baino ez dira inportatzen.

### pugAstParse eta pugFileParse

Inportatu `pugAstParse` eta `pugFileParse` `@webc.site/pugc/parse.js` fitxategitik.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` funtzioak iturri-kodearen katea analizatzen du, `pug-load` bidez `include` blokeak hedatzen ditu, eta Pug AST laua itzultzen du. Analisiak huts eginez gero, `[ERR_PUGC_PARSE, filename, message]` salbuespena jaurtitzen du.
- `pugFileParse(file_path, basedir = '')` funtzioak txantiloi-fitxategia irakurri eta analizatzen du; `basedir` hutsik badago, `pug-load`-ek txantiloiaren direktorioa erabiltzen du.

### Atributuen eta baldintzen laguntza

Inportatu `@webc.site/pugc/attr.js` fitxategitik:

- `htmlEsc(val)`: HTML testua eta atributu-balioak etiketatzen ditu.
- `attrHtml(name, val)`: HTML atributu fragmentu bat sortzen du. `null`, `undefined` eta `false` balioek kate hutsa itzultzen dute; `true` balioak atributu-izena bakarrik inprimatzen du; gainerako balioak etiketatu eta komatxo artean jartzen dira.
- `attrParts(attr_li = [], strip_key = false)`: `{ name, val }` atributuen zerrenda fragmentu estatikoetara eta adierazpen dinamikora banatzen du, eta `[parts, dynamic_class_li]` itzultzen du, atributuen ordena mantenduz. `strip_key` parametroak `key` atributua baztertzen du.

Inportatu `condChain(node)` `@webc.site/pugc/analyze.js` fitxategitik: Pug-en baldintza-nodo nestatuak `[[test, block], ...]` gisa zabaltzen ditu; azken `else` adarrak kate hutsa erabiltzen du proba-adierazpen gisa.

### Denbora-eragiketa eta konstanteak

- `@webc.site/pugc/rt.js` fitxategiak konpilazio-emaitzek erabiltzen dituzten `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` eta `$rmBlock` funtzioak eskaintzen ditu.
- `$tpl(html)` funtzioak fragmentu baten klonatze-funtzio bat itzultzen du; deitu ondoren, `[frag, node_li]` itzultzen du. `$f(node)` eta `$n(node)` funtzioek lehen azpinodoa eta hurrengo anaia-nodoa irakurtzen dituzte. `$t(node, val)` funtzioak testua eguneratzen du; `$a(el, key, val)` funtzioak atributua eguneratzen du; `$cls(...parts)` funtzioak klase-izenak bateratzen ditu; `$c(el, val)` funtzioak `className` ezartzen du; `$h(el, html)` funtzioak HTML fidagarria ezartzen du.
- `$if(anchor, branch_li)`-ek `[update, unmount]` itzultzen du; `update(index, arg_li)`-k jatorrizko posizioan baldintzazko adarrak aldatu eta berrerabiltzen ditu, eta `branch_li`-ko elementu bakoitza errendatutako instantzia itzultzen duen funtzioa da. `$each(anchor, itemMake, keyFn)`-ek `[update, unmount]` itzultzen du; `update(list, outer_li)`-k giltzaren arabera zerrendako elementuak berrerabiltzen ditu, eta `keyFn(item, index)` baztertzen bada, indizea erabiltzen da. `$rmBlock(node_li, un_li)`-k garbitze-funtzioak ordenan exekutatzen ditu eta nodo-zerrenda kentzen du.
- `@webc.site/pugc/const.js`-ek `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` eta `VOID_TAG_SET` esportatzen ditu.
- Konpilazio-instrukzio-kodeak, `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) eta `OP_EACH` (6), `analyze.js` eta `dom.js` artean adierazpen bitartekoa transmititzeko erabiltzen dira.
