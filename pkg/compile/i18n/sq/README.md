# @webc.site/compile

Libri i mjetëve të kohës së kompilimit për frontend, bazuar në [oxc-parser](https://www.npmjs.com/package/oxc-parser) dhe [magic-string](https://www.npmjs.com/package/magic-string).

Përfundon tri detyra kryesore të kompilimit: rishkrimi i thirrjeve `$i18n` brenda komponentëve, verifikimi dhe paketimi i termave të përkthimit `.nt` në paketa gjuhëje të ngjeshme, skanimi i varësive relative dhe të paketa të palëve të treta në kodin burimor.

## Përdorimi

Shembull vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konverton funksionet e kthimit $i18n në akses me indeks mase për prodhim dhe gjeneron source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ekstragon rrugët relative të modulëve dhe emrat e paketa npm të palëve të treta nga burimi
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Verifikon dhe ndërton paketën e gjuhës Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Përshëndetje, $[name]\n'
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

## Interfasi

### i18nTransform

Eksportohet nga hyrja e përdefault `@webc.site/compile`, nënshkrimi `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Zëvendëson importin dhe thirrjet e `$i18n` nga `@webc.site/i18n` me `i18nReg` (modaliteti i prodhimit) ose `i18nDev` (modaliteti i zhvillimit)
- Verifikon se kthimi duhet të jetë funksion shigjelli dhe se argumentet formale janë identifikues të pastër, rishkruan në mënyrë të sigurt referencat e parametrave të pa fshehura në zinxhirin e hapësirës së veprimit (mbështet zgjerimi i vetiak i pronave si `{ hello }` -> `{ hello: _l[0] }`)
- Kthen `{ code, map, changed }`; kur nuk përfshihet `$i18n`, kthen siç është `changed: false`

### Konvertim i paketimit të komponentëve të pavarur

Sikurse eksportohet nga hyrja e përdefault `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: rishkruan `$i18n(...)` në thirrje të pavarur ESM runtime `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: rishkruan `cssLoad` dhe importet relative `../` nga produkti i hapit të parë në strukturën e rrënjës së publikimit, injekton CSS të kompresuar dhe referenca të dedupikuar `./svg/<hash>.js` dhe ridediron `./i18n/<comp>/`

### Leximi i veglave dhe i versioneve

Importohet nga `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: konverton në mënyrë të unifikuar në rrugë POSIX me pjerrëzë pozitive
- `realDir(path_str)`: normalizon dhe analizon rrugën e vërtetë të direktoris pas zgjidhjes së lidhjeve simboike
- `isDir(path_str)`: kontrollon nëse rruga ekziston dhe është direktori
- `sha(input, len = 12, enc = 'base64url')`：llogarit përmbledhjen e shkurtuar SHA-256
- `csvSplit(li)`：ndan listën e parametrave të ndarë me presje dhe heq duplikatat dhe vlerat e zbrazëta
- `pkgVerRead(dir, fallback = '0.1.0')`：lexon numrin e versionit nga `package.json` në direktorin e synuar

### compileNt

Importohet nga `@webc.site/compile/nt.js`, skanon termat e `i18n/<gjuha>/_.nt` nën direktorin e specifikuar dhe i kompilon në paketa gjuhëje përmes [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) dhe [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Pranon konfigurimin `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Prodhon si eksportim parazgjedhur një vektor ESM dhe module me funksione shigjetë; sipas nevojës përfshin edhe eskapimin minimal të HTML-it; çdo hyrje e `manifest`-it regjistron njëkohësisht `lang_li`
- Në modalitetin e zhvillimit ose `demo_only`, prodhon komponentë ose paketa demonstrimi të veçanta sipas formatit `<comp_key>/<lang>.js`; në modalitetin prodhues i mbledh komponentët kryesorë sipas gjuhës dhe përdor 12 karakteret e para të SHA-256, të koduara me base64url, si emër skedari; hyrjet që mungojnë plotësohen automatikisht me gjuhën burimore dhe shënohen në `diag_li`
- Kthen `{ manifest, asset_li, diag_li }`

### checkNt

Importohet nga `@webc.site/compile/nt.js`, kryeson parakontroll statik të strukturës dhe sintaksës:

- Pranon konfigurimin `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Detyron që në secilin direktori gjuhëje të ekzistojë vetëm një skedar `_.nt`, emrat e çelave të përmbushin normat e identifikuesve dhe vlerat të jenë vetëm secila ose masë secilash, dhe verifikon ligjshmërinë e vendeve të ndryshoreshve [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Skanimi dhe kontrolli i varësive

Importoni nga `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`：shkëput `import`-et statike dhe `import()`-et dinamike me letra, duke kthyer `{ rel_li, pkg_li }`; heq automatikisht duplikatat dhe filtron protokollet e integruara `node:` dhe `bun:`
- `bareImportFind(out_dir, skip_name = '')`：skanon në mënyrë rekursive skedarët `.js` të prodhimit të ndërtimit dhe kthen `[rel, pkg_li]` të hyrjes së parë që ende përmban një import të pakësë npm pa rrugë (kur të gjitha janë hequr, kthen `null`)

### Kodet e gabimeve dhe konstantet

Importohet nga `@webc.site/compile/const.js`:

- Kodet numerike të gabimeve: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Konstantet e modalitetit: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
