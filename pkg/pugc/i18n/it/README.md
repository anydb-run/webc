# Compilazione isomorfa di Pug e aggiornamento incrementale del DOM

Compila i template Pug in una funzione di rendering HTML lato server e in un modulo per aggiornamenti granulari del DOM lato browser. Il prodotto per il browser non include il parser Pug, ma dipende solo da un runtime leggero.

## Utilizzo

Esempio tratto da [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Lo stesso template Pug genera contemporaneamente l'HTML per il server e il modulo per aggiornamenti incrementali nel browser
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['componente', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfaccia

### ssrCompile

Importa `ssrCompile` e `ssrCompileFile` da `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compila il codice sorgente Pug e restituisce una funzione di rendering `(...args) => html`. `filename` viene utilizzato per risolvere gli `include` relativi, `basedir` indica la directory di base per i percorsi di inclusione e `param_li` specifica i nomi dei parametri della funzione di rendering.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` legge e compila direttamente il file del template; se `basedir` è vuoto, viene utilizzata la directory in cui si trova il template.
- I parametri predefiniti sono `['p', 's', 'c', 'h']` e nel template è possibile estrarre i dati della pagina con `- const [...] = p`. Il testo e gli attributi dinamici vengono automaticamente escapeati; `!=` restituisce l'HTML grezzo. Sono supportati tag, attributi, condizioni, `each` e `include`.
- La funzione generata dipende solo dalle funzioni di supporto del runtime e non carica il modulo Pug. Un errore durante l'analisi del template lancia `ERR_PUGC_PARSE`, mentre un nodo non supportato lancia `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importa `domCompile` e `domCompileFile` dall'entry point predefinito `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compila il template in una stringa contenente un modulo ESM autonomo. `filename` e `basedir` vengono utilizzati per risolvere gli `include`, `rt_spec` specifica le informazioni sul modulo di runtime e `param_sig` indica la firma dei parametri della funzione esportata di default dal modulo.
- Il modulo esporta di default `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` è un DocumentFragment da inserire direttamente nella pagina, `node_li` contiene i nodi statici scheletro, `patch(...args)` aggiorna in loco testo, attributi, condizioni e liste, mentre `unmount()` pulisce i nodi figli.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` legge e compila il file del template; se `basedir` è vuoto, viene utilizzata la directory in cui si trova il template.
- Dopo la compilazione, le liste riutilizzano i nodi in base alla chiave; non viene utilizzato alcun DOM virtuale e il runtime importa solo le funzioni di supporto.

### pugAstParse e pugFileParse

Importa `pugAstParse` e `pugFileParse` da `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analizza la stringa sorgente ed espande gli `include` tramite `pug-load`, restituendo l'AST Pug appiattito. In caso di errore di analisi, lancia `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` legge e analizza il file del template; se `basedir` è vuoto, `pug-load` utilizza la directory in cui si trova il template.

### Funzioni di supporto per attrib

Importa da `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escape di testi HTML e valori di attributi.
- `attrHtml(name, val)`: genera un singolo frammento di attributo HTML. `null`, `undefined` e `false` restituiscono una stringa vuota, `true` restituisce solo il nome dell'attributo, gli altri valori vengono scritti tra virgolette doppie dopo l'escape.
- `attrParts(attr_li = [], strip_key = false)`: scompone la lista di attributi `{ name, val }` in frammenti statici ed espressioni dinamiche, restituisce `[parts, dynamic_class_li]` e mantiene l'ordine degli attributi. `strip_key` salta l'attributo `key`.

Importa `condChain(node)` da `@webc.site/pugc/analyze.js`: espande i nodi condizionali Pug annidati in `[[test, block], ...]`; l'ultimo ramo `else` usa una stringa vuota come espressione di test.

### Runtime e costanti

- `@webc.site/pugc/rt.js` fornisce `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` e `$rmBlock`, utilizzati dal codice compilato.
- `$tpl(html)` restituisce una funzione di clonazione del frammento; dopo la chiamata restituisce `[frag, node_li]`. `$f(node)` e `$n(node)` leggono il primo nodo figlio e il nodo fratello successivo. `$t(node, val)` aggiorna il testo, `$a(el, key, val)` aggiorna un attributo, `$cls(...parts)` unisce i nomi delle classi, `$c(el, val)` imposta `className`, `$h(el, html)` imposta HTML attendibile.
- `$if(anchor, branch_li)` restituisce `[update, unmount]`, `update(index, arg_li)` commuta e riutilizza il ramo condizionale nella posizione originale, dove ogni elemento di `branch_li` è una funzione che restituisce un'istanza renderizzata. `$each(anchor, itemMake, keyFn)` restituisce `[update, unmount]`, `update(list, outer_li)` riutilizza gli elementi della lista in base alla chiave, e se `keyFn(item, index)` è omesso si utilizza l'indice. `$rmBlock(node_li, un_li)` esegue in sequenza le funzioni di pulizia e rimuove l'elenco di nodi.
- `@webc.site/pugc/const.js` esporta `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` e `VOID_TAG_SET`.
- Le istruzioni di compilazione `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5）e `OP_EACH`（6）vengono utilizzate per trasferire la rappresentazione intermedia tra `analyze.js` e `dom.js`.
