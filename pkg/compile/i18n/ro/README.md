# @webc.site/compile

Se utilizează OXC pentru a analiza JS, eslint-scope pentru a identifica legăturile de import și MagicString pentru a rescrie codul sursă și a genera hărțile de sursă.

Realizează trei sarcini principale de compilare: rescrierea apelurilor `$i18n` din componente, validarea și împachetarea intrărilor de traducere `.nt` în pachete lingvistice compacte și scanarea dependențelor relative și de terți din codul sursă.

## Utilizare

Exemplul provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nFile } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/dep_li.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-compile-'))
const cwd = tmp.path,
  dir = join(cwd, 'ui/Demo'),
  file = join(dir, '_.js'),
  src =
    "import { $i18n } from '../$i18n/_.js'\n" +
    'export default (el, name) => $i18n(hello => { el.textContent = hello(name) })'

for (const [lang, text] of [
  ['zh', 'Bună,'],
  ['en', 'Hello, ']
]) {
  const folder = join(dir, 'i18n', lang)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, '_.nt'), 'hello: ' + text + '$[name]\n')
}

await checkNt(['ui'], cwd)
const { manifest, asset_li } = await compileNt(['ui'], { cwd }),
  { code } = await i18nFile(src, file, cwd, 'zh', { mode: 'prod', manifest })

console.log(code, importScan(code, file))
console.log(asset_li.map(({ filename }) => filename))
```

## Interfață

### i18nFile

Se importă din `@webc.site/compile`. Compilatorul recunoaște importul relativ `$i18n` din `$i18n/_.js` și acceptă aliasuri de import. În funcțiile imbricate, parametrii sau variabilele locale cu același nume rămân neschimbate. Macro-urile pot fi apelate doar direct și primesc o funcție arrow. Atribuirea unei macro-uri unei alte variabile, transmiterea mai multor argumente sau utilizarea destrcturării va declanșa `ERR_MACRO_ARG`. Numele parametrilor trebuie să apară în dicționarul sursă.

- În `i18nFile(code, file_path, root, from_lang, options)`, `code` este codul sursă al modulului, `file_path` este calea absolută a modulului, `root` este directorul rădăcină al componentei, iar `from_lang` este limba sursă. `options` conține `mode`, `manifest` și `demo_manifest`. `mode` poate fi `dev`, `prod` sau `comp`, iar ultimele două sunt fișierele de manifest generate de `compileNt`. Dacă nu există macro-uri importate, se returnează `undefined`, iar apelantul păstrează textul original. După găsirea unei macro-uri, se returnează `{ code, map }`. În modul de componentă independentă `comp`, nu se generează hărți sursă, deci `map` este `null`.
- Compilatorul caută dicționarul sursă pornind de la modulul curent în sus, până la `demo/` sau la rădăcina proiectului. Modulele auxiliare din punctul de intrare al componentei și din subdirectoare respectă aceeași regulă.
- În modul de dezvoltare `dev`, se folosește direct dicționarul sursă pentru a valida cheile și pentru a le destrutura. `i18nDev` este importat automat din `$i18n/dev.js`. Actualizările în timp real pot modifica ordinea intrărilor. `devLangCode` compilează doar componenta și limba solicitate.
- În modul de producție, destrucurarea callback-urilor se face pe baza indicilor numerici din dicționarul sursă. Dacă `copy` are indicele 0 și `failed` are indicele 2, callback-ul `(failed, copy) => …` este compilat ca `({2:failed,0:copy}) => …`.
- În modul de producție `prod`, se generează `i18nReg` pe baza `manifest` și `i18nDemo` pentru demonstrația online pe baza `demo_manifest`. Modulul de componentă independentă `comp` folosește `i18nComp(import.meta.url, …)` pentru a localiza propriul pachet de limbă al componentei.

Funcția auxiliară de compilare a limbii importată din `@webc.site/compile/intl/compile.js`:

- `devLangCode(comp_dir, from_lang, lang)`: citește dicționarul sursă al componentei și intrările pentru limba specificată, returnând codul modulului de pachet de limbă pentru modulul de dezvoltare. Dacă limba țintă lipsește, se revine la limba sursă.
- `compRead(dir, from_lang)`: citește toate limbile componentei și returnează `{ keys, lang_li, fb_li, lang_map }`. Dacă nu există un dicționar sursă, returnează `undefined`. `keys` este o mapare de la numele cheilor la indicii numerici, iar `lang_map` este o mapare de la limbi la obiectele dicționarului.

### Publicarea componentelor independente

`webc dl` citește direct dicționarele proprii ale fiecărei componente și reutilizează `compAssets` pentru a genera pachetele de limbă, evitând scanarea recursivă și amestecarea intrărilor din subdirectoare.

Se importă din `@webc.site/compile/pub.js` funcția `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])`. `code` este codul sursă al modulului de publicat, `comp` este numele componentei (dacă este omis, se tratează ca un bloc partajat), `min_css` este textul de stil integrat în apelul `cssLoad`, iar `svg_hash_li` este lista de hash-uri SVG partajate care trebuie importate la începutul modulului. Funcția returnează un șir de cod sursă modificat, care transformă căile relative din versiunea descărcată în căi CDN, injectează CSS și SVG-urile partajate și redirecționează apelul `i18nComp` importat către `./i18n/<comp>/`.

Configurația implicită globală a componentei se află în `default.js` din același director. `webc dl` păstrează codul sursă editabil și colectează dependențele sale, iar `webc pub` publică punctul de intrare ca `nume_componentă.default.js` și rescrie simultan importurile relative către `./_.js` și alte componente.

### Instrumente pentru fișiere și tipuri

Importate din `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: convertește uniform calea în format POSIX cu slash-uri drepte; un șir vid returnează `'.'`.
- `realDir(path_str)`: normalizează și rezolvă calea reală a directorului după urcarea linkurilor simbolice; dacă calea nu există, returnează calea absolută rezolvată.
- `isDir(path_str)`: verifică dacă o cale există și este un director.
- `isPathIn(parent, child)`: verifică dacă `child` se află în interiorul lui `parent` sau este identic cu acesta.
- `dirClean(dir)`: șterge recursiv un director și îl recreează gol.
- `fileCopy(src, dst)`: creează directorul părinte al destinației și copiază fișierul.
- `sha(input, len = 12, enc = 'base64url')`: calculează un rezumat SHA-256 trunchiat.
- `csvSplit(li = [])`: separă o listă de parametri delimitată prin virgulă și elimină duplicatele și intrările goale.
- `pkgVerRead(dir, fallback = '0.1.0')`: citește numărul de versiune din `package.json` din directorul specificat.

