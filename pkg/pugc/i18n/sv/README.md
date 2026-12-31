# Pug-kompilering för isomorfi och inkrementell DOM-uppdatering

Kompilera Pug-mallar till en HTML-renderingsfunktion för servern och en modul för detaljerad DOM-uppdatering för webbläsaren. Webbläsarprodukten innehåller inte Pug-parsern utan är endast beroende av en lättvikts-runtime.

## Användning

Exemplen kommer från [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Samma Pug-mall genererar både server-HTML och en modul för inkrementell uppdatering i webbläsaren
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

## Gränssnitt

### ssrCompile

Importera `ssrCompile` och `ssrCompileFile` från `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompilerar Pug-källkod och returnerar en renderingsfunktion i formen `(...args) => html`. `filename` används för att tolka relativa `include`, `basedir` anger baskatalogen för inkluderingar och `param_li` specificerar namnen på renderingsfunktionens parametrar.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` läser och kompilerar mallfilen direkt. Om `basedir` är tom används den katalog där mallen finns.
- Standardparametrarna är `['p', 's', 'c', 'h']`. I mallen kan du använda `- const [...] = p` för att hämta sidans data. Dynamisk text och attribut eskapas automatiskt, medan `!=` skriver ut rå HTML. Stöd finns för taggar, attribut, villkor, `each` och `include`.
- Den genererade funktionen är endast beroende av hjälpfunktioner i runtime och laddar inte Pug-modulen. Om mallen inte kan tolkas kastas `ERR_PUGC_PARSE`. Om en ännu inte stödd nodtyp stöts på kastas `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importera `domCompile` och `domCompileFile` från standardingången `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilerar till en sträng som innehåller en fristående ESM-modul. `filename` och `basedir` används för att tolka `include`, `rt_spec` specificerar runtime-modulens beskrivning och `param_sig` specificerar parameter-signaturen för modulens standardexport.
- Modulen exporterar som standard `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` är ett dokumentfragment som kan sättas in direkt i sidan, `node_li` är en statisk stomnod, `patch(...args)` uppdaterar text, attribut, villkor och listor på plats, och `unmount()` rensar bort underordnade noder.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` läser och kompilerar mallfilen. Om `basedir` är tom används den katalog där mallen finns.
- Efter kompilering återanvänds noder i listor baserat på nyckel. Det finns inget virtuellt DOM, och runtime importerar endast hjälpfunktioner.

### pugAstParse och pugFileParse

Importera `pugAstParse` och `pugFileParse` från `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` tolkar en källkodssträng och expanderar `include` med hjälp av `pug-load`. Returnerar en plattad Pug AST och kastar `[ERR_PUGC_PARSE, filename, message]` vid tolkningsfel.
- `pugFileParse(file_path, basedir = '')` läser och tolkar mallfilen. Om `basedir` är tom använder `pug-load` den katalog där mallen finns.

### Hjälpfunktioner för attribut och villkor

Importera från `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Eskapar HTML-text och attributvärden.
- `attrHtml(name, val)`: Genererar ett enskilt HTML-attributfragment. `null`, `undefined` och `false` returnerar en tom sträng, `true` skriver endast ut attributnamnet, medan alla andra värden eskapas och skrivs inom dubbla citattecken.
- `attrParts(attr_li = [], strip_key = false)`: Delar upp en lista med attribut i formen `{ name, val }` i statiska fragment och dynamiska uttryck. Returnerar `[parts, dynamic_class_li]` och behåller attributordningen. Om `strip_key` är sant hoppas `key`-attributet över.

Importera `condChain(node)` från `@webc.site/pugc/analyze.js`: Expanderar nästlade Pug-villkorsnoder till `[[test, block], ...]`. Den sista `else`-grenen använder en tom sträng som testuttryck.

### Runtime och konstanter

- `@webc.site/pugc/rt.js` tillhandahåller `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` och `$rmBlock` som används av de kompilerade resultaten.
- `$tpl(html)` returnerar en funktion som klonerar ett fragment och vid anrop returnerar `[frag, node_li]`. `$f(node)` och `$n(node)` läser respektive den första underordnade noden och nästa syskonnod. `$t(node, val)` uppdaterar text, `$a(el, key, val)` uppdaterar attribut, `$cls(...parts)` slår samman klassnamn, `$c(el, val)` ställer in `className` och `$h(el, html)` ställer in betrodd HTML.
- `$if(anchor, branch_li)` returnerar `[update, unmount]`, där `update(index, arg_li)` byter och återanvänder villkorsgrenen på originalet plats, och varje element i `branch_li` är en funktion som returnerar en renderingsinstans. `$each(anchor, itemMake, keyFn)` returnerar `[update, unmount]`, där `update(list, outer_li)` återanvänder listelement baserat på nyckel, och `keyFn(item, index)` – om utelämnad – använder indexet. `$rmBlock(node_li, un_li)` anropar städningsfunktioner i tur och tar bort nodlistan.
- `@webc.site/pugc/const.js` exporterar `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` och `VOID_TAG_SET`.
- Kompilationsinstruktionskoderna `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5） och `OP_EACH`（6） används för att överföra mellanrepresentationer mellan `analyze.js` och `dom.js`.
