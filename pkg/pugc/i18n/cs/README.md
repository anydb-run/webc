# Izomorfní kompilace Pug a inkrementální aktualizace DOM

Kompiluje šablony Pug na funkci pro renderování HTML na serveru a modul pro jemnozrnnou aktualizaci DOM v prohlížeči. Výstup pro prohlížeč neobsahuje parser Pug a závisí pouze na lehkém runtime.

## Použití

Ukázka pochází z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Stejná šablona Pug generuje současně HTML pro server i modul pro inkrementální aktualizaci v prohlížeči
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['komponenta', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Rozhraní

### ssrCompile

Importujte `ssrCompile` a `ssrCompileFile` z `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompiluje zdrojový kód Pug a vrací renderovací funkci `(...args) => html`. `filename` slouží k řešení relativních `include`, `basedir` určuje základní adresář pro cesty a `param_li` zadává názvy parametrů renderovací funkce.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` přímo načte a zkompiluje soubor šablony; pokud je `basedir` prázdný, použije se adresář obsahující šablonu.
- Výchozí parametry jsou `['p', 's', 'c', 'h']`. V šabloně lze pomocí `- const [...] = p` získat data stránky. Dynamický text a atributy se automaticky eskalují; `!=` vypisuje původní HTML. Podporovány jsou tagy, atributy, podmínky, `each` a `include`.
- Vygenerovaná funkce závisí pouze na pomocných funkcích runtime a nenačítá modul Pug. Chyba při analýze šablony vyvolá `ERR_PUGC_PARSE`, zatímco nepodporovaný typ uzlu vyvolá `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importujte `domCompile` a `domCompileFile` z výchozího vstupu `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompiluje kód na samostatný řetězec modulu ESM. `filename` a `basedir` slouží k řešení `include`, `rt_spec` určuje specifikaci runtime modulu a `param_sig` zadává podpis parametrů výchozí exportované funkce modulu.
- Modul výchozí exportuje `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` je dokumentní fragment, který lze přímo vložit do stránky, `node_li` představuje statické kostrové uzly, `patch(...args)` aktualizuje na místě text, atributy, podmínky a seznamy a `unmount()` čistí podřízené uzly.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` načte a zkompiluje soubor šablony; pokud je `basedir` prázdný, použije se adresář obsahující šablonu.
- Seznamy po zkompilování znovu používají uzly podle klíčů; virtuální DOM není použit a runtime importuje pouze pomocné funkce.

### pugAstParse a pugFileParse

Importujte `pugAstParse` a `pugFileParse` z `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analyzuje zdrojový řetězec a pomocí `pug-load` rozbalí `include`. Vrací zploštělé AST Pug a při selhání analýzy vyvolá `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` načte a analyzuje soubor šablony; pokud je `basedir` prázdný, použije `pug-load` adresář obsahující šablonu.

### Pomocné funkce pro atributy a podmínky

Importujte z `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Eskalace textu HTML a hodnot atributů.
- `attrHtml(name, val)`: Vytvoří jednotlivý fragment HTML atributu. `null`, `undefined` a `false` vrací prázdný řetězec, `true` vypíše pouze název atributu a ostatní hodnoty se po eskalaci zapiší do uvozovek.
- `attrParts(attr_li = [], strip_key = false)`: Rozdělí seznam atributů `{ name, val }` na statické fragmenty a dynamické výrazy a vrátí `[parts, dynamic_class_li]`, přičemž zachová pořadí atributů. `strip_key` přeskočí atribut `key`.

Importujte `condChain(node)` z `@webc.site/pugc/analyze.js`: Rozbalí vnořené podmínkové uzly Pug do podoby `[[test, block], ...]`; poslední větev `else` používá prázdný řetězec jako testovací výraz.

### Runtime a konstanty

- `@webc.site/pugc/rt.js` poskytuje pro kompilované výstupy `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` a `$rmBlock`.
- `$tpl(html)` vrací funkci pro klonování fragmentu; po jejím vyvolání vrátí `[frag, node_li]`. `$f(node)` a `$n(node)` načtou první podřízený uzel, respektive následujícího sourozence. `$t(node, val)` aktualizuje text, `$a(el, key, val)` aktualizuje atribut, `$cls(...parts)` slučuje názvy tříd, `$c(el, val)` nastavuje `className` a `$h(el, html)` nastavuje důvěryhodné HTML.
- `$if(anchor, branch_li)` vrací `[update, unmount]`, `update(index, arg_li)` přepíná na původním místě a znovu využívá podmíněné větve, přičemž každý prvek `branch_li` je funkce vracející instanci vykreslení. `$each(anchor, itemMake, keyFn)` vrací `[update, unmount]`, `update(list, outer_li)` znovu využívá položky seznamu podle klíče a pokud se `keyFn(item, index)` vynechá, použije se index. `$rmBlock(node_li, un_li)` postupně spouští funkce čištění a odstraňuje seznam uzlů.
- `@webc.site/pugc/const.js` exportuje `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` a `VOID_TAG_SET`.
- Kód kompilačních instrukcí `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) a `OP_EACH` (6) slouží k předávání mezipředstavy mezi `analyze.js` a `dom.js`.
