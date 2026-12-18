# Pug izometrijska kompilacija i inkrementalno ažuriranje DOM-a

Kompiluje Pug šablone u funkcije za server-sajd renderovanje HTML-a i module za fino-granularno ažuriranje DOM-a na klijentskoj strani. Proizvod za pregledač ne sadrži Pug parser, već zavisi isključivo od laganog runtime-a.

## Korišćenje

Demonstracija potiče iz [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Isti Pug šablon istovremeno generiše HTML za server i modul za inkrementalno ažuriranje na klijentu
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

## Interfejs

### ssrCompile

Uvezite `ssrCompile` i `ssrCompileFile` iz `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` kompiluje izvorni kod Pug-a i vraća funkciju renderovanja `(...args) => html`. `filename` služi za rezoluciju relativnih `include`-ova, `basedir` je osnovni direktorijum za putanje uključivanja, a `param_li` određuje imena parametara funkcije renderovanja.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` direktno čita i kompiluje datoteku šablona; kada je `basedir` prazan, koristi se direktorijum u kojem se šablon nalazi.
- Podrazumevani parametri su `['p', 's', 'c', 'h']`; u šablonu se podaci stranice izvlače pomoću `- const [...] = p`. Dinamički tekst i atributi automatski se eskapuju, dok `!=` izbacuje sirovi HTML. Podržani su tagovi, atributi, uslovi, `each` i `include`.
- Generisana funkcija zavisi samo od pomoćnih runtime funkcija i ne učitava Pug modul. Neuspeh parsiranja šablona baca `ERR_PUGC_PARSE`, dok nepodržani tip čvora baca `ERR_PUGC_UNSUPPORTED`.

### domCompile

Uvezite `domCompile` i `domCompileFile` iz podrazumevanog ulaznog tačke `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` kompiluje u niz znakova nezavisnog ESM modula. `filename` i `basedir` koriste se za rezoluciju `include`-ova, `rt_spec` određuje specifikator runtime modula, a `param_sig` definiše potpis parametara podrazumevano izvožene funkcije modula.
- Modul podrazumevano izvozi `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` je dokumentarni fragment koji se može direktno umetnuti u stranicu, `node_li` predstavlja statičke okvire čvorova, `patch(...args)` ažurira tekst, atribute, uslove i liste na licu mesta, dok `unmount()` čisti podčvorove.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` čita i kompiluje datoteku šablona; kada je `basedir` prazan, koristi se direktorijum u kojem se šablon nalazi.
- Kompilovane liste ponovo koriste čvorove po ključu; nema virtuelnog DOM-a, a runtime učitava samo pomoćne funkcije.

### pugAstParse i pugFileParse

Uvezite `pugAstParse` i `pugFileParse` iz `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` parsira niz izvornog koda i proširuje `include`-ove putem `pug-load`, vraćajući spljošteno Pug AST. U slučaju neuspeha parsiranja baca `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` čita i parsira datoteku šablona; kada je `basedir` prazan, `pug-load` koristi direktorijum u kojem se šablon nalazi.

### Pomoćne funkcije za atribute i uslove

Uvezite iz `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Eskapuje HTML tekst i vrednosti atributa.
- `attrHtml(name, val)`: Генерише један HTML атрибутични фрагмент. `null`, `undefined` и `false` враћају празан низ, `true` исписује само име атрибута, а остале вредности се након екранирања уписују између двоструких наводника.
- `attrParts(attr_li = [], strip_key = false)`: Раздваја листу атрибута `{ name, val }` на статичке фрагменте и динамичке изразе, враћа `[parts, dynamic_class_li]` и задржава редослед атрибута. `strip_key` прескаче атрибут `key`.

Импорт функције `condChain(node)` из `@webc.site/pugc/analyze.js`: Проширује угнежђене Pug услоне чворове у `[[test, block], ...]`; последња `else` грана користи празан низ као тестни израз.

### Радно окружење и константе

- `@webc.site/pugc/rt.js` обезбеђује `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` и `$rmBlock` које користе компилирани производи.
- `$tpl(html)` враћа функцију за клонирање фрагмента; након позива враћа `[frag, node_li]`. `$f(node)` и `$n(node)` читају први подчвор и следећи сестрински чвор. `$t(node, val)` ажурира текст, `$a(el, key, val)` ажурира атрибут, `$cls(...parts)` спаја имена класа, `$c(el, val)` подешава `className`, `$h(el, html)` подешава поверљиви HTML.
- `$if(anchor, branch_li)` враћа `[update, unmount]`, `update(index, arg_li)` пребацује на оригиналном положају и поново користи условну грану, а сваки елемент у `branch_li` је функција која враћа инстанцу рендеровања. `$each(anchor, itemMake, keyFn)` враћа `[update, unmount]`, `update(list, outer_li)` поново користи ставке листе према кључу, а када се `keyFn(item, index)` изостави, користи се индекс. `$rmBlock(node_li, un_li)` редом извршава функције чишћења и уклања листу чворова.
- `@webc.site/pugc/const.js` извози `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` и `VOID_TAG_SET`.
- Кодови компилационих инструкција `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) и `OP_EACH` (6) користе се за пренос интерне представе између `analyze.js` и `dom.js`.
