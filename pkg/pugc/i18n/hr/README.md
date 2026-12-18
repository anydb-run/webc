# Jednorodno kompajliranje Puga i inkrementalno ažuriranje DOM-a

Kompajlira Pug predloške u funkcije za renderiranje HTML-a na poslužitelju i module za precizno ažuriranje DOM-a na klijentu. Klijentski ishod ne uključuje Pug parser, već se oslanja samo na lagan runtime.

## Upotreba

Primjer je preuzet iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Isti Pug predložak istodobno generira HTML za poslužitelj i modul za inkrementalna ažuriranja na klijentu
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

## Sučelja

### ssrCompile

Uvedite `ssrCompile` i `ssrCompileFile` iz `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompajlira izvorni Pug i vraća funkciju za renderiranje oblika `(...args) => html`. `filename` služi za rješavanje relativnih `include` naredbi, `basedir` je osnovni direktorij za putanje uključivanja, a `param_li` određuje imena parametara funkcije za renderiranje.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` izravno čita i kompajlira datoteku predloška; ako je `basedir` prazan, upotrebljava se direktorij u kojem se predložak nalazi.
- Zadani parametar je `['p', 's', 'c', 'h']`, a podaci stranice mogu se dohvatiti u predlošku pomoću `- const [...] = p`. Dinamički tekstovi i atributi automatski se eskapiraju, dok `!=` ispisuje izvorni HTML. Podržani su tagovi, atributi, uvjeti, `each` i `include`.
- Generatorska funkcija ovisi samo o pomoćnim funkcijama u vrijeme izvršavanja i ne učitava modul Pug. Neuspjeh parsiranja predloška baca `ERR_PUGC_PARSE`, a susret s tipom čvora koji zasad nije podržan baca `ERR_PUGC_UNSUPPORTED`.

### domCompile

Iz zadane ulazne točke `@webc.site/pugc` uvozite `domCompile` i `domCompileFile`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompilira u niz koji predstavlja zaseban ESM modul. `filename` i `basedir` služe za razrješavanje `include`, `rt_spec` određuje specifikator modula u vrijeme izvršavanja, a `param_sig` određuje potpis parametara funkcije koju modul zadano izvozi.
- Modul zadano izvozi `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` je fragment dokumenta koji se može izravno umetnuti na stranicu, `node_li` je statički okviri čvorova, `patch(...args)` na mjestu ažurira tekst, atribute, uvjete i popise, a `unmount()` čisti podčvorove.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` čita datoteku predloška i kompilira je; ako je `basedir` prazan, koristi se direktorij u kojem se predložak nalazi.
- Nakon kompilacije popisa čvorovi se ponovno koriste po ključu; nema virtualnog DOM-a, a u vrijeme izvršavanja uvoze se samo pomoćne funkcije.

### pugAstParse i pugFileParse

Iz `@webc.site/pugc/parse.js` uvozite `pugAstParse` i `pugFileParse`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parsira niz izvornog koda i putem `pug-load` razvija `include`, vraćajući splošteni Pug AST; ako parsiranje ne uspije, baca `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` čita i parsira datoteku predloška; ako je `basedir` prazan, `pug-load` koristi direktorij u kojem se predložak nalazi.

### Pomoćne funkcije za atribute i uvjete

Iz `@webc.site/pugc/attr.js` uvozite:

- `htmlEsc(val)`: Escapiranje HTML teksta i vrijednosti atributa.
- `attrHtml(name, val)`: Generira fragment pojedinog HTML atributa. `null`, `undefined` i `false` vraćaju prazan niz, `true` ispisuje samo ime atributa, a ostale vrijednosti nakon escapiranja upisuju se u navodnike.
- `attrParts(attr_li = [], strip_key = false)`: Rascjepkuje popis atributa `{ name, val }` na statičke fragmente i dinamičke izraze, vraćajući `[parts, dynamic_class_li]`, pri čemu se zadržava redoslijed atributa. `strip_key` preskače atribut `key`.

Iz `@webc.site/pugc/analyze.js` uvozi se `condChain(node)`: razvija ugniježđene Pug uvjetne čvorove u `[[test, block], ...]`, a zadnja `else` grana koristi prazan string kao testni izraz.

### Vrijeme izvršavanja i konstante

- `@webc.site/pugc/rt.js` pruža `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` i `$rmBlock` koje koristi kompilirani izlaz.
- `$tpl(html)` vraća funkciju za kloniranje fragmenta, a nakon poziva vraća `[frag, node_li]`. `$f(node)` i `$n(node)` čitaju prvi podčvor odnosno sljedećeg brata. `$t(node, val)` ažurira tekst, `$a(el, key, val)` ažurira atribut, `$cls(...parts)` spaja nazive klasa, `$c(el, val)` postavlja `className`, a `$h(el, html)` postavlja pouzdani HTML.
- `$if(anchor, branch_li)` vraća `[update, unmount]`, `update(index, arg_li)` prebacuje na izvornoj poziciji i ponovno koristi uvjetnu granu, a svaki element u `branch_li` jest funkcija koja vraća instancu renderiranja. `$each(anchor, itemMake, keyFn)` vraća `[update, unmount]`, `update(list, outer_li)` ponovno koristi stavke liste prema ključu, a ako se `keyFn(item, index)` izostavi, koristi se indeks. `$rmBlock(node_li, un_li)` redom izvršava funkcije čišćenja i uklanja popis čvorova.
- `@webc.site/pugc/const.js` izvozi `ERR_PUGC_UNSUPPORTED`（50）, `ERR_PUGC_PARSE`（51）, `DEFAULT_RT_SPEC` i `VOID_TAG_SET`.
- Kodovi kompilacijskih naredbi `OP_TEXT`（1）, `OP_ATTR`（2）, `OP_CLS`（3）, `OP_RAW`（4）, `OP_IF`（5）i `OP_EACH`（6）koriste se za prijenos međureprezentacije između `analyze.js` i `dom.js`.