Se importă din `@webc.site/compile/escape.js` funcțiile `attrEsc(val)`, `htmlEsc(val)` și `xmlEsc(val)`, folosite pentru escaparea valorilor de atribute, textului HTML și, respectiv, textului XML. Toate trei escapează `&`, `<`, `>` și `"`; ultimele două escapează, de asemenea, ghilimelele simple ca `&#39;` și, respectiv, `&apos;`.

Importați funcțiile de verificare a tipului `isStr(val)`, `isArr(val)`, `isBuf(val)` și `isObj(val)` din `@webc.site/compile/type.js`. Acestea determină tipurile de bază pe baza constructorului, fără a folosi `typeof` sau verificări între realm-uri.

### Instrumente de scanare și AST

Se importă din `@webc.site/compile/scan.js`:

- `dirSubList(dir)`：Returnează o listă cu numele subdirectoarelor din directorul specificat, sortate după nume, ignorând elementele care încep cu punct.
- `walkFiles(dir, skip_name = '')`：Returnează recursiv toate căile către fișierele din directorul specificat, permițând sărirea over elementelor de nivel superior cu numele indicat.
- `compScan(ui_root)`：Scanează directoarele de componente care conțin `_.js` sau `_.styl` și returnează o listă de obiecte `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`.
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：Combină codurile de limbă din componente și din directoarele suplimentare și returnează o listă sortată și fără duplicate. `comp_li` poate primi rezultatele existente ale `compScan` pentru reutilizare.

Se importă din `@webc.site/compile/ast.js`:

- `jsParse(code, file_path = 'input.js', range = false)`：Analizează ESM folosind oxc și returnează AST-ul programului; în caz de eroare de sintaxă, aruncă `[ERR_MACRO_ARG, file_path, message]`.
- `astVisit(program, handlers)`：Parcurge AST-ul folosind un `Visitor` oxc, iar `handlers` este un obiect cu tipurile de noduri drept chei.

### compileNt

Se importă `compileNt` și `checkNt` din `@webc.site/compile/nt.js`. Lista de directoare se transmite ca prim parametru. Fiecare apel citește independent configurația, permițând compilarea concurentă.

