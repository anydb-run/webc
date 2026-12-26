# Pug izomorf kompilációja és inkrementális DOM-frissítés

A Pug-sablonokat szerveroldali HTML-kiszolgáló függvénnyé és böngészőoldali, részletes szintű DOM-frissítő modulokká állítja át. A böngészőben futó kimenet nem tartalmaz Pug-parsert, csupán egy könnyű futásidejű környezetet igényel.

## Használat

A bemutató a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js) fájlból származik:

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Ugyanabból a Pug-sablonsorból egyszerre készül szerveroldali HTML és böngészőoldali inkrementális frissítő modul
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponens', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfészek

### ssrCompile

Importálja az `ssrCompile` és `ssrCompileFile` függvényeket innen: `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` lefordítja a Pug-forráskódot, és egy `(...args) => html` kiszolgáló függvényt ad vissza. A `filename` a relatív `include`-k feldolgozásához szolgál, a `basedir` a magában
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` Közvetlenül beolvassa és lefordítja a sablonfájlt; ha a `basedir` üres, a sablon könyvtárát használja.
- Az alapértelmezett paraméter: `['p', 's', 'c', 'h']`. A sablonban a `- const [...] = p` utasítással lekérdezhetők az oldal adatai. A dinamikus szöveg és a tulajdonságok automatikusan escape-elve kerülnek; a `!=` az eredeti HTML-t adja vissza. Támogatja a címkéket, tulajdonságokat, feltételeket, az `each`-et és az `include`-t.
- A generált függvény csak a futásidejű segédfüggvényektől függ, és nem tölt be Pug modult. A sablon elemzésének sikertelensége `ERR_PUGC_PARSE` hiba kiváltásával jár, a jelenleg nem támogatott csomóptípusok pedig `ERR_PUGC_UNSUPPORTED` hibával.

### domCompile

A `@webc.site/pugc` alapértelmezett belépési pontból importálja a `domCompile` és a `domCompileFile` függvényt.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` önálló ESM-modul karakterláncba fordít. A `filename` és a `basedir` az `include` feloldásához szolgál, az `rt_spec` a futásidejű modul jelzőjét, a `param_sig` pedig a modul alapértelmezett exportált függvényének paraméter-aláírását adja meg.
- A modul alapértelmezett exportja: `(p, s, c, h) => [frag, node_li, patch, unmount]`. A `frag` közvetlenül az oldalba illeszthető dokumentumrészlet, a `node_li` a statikus vázcsomópontok, a `patch(...args)` helyben frissíti a szöveget, a tulajdonságokat, a feltételeket és a listákat, az `unmount()` pedig eltávolítja az alcsomópontokat.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` Beolvassa és lefordítja a sablonfájlt; ha a `basedir` üres, a sablon könyvtárát használja.
- A listák fordítása után a csomópontok kulcs alapján újrahasznosíthatók; nincs virtuális DOM, a futásidejű környezet csak segédfüggvényeket importál.

### pugAstParse és pugFileParse

A `@webc.site/pugc/parse.js` fájlból importálja a `pugAstParse` és a `pugFileParse` függvényt.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` Beolvassa a forráskarakterláncot, és a `pug-load` segítségével kibontja az `include` utasításokat. Visszaadja a laposított Pug-AST-t; elemzési hiba esetén `[ERR_PUGC_PARSE, filename, message]` hibát dob.
- `pugFileParse(file_path, basedir = '')` Beolvassa és elemezi a sablonfájlt; ha a `basedir` üres, a `pug-load` a sablon könyvtárát használja.

### Segédfüggvények tulajdonságokhoz és feltételekhez

A `@webc.site/pugc/attr.js` fájlból importálja:

- `htmlEsc(val)`: HTML-szöveg és tulajdonságérték escape-elve.
- `attrHtml(name, val)`：Egyetlen HTML-attribútum-töredéket generál. A `null`, az `undefined` és a `false` esetén üres karakterláncot ad vissza, a `true` csak az attribútum nevét írja ki, a többi értéket pedig escape-elt formában, dupla idézőjel közé helyezi.
- `attrParts(attr_li = [], strip_key = false)`：A `{ name, val }` attribútumlistát statikus töredékekre és dinamikus kifejezésekre bontja, `[parts, dynamic_class_li]` formában adja vissza, megtartva az attribútumok sorrendjét. A `strip_key` kihagyja a `key` attribútumot.

A `@webc.site/pugc/analyze.js`-ból importálja a `condChain(node)` függvényt: a beágyazott Pug-feltétel-csomópontokat `[[test, block], ...]` formává fejt ki, az utolsó `else` ág esetében üres karakterláncot használ tesztkifejezésként.

### Futásidő és konstansok

- A `@webc.site/pugc/rt.js` biztosítja a fordított kódban használt `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` és `$rmBlock` függvényeket.
- Az `$tpl(html)` egy fragmentum-klonoló függvényt ad vissza, meghívásakor `[frag, node_li]` eredményt produkál. Az `$f(node)` és az `$n(node)` az első gyermek-, illetve a következő testvércsomópontot olvassa ki. A `$t(node, val)` frissíti a szöveget, az `$a(el, key, val)` frissíti az attribútumot, a `$cls(...parts)` egyesíti az osztályneveket, a `$c(el, val)` beállítja a `className`-t, az `$h(el, html)` pedig megbízható HTML-t állít be.
- Az `$if(anchor, branch_li)` `[update, unmount]` értéket ad vissza; az `update(index, arg_li)` az eredeti pozícióban kapcsol, és újrahasználja a feltételes ágakat, a `branch_li` minden eleme pedig egy olyan függvény, amely renderelt példányt ad vissza. Az `$each(anchor, itemMake, keyFn)` szintén `[update, unmount]` értéket ad vissza; az `update(list, outer_li)` kulcs alapján újrahasználja a listaelemeket, a `keyFn(item, index)` elhagyásakor az indexet használja kulcsként. A `$rmBlock(node_li, un_li)` egymás után végrehajtja a tisztítási függvényeket, majd eltávolítja a csomópont-listát.
- A `@webc.site/pugc/const.js` exportálja az `ERR_PUGC_UNSUPPORTED` (50), az `ERR_PUGC_PARSE` (51), a `DEFAULT_RT_SPEC` és a `VOID_TAG_SET` értékeket.
- Az `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) és `OP_EACH` (6) fordítási utasításkódokat az `analyze.js` és a `dom.js` közötti köztes reprezentáció továbbítására használják.
