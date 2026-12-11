# @webc.site/compile

O bibliotecă de instrumente de compilare pentru front-end, bazată pe [oxc-parser](https://www.npmjs.com/package/oxc-parser) și [magic-string](https://www.npmjs.com/package/magic-string).

Realizează trei sarcini principale de compilare: rescrierea apelurilor `$i18n` din componente, validarea și împachetarea intrărilor de traducere `.nt` în pachete lingvistice compacte și scanarea dependențelor relative și de terți din codul sursă.

## Utilizare

Exemplul provine din [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '../dom/_.js'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// Transformă funcțiile de callback `$i18n` în accesări prin index de tablou în modul de producție și generează o hartă sursă
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Extrage căile modulelor relative și numele pachetelor npm de terți din codul sursă
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Verifică și construiește pachetul de limbă Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Bună, $[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
    dir_li: ['ui'],
    cwd: work_dir,
    from_lang: 'zh'
  })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## Interfață

### i18nTransform

Exportată implicit din `@webc.site/compile`, cu semnătura `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Înlocuiește importurile și apelurile `$i18n` provenite din `@webc.site/i18n` cu `i18nReg` (mod de producție) sau `i18nDev` (mod de dezvoltare)
- Verifică dacă funcția de callback este o funcție arrow și toți parametrii sunt identificatori simpli, rescriind în siguranță referințele la parametrii nemasculate în lanțul de scope (acceptă extinderea proprietăților prin prescurtare, cum ar fi `{ hello }` -> `{ hello: _l[0] }`)
- Returnează `{ code, map, changed }`; în absența `$i18n`, se returnează `changed: false`

### Transformarea și împachetarea componentelor independente

La fel, exportată din punctul de intrare implicit din `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: Rescrie `$i18n(...)` ca un apel de runtime ESM independent `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: Rescrie importurile relative `cssLoad` și `../` din produsul primului pas într-o structură de director rădăcină pentru publicare, injectează CSS comprimat și referințe deduplicate `./svg/<hash>.js` și redirecționează `./i18n/<comp>/`

### Citirea uneltelor și a versiunilor

Importate din `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: Convertește uniform la cale POSIX cu bară oblică
- `realDir(path_str)`: Normalizarea căii directorului real după rezolvarea legăturilor simbolice
- `isDir(path_str)`: Verifică dacă o cale există și este un director
- `sha(input, len = 12, enc = 'base64url')`：calculează un rezumat SHA-256 trunchiat
- `csvSplit(li)`：desparte o listă de parametri separați prin virgulă, elimină duplicatele și elementele goale
- `pkgVerRead(dir, fallback = '0.1.0')`：citește numărul de versiune din `package.json` din directorul țintă

### compileNt

Importate din `@webc.site/compile/nt.js`, scanează intrările `i18n/<limbă>/_.nt` dintr-un director specificat și le compilează în pachete lingvistice prin [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) și [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- acceptă configurația `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- exportă implicit un tablou ESM și module cu funcții arrow; include la nevoie o escapare HTML minimală; fiecare intrare `manifest` înregistrează totodată `lang_li`
- în modul de dezvoltare sau `demo_only`, generează pachete separate de componente/demonstrații sub forma `<comp_key>/<lang>.js`; în modul de producție, agregă componentele principale pe limbi și folosește primele 12 caractere SHA-256 codificate în base64url ca nume de fișier; intrările lipsă sunt completate automat cu limba sursă ca rezervă și înregistrate în `diag_li`
- Returnează `{ manifest, asset_li, diag_li }`

### checkNt

Importate din `@webc.site/compile/nt.js`, execută preverificarea structurii statice și a sintaxei:

- Acceptă configurația `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Impune ca în fiecare director de limbă să existe cel mult un singur fișier `_.nt`, ca numele cheilor să respecte specificațiile pentru identificatori și ca valorile să fie doar șiruri de caractere sau tablouri de șiruri, și verifică validitatea sloturilor de variabile [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Scanarea și verificarea dependențelor

importă din `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：analizează `import`-urile statice și `import()`-urile dinamice scrise ca literale, returnând `{ rel_li, pkg_li }`; elimină automat duplicatele și filtrează protocoalele interne `node:` și `bun:`
- `bareImportFind(out_dir, skip_name = '')`：scanează recursiv fișierele `.js` din rezultatul build-ului și returnează primul `[rel, pkg_li]` care încă conține un import bare de pachet npm (returnează `null` dacă toate sunt eliminate)

### Coduri de eroare și constante

Importate din `@webc.site/compile/const.js`:

- Coduri de eroare numerice: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Constanțe de mod: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