`await compileNt(dir_li, options)` scanează intrările `i18n/<limbă>/_.nt` din directoarele specificate și le compilează în pachete de limbă prin [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) și [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- `options` poate fi omis. `cwd` ia implicit directorul de lucru curent, `from_lang` ia implicit `zh`, `mode` ia implicit `prod`, iar `suffix` ia implicit `.js`.
- `accept(dir)` decide dacă se efectuează scanarea înainte de a intra într-un director. Trecând `dict_map`, dicționarele deja analizate se păstrează pe director, pentru a fi reutilizate în aceeași construcție. Site-ul denumește resursele după bytes-ul final; setând `suffix: null`, se omit calculul hash-ului pentru numele de fișiere intermediare.
- Implicit, demonstrațiile sunt omise. Folosiți `include_demo: true` pentru a le include sau `demo_only: true` pentru a compila doar demonstrațiile. Când se compilează exclusiv demonstrațiile, este permisă absența dicționarului de demonstrații; se returnează o listă goală de manifeste și o listă goală de resurse. În celelalte moduri, lipsa dicționarului sursă generează o eroare.
- Se generează module ESM, cu escaparea HTML integrată la nevoie. Fiecare intrare `manifest` conține ID-ul componentei `id`, o mapare de la numele cheilor la indici `keys` și o listă de limbi `lang_li`. Dicționarul păstrează toate cheile din limbile sursă, aranjate în ordinea fișierelor sursă.
- `dev` generează pentru fiecare componentă un obiect cu numele cheilor, permițând inserarea și rearanjarea intrărilor în timpul actualizărilor în cald. `comp` generează pentru componente independente și demonstrații online un tablou accesat prin indici. În ambele cazuri, căile fișierelor sunt `<comp_key>/<lang>.js`.
- `prod` agregă tablourile componentelor principale pe limbi și folosește primele 12 caractere base64url ale hash-ului SHA-256 drept nume de fișier. Intrările lipsă sunt completate automat prin fallback la limba sursă și înregistrate în `diag_li`.
- Returnează `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` verifică dicționarele componentelor și ale demonstrațiilor. Dacă directorul de lucru este omis, se folosește directorul curent. Dacă limba sursă este omisă, se verifică toate limbile; dacă este specificată, se verifică doar acea limbă.

- Impune ca în fiecare director de limbă să existe cel mult un singur fișier `_.nt`, ca numele cheilor să respecte specificațiile pentru identificatori și ca valorile să fie doar șiruri de caractere sau tablouri de șiruri, și verifică validitatea sloturilor de variabile [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Scanarea și verificarea dependențelor

Import din `@webc.site/compile/dep_li.js`:

- `specScan(code, file_path)` returnează calea relativă, numele complet al modulului, prezența exporturilor și a exportului implicit, identifică importurile statice, re-exporturile și importurile dinamice prin șiruri de caractere sau șabloane fără interpolare.
- `importScan(code, file_path = 'input.js')`：analizează `import`-urile statice și `import()`-urile dinamice scrise ca literale, returnând `{ rel_li, pkg_li }`; elimină automat duplicatele și filtrează protocoalele interne `node:` și `bun:`

Importați `depGraph` și `depWalk` din `@webc.site/compile/source.js`.

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` listează directoarele rădăcină ale componentelor locale și externe. `alias_root` este directorul indicat de `@webc.site/ui/`. Linkurile simbolice păstrează căile logice din cadrul proiectului.
- `scan(file)` analizează același fișier o singură dată la fiecare construcție, păstrând informațiile despre referințe și exporturi și eliberând arborele sintactic. `expand(spec, follow)` poate adăuga module virtuale și fișierele corespunzătoare aliasurilor de framework.
- `dependencies(dir, demo = false, entry_li = [])` scanează directorul și intrările suplimentare, returnând o mapare de la directoarele componentelor la căile intermediare. În mod implicit, se omit directoarele de demonstrație; fișierele de demonstrație importate explicit participă totuși la verificare.
- `depWalk` apelează `check(dir, chain)` la fiecare director nou. Rezultatele sunt ordonate astfel încât dependențele să apară primele. Scanarea acoperă importurile statice, reexporturile, importurile dinamice, adresele resurselor, stilurile și includerile de șabloane. Importurile dinamice care nu sunt literale trebuie marcate explicit ca fiind încărcate la rulare.

### Instrumente pentru resurse SVG

- `@webc.site/compile/svgDataUrl.js` exportă implicit `svgDataUrl(source)`：Comprimă spațiile albe și ghilimelele din SVG-urile simple și returnează o adresă `data:image/svg+xml,` ce poate fi scrisă direct în CSS. Dacă SVG-ul conține text, CDATA sau ghilimele mixte, structura originală este păstrată.
- `@webc.site/compile/svgShare.js` exportă implicit `svgShare(css_map, share)`：`css_map` este o mapare de la cheile resurselor la textul CSS, iar `share(hash, definition, owner_set)` primește hash-ul definiției SVG partajate, definiția variabilei `--w_<hash>` și setul de chei ale resurselor care o dețin. Când o singură resursă este utilizată repetat, definiția rămâne în propria sa foaie de stil; definițiile partajate între mai multe resurse sunt preluate de funcția de callback, iar funcția modifică `css_map` pe loc.

### Coduri de eroare și constante

Importate din `@webc.site/compile/const.js`:

- Coduri de eroare numerice: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constante de mod: `MODE_DEV`, `MODE_COMP`, `MODE_PROD`
