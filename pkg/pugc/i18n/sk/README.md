# Izomorfná kompilácia Pug a inkrementálna aktualizácia DOM

Pug šablóny sa kompilujú na funkciu na vykresľovanie HTML na strane servera a modul na jemnozrnnú aktualizáciu DOM v prehliadači. Výstup pre prehliadač neobsahuje analyzátor Pug a závisí len od ľahkého runtime.

## Použitie

Demonštrácia pochádza zo súboru [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Rovnaká Pug šablóna zároveň generuje HTML na strane servera aj inkrementálny modul aktualizácie v prehliadači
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

## Rozhrania

### ssrCompile

Z `@webc.site/pugc/ssr.js` importujte `ssrCompile` a `ssrCompileFile`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` skompiluje zdrojový kód Pug a vráti vykresľovaciu funkciu `(...args) => html`. `filename` sa používa na riešenie relatívnych `include`, `basedir` je základný adresár pre cesty include a `param_li` špecifikuje mená parametrov vykresľovacej funkcie.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` priamo načíta a skompiluje súbor so šablónou. Ak je `basedir` prázdny, použije sa adresár, v ktorom sa šablóna
- Predvolené parametre sú `['p', 's', 'c', 'h']`, údaje stránky môžete v šablóne získať pomocou `- const [...] = p`. Dynamický text a atribúty sa automaticky escapujú, `!=` vypíše surové HTML. Podporované sú značky, atribúty, podmienky, `each` a `include`.
- Generovaná funkcia závisí iba od pomocných funkcií behového prostredia a nenačítava modul Pug. Pri zlyhaní analýzy šablóny sa vyhodí `ERR_PUGC_PARSE`, pri nepodporovanom type uzla sa vyhodí `ERR_PUGC_UNSUPPORTED`.

### domCompile

Z predvoleného vstupného bodu `@webc.site/pugc` importujte `domCompile` a `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` skompiluje na samostatný reťazec modulu ESM. `filename` a `basedir` slúžia na rozlíšenie `include`, `rt_spec` určuje špecifikátor modulu behového prostredia a `param_sig` určuje podpis parametrov funkcie predvolene exportovanej z modulu.
- Modul predvolene exportuje `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` je fragment dokumentu, ktorý možno priamo vložiť do stránky, `node_li` sú statické kostrové uzly, `patch(...args)` aktualizuje text, atribúty, podmienky a zoznamy na mieste a `unmount()` vyčistí podradené uzly.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` prečíta a skompiluje súbor šablóny; ak je `basedir` prázdny, použije sa priečinok, v ktorom sa šablóna nachádza.
- Zoznamy po skompilovaní znovu používajú uzly podľa kľúča; nie je žiadny virtuálny DOM, behové prostredie importuje iba pomocné funkcie.

### pugAstParse a pugFileParse

Z `@webc.site/pugc/parse.js` importujte `pugAstParse` a `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analyzuje reťazec zdrojového kódu a cez `pug-load` rozbalí `include`, vráti sploštený Pug AST; pri zlyhaní analýzy vyhodí `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` prečíta a analyzuje súbor šablóny; ak je `basedir` prázdny, `pug-load` použije priečinok, v ktorom sa šablóna nachádza.

### Pomocné funkcie pre atribúty a podmienky

Z `@webc.site/pugc/attr.js` importujte:

- `htmlEsc(val)`: escapovanie textu HTML a hodnôt atribútov.
- `attrHtml(name, val)`: vygeneruje jeden fragment atribútu HTML. `null`, `undefined` a `false` vrátia prázdny reťazec, `true` vypíše iba názov atribútu a ostatné hodnoty sa po escapovaní zapíšu do dvojitých úvodzoviek.
- `attrParts(attr_li = [], strip_key = false)`: rozdelí zoznam atribútov `{ name, val }` na statické fragmenty a dynamické výrazy a vráti `[parts, dynamic_class_li]`; poradie atribútov zostáva zachované. `strip_key` preskočí atribút `key`.

Z `@webc.site/pugc/analyze.js` importujte `condChain(node)`: rozbalí vnorené podmienkové uzly Pug na `[[test, block], ...]`, pričom posledná vetva `else` používa ako testovací výraz prázdny reťazec.

### Behové prostredie a konštanty

- `@webc.site/pugc/rt.js` poskytuje `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` a `$rmBlock`, ktoré používa skompilovaný výstup.
- `$tpl(html)` vráti funkciu na klonovanie fragmentu, ktorá po zavolaní vráti `[frag, node_li]`. `$f(node)` a `$n(node)` prečítajú prvý podradený uzol a nasledujúci súrodenec. `$t(node, val)` aktualizuje text, `$a(el, key, val)` aktualizuje atribút, `$cls(...parts)` zlúči názvy tried, `$c(el, val)` nastaví `className` a `$h(el, html)` nastaví dôveryhodný HTML.
- `$if(anchor, branch_li)` vracia `[update, unmount]`; `update(index, arg_li)` prepína a opätovne využíva podmienené vetvy na pôvodnej pozícii; každá položka v `branch_li` je funkcia, ktorá vracia vykreslenú inštanciu. `$each(anchor, itemMake, keyFn)` vracia `[update, unmount]`; `update(list, outer_li)` opätovne využíva položky zoznamu podľa kľúča; ak sa `keyFn(item, index)` vynechá, použije sa index. `$rmBlock(node_li, un_li)` postupne vykoná funkcie čistenia a odstráni zoznam uzlov.
- `@webc.site/pugc/const.js` exportuje `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` a `VOID_TAG_SET`.
- Kód kompilačných inštrukcií `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) a `OP_EACH` (6) sa používa na prenos medziľahlého zobrazenia medzi `analyze.js` a `dom.js`.
