# Compilare izomorfă Pug și actualizări incrementale ale DOM-ului

Compilează șabloanele Pug într-o funcție de randare HTML pentru server și un modul de actualizare granulară a DOM-ului pentru browser. Produsul pentru browser nu include parserul Pug, ci depinde doar de un runtime ușor.

## Utilizare

Demonstrația provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Același șablon Pug generează simultan HTML pentru server și un modul de actualizare incrementală pentru browser
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['componentă', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Interfețe

### ssrCompile

Importați `ssrCompile` și `ssrCompileFile` din `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` compilează codul sursă Pug și returnează o funcție de randare de forma `(...args) => html`. `filename` este folosit pentru a rezolva `include`-urile relative, `basedir` este directorul de bază pentru căile de includere, iar `param_li` specifică numele parametrilor funcției de randare.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` citește și compilează direct fișierul șablon; dacă `basedir` este vid, se folosește directorul în care se află șablonul.
- Parametrul implicit este `['p', 's', 'c', 'h']`; în șablon puteți extrage datele paginii folosind `- const [...] = p`. Textul și atributele dinamice sunt escape-ate automat, iar `!=` afișează HTML-ul brut. Se suportă etichete, atribute, condiții, `each` și `include`.
- Funcția generată depinde doar de funcțiile auxiliare de runtime, fără a încărca modulul Pug. Eșecul la parsarea șablonului aruncă `ERR_PUGC_PARSE`, iar întâlnirea unui tip de nod neacceptat aruncă `ERR_PUGC_UNSUPPORTED`.

### domCompile

Importați `domCompile` și `domCompileFile` din punctul de intrare implicit `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` compilează într-un șir de caractere reprezentând un modul ESM independent. `filename` și `basedir` sunt folosite pentru a rezolva `include`-urile, `rt_spec` specifică descrierea modulului de runtime, iar `param_sig` specifică semnătura parametrilor funcției exportate implicit de modul.
- Modulul exportă implicit `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` este un fragment de document ce poate fi inserat direct în pagină, `node_li` este un nod schelet static, `patch(...args)` actualizează pe loc textul, atributele, condițiile și listele, iar `unmount()` curăță nodurile copil.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` citește și compilează fișierul șablon; dacă `basedir` este vid, se folosește directorul în care se află șablonul.
- După compilare, listele reutilizează nodurile pe baza cheilor; nu există DOM virtual, iar runtime-ul importă doar funcții auxiliare.

### pugAstParse și pugFileParse

Importați `pugAstParse` și `pugFileParse` din `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` analizează șirul sursă și extinde `include`-urile prin `pug-load`, returnând AST-ul Pug aplatizat. În caz de eșec al analizei, aruncă `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` citește și analizează fișierul șablon; dacă `basedir` este vid, `pug-load` folosește directorul în care se află șablonul.

### Funcții auxiliare pentru atribute și condiții

Importați din `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: escapează textul HTML și valorile atributelor.
- `attrHtml(name, val)`: generează un fragment de atribut HTML. `null`, `undefined` și `false` returnează un șir vid; `true` afișează doar numele atributului; celelalte valori sunt escape-ate și scrise între ghilimele duble.
- `attrParts(attr_li = [], strip_key = false)`: împarte o listă de atribute `{ name, val }` în fragmente statice și expresii dinamice, returnând `[parts, dynamic_class_li]` și păstrând ordinea atributelor. `strip_key` omite atributul `key`.

Se importă `condChain(node)` din `@webc.site/pugc/analyze.js`: desfășurarea nodurilor condiționale imbricate din Pug în `[[test, block], ...]`, ramura `else` finală folosește un șir gol ca expresie de testare.

### Runtime și constante

- `@webc.site/pugc/rt.js` oferă `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` și `$rmBlock` utilizate de produsul compilat.
- `$tpl(html)` returnează o funcție de clonare a fragmentului; la apelare, returnează `[frag, node_li]`. `$f(node)` și `$n(node)` citesc primul nod copil și, respectiv, următorul nod frate. `$t(node, val)` actualizează textul, `$a(el, key, val)` actualizează atributele, `$cls(...parts)` combină numele de clase, `$c(el, val)` setează `className`, iar `$h(el, html)` setează HTML de încredere.
- `$if(anchor, branch_li)` returnează `[update, unmount]`, `update(index, arg_li)` comută în locul original și reutilizează ramura condițională, iar fiecare element din `branch_li` este o funcție care returnează o instanță de randare. `$each(anchor, itemMake, keyFn)` returnează `[update, unmount]`, `update(list, outer_li)` reutilizează elementele listei pe baza cheii, iar dacă `keyFn(item, index)` este omis, se folosește indexul. `$rmBlock(node_li, un_li)` execută succesiv funcțiile de curățare și elimină lista de noduri.
- `@webc.site/pugc/const.js` exportă `ERR_PUGC_UNSUPPORTED` (50), `ERR_PUGC_PARSE` (51), `DEFAULT_RT_SPEC` și `VOID_TAG_SET`.
- Codurile de instrucțiuni de compilare `OP_TEXT` (1), `OP_ATTR` (2), `OP_CLS` (3), `OP_RAW` (4), `OP_IF` (5) și `OP_EACH` (6) sunt utilizate pentru transmiterea reprezentării intermediare între `analyze.js` și `dom.js`.
