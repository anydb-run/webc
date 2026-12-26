# Pug-isomorfe kompilering en inkrementele DOM-opdatering

Kompileer Pug-sjablone na bediener-HTML-afwerkingsfunksies en kliëntekant fynkorrelige DOM-opdateringmodules. Die kliënteproduct bevat nie die Pug-ontleder nie en is slegs afhanklik van 'n ligte tydraamwerk.

## Gebruik

Die demonstrasie is afkomstig van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Dieselfde Pug-sjabloon genereer terselfdertyd bediener-HTML en 'n inkrementele kliëntemodule vir opdatering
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

## Koppelvlak

### ssrCompile

Voer `ssrCompile` en `ssrCompileFile` in vanaf `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompileer Pug-bronkode en gee 'n afwerkingsfunksie `(...args) => html` terug. `filename` word gebruik om relatiewe `include`-aanwysings op te los, `basedir` is die basisgids vir insluitingspaaie, en `param_li` spesifiseer die parametername van die afwerkingsfunksie.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` lees en kompileer die sjabloonlêer direk; wanneer `basedir` leeg is, word die gids waarin die sjabloon geleë is, gebruik.
- Die verstekparameters is `['p', 's', 'c', 'h']`. In die sjabloon kan `- const [...] = p` gebruik word om die bladsydata te verkry. Dinamiese teks en eienskappe word outomaties geëskap; `!=` lewer die oorspronklike HTML. Etikette, eienskappe, voorwaardes, `each` en `include` word ondersteun.
- Die gegenereerde funksie is slegs afhanklik van tydraamhulpfunksies en laai nie die Pug-module nie. As sjabloonontleding misluk, word `ERR_PUGC_PARSE` gegooi; wanneer 'n tans onondersteunde nodustipe aangetref word, word `ERR_PUGC_UNSUPPORTED` gegooi.

### domCompile

Voer `domCompile` en `domCompileFile` in vanaf die verstekingangspunt `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`: Kompilier na 'n onafhanklike ESM-modulestring. `filename` en `basedir` word gebruik om `include` op te los; `rt_spec` spesifiseer die tydraammodule-spesifiseerder, en `param_sig` spesifiseer die parameter-handtekening van die module se verstekuitvoerfunksie.
- Die module se verstekuitvoer is `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` is 'n dokumentfragment wat direk in die bladsy ingevoeg kan word; `node_li` is 'n statiese skeletknooppunt; `patch(...args)` werk tekst, eienskappe, voorwaardes en lyste ter plekke by; `unmount()` skoonmaak die subknope.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')`: Lees en kompilieer die sjabloonlêer; wanneer `basedir` leeg is, word die gids waarin die sjabloon geleë is, gebruik.
- Na vertaling van lyste word knope volgens sleutel hergebruik; daar is geen virtuele DOM nie, en die tydraam importeer slegs hulpfunksies.

### pugAstParse en pugFileParse

Voer `pugAstParse` en `pugFileParse` in vanaf `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` ontleed die bronkodestring en brei `include`-verwysings met `pug-load` uit, gee die platgemaakte Pug AST terug, en gooi `[ERR_PUGC_PARSE, filename, message]` op as ontleeding misluk.
- `pugFileParse(file_path, basedir = '')` lees en ontleed die sjabloonlêer; as `basedir` leeg is, gebruik `pug-load` die gids waarin die sjabloon geleë is.

### Eienskaps- en voorwaardehulpmiddels

Voer in vanaf `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: HTML-tekst- en eienskapwaarde-ontsnapping.
- `attrHtml(name, val)`: genereer 'n enkele HTML-eienskapsfragment. `null`, `undefined` en `false` gee 'n leë string terug, `true` gee slegs die eienskapsnaam uit, en ander waardes word ontsnap en tussen dubbelaanhalings geplaas.
- `attrParts(attr_li = [], strip_key = false)`: verdeel die `{ name, val }`-eienskapslys in statiese fragmente en dinamiese uitdrukkings, gee `[parts, dynamic_class_li]` terug en behou die eienskapsvolgorde. `strip_key` slaan die `key`-eienskap oor.

Voer `condChain(node)` in vanaf `@webc.site/pugc/analyze.js`: brei ingebedde Pug-voorwaardelike knope uit na `[[test, block], ...]`; die laaste `else`-tak gebruik 'n leë string as toetsuitdrukking.

### Tydloop en konstantes

- `@webc.site/pugc/rt.js` verskaf `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` en `$rmBlock` wat deur die gekompyleerde uitwerk gebruik word.
- `$tpl(html)` gee 'n fragmentkloonfunksie terug; na aanroeping gee dit `[frag, node_li]` terug. `$f(node)` en `$n(node)` lees die eerste kindknoop en die volgende broerknoop. `$t(node, val)` werk tekst by, `$a(el, key, val)` werk eienskappe by, `$cls(...parts)` voeg klassename saam, `$c(el, val)` stel `className` in, en `$h(el, html)` stel vertroude HTML in.
- `$if(anchor, branch_li)` gee `[update, unmount]` terug; `update(index, arg_li)` skakel op die oorspronklike posisie en hergebruik die voorwaardelike vertakking, en elke item in `branch_li` is 'n funksie wat 'n weergawe-instantie teruggee. `$each(anchor, itemMake, keyFn)` gee `[update, unmount]` terug; `update(list, outer_li)` hergebruik lysteitems volgens die sleutel, en wanneer `keyFn(item, index)` weggelaat word, word die indeks gebruik. `$rmBlock(node_li, un_li)` voer die skoonmaakfunksies een vir een uit en verwyder die noduslys.
- `@webc.site/pugc/const.js` eksporteer `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` en `VOID_TAG_SET`.
- Die kompilasie-instruksiekodes `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）en `OP_EACH`（6）word gebruik om tussenvoorstellings tussen `analyze.js` en `dom.js` oor te dra.
