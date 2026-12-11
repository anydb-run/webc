# @webc.site/compile

Antaŭenporta kompiltempa ilbiblioteko bazita sur [oxc-parser](https://www.npmjs.com/package/oxc-parser) kaj [magic-string](https://www.npmjs.com/package/magic-string).

Plenumas tri kernajn kompiltaskojn: reeskrivi `$i18n`-vokojn ene de komponentoj, kontroli kaj paki `.nt`-tradovortojn en kompresajn lingvaĵopakaĵojn, kaj skani relativajn kaj tripartajn pakaĵodependecojn en la fontkodo.

## Uzo

Ekzemplo venas de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Konverti $i18n-kaŝfunkciojn al produkt-ara indico-akso kaj generi fontmapon
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Ektrahi relativajn modulvojojn kaj tripartajn npm-pakaĵnomojn el la fontkodo
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Kontroli kaj konstrui la retan ESM-lingvopakaĵon
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Saluton, $[name]\n'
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

## Interfaco

### i18nTransform

Eksportita el la defaŭta enirejo de `@webc.site/compile`, subskribo `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Anstataŭigi `$i18n`-importon kaj vokojn el `@webc.site/i18n` per `i18nReg` (produktreĝimo) aŭ `i18nDev` (evolureĝimo)
- Kontroli ke kaŝfunkcioj estas sago-funkcioj kaj ĉiuj formaj argumentoj estas puraj identigoj; sekure reeskrivi ne-sombritajn parametroreferencojn ene de la gamĉeno (subtenante objektmallongan atribut-ekspandon kiel `{ hello }` -> `{ hello: _l[0] }`)
- Redon `{ code, map, changed }`; kiam `$i18n` ne estas involvita, redon `changed: false` sen ŝanĝo

### Sendepa komponenta pakaĵotransformo

Ankaŭ eksportita el la defaŭta enirejo de `@webc.site/compile`:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: reeskrivi `$i18n(...)` kiel sendepan ESM-runtajmon vokon `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: reeskrivi `cssLoad` kaj `../`-relativajn importojn el la unua paŝa produto en publik-radvia strukturon, enmeti kompresitan CSS-on kaj deduplikitajn `./svg/<hash>.js`-referencojn kaj redirekti `./i18n/<comp>/`

### Iloj kaj versio-legado

Importita el `@webc.site/compile/fs.js`:

- `posNorm(path_str)`: unue transformi al POSIX-rektaslagaj vojoj
- `realDir(path_str)`: normaligi kaj solvi la rean dosieruon post simbolaj ligoj
- `isDir(path_str)`: determini ĉu la vojo ekzistas kaj estas dosierujo
- `sha(input, len = 12, enc = 'base64url')`: kalkulas la trunĉitan SHA-256-resumon
- `csvSplit(li)`: disigas komo-separitan parametroliston kaj forigas duplikatojn kaj malplenajn elementojn
- `pkgVerRead(dir, fallback = '0.1.0')`: legas la versian numeron de `package.json` en la cel-dosierujo

### compileNt

Importita el `@webc.site/compile/nt.js`, skani la `i18n/<lingvo>/_.nt`-tradovortojn en specifikita dosierujo kaj kompili ilin en lingvaĵopakaĵojn tra [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) kaj [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt):

- Akceptas la agordon `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- Eksportas defaŭlte ESM-aron kaj sagon-funkciajn modulojn; laŭbezone enkonstruas minimuman HTML-ŝanĝadon; ĉiu `manifest`-ero samtempe registras `lang_li`
- En evoluiga reĝimo aŭ `demo_only`-reĝimo, ĝi eligas sendependajn komponanto-/demonstrajn pakojn laŭ `<comp_key>/<lang>.js`; en produktada reĝimo, ĝi resumas la ĉefajn komponantojn laŭ lingvoj kaj uzas la unuajn 12 signojn de SHA-256 en base64url kiel dosiernomojn; mankantaj eniroj estas aŭtomate plenigitaj per la fonta lingvo kaj registritaj en `diag_li`
- Redon `{ manifest, asset_li, diag_li }`

### checkNt

Importita el `@webc.site/compile/nt.js`, ekzercas statan strukturan kaj sintakzan antaŭkontrolon:

- Akceptas konfigurilon `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Postulas ke en ĉiu lingva dosierujo ekzistu aldone nur unu `_.nt`-dosiero, ke ĉiuj ŝlosilnomoj estu validaj identigoj kaj ke valoroj estu nur tekstŝnuroj aŭ tekstŝnuraj araroj, kaj kontrolas la validecon de la variablofenoj de [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### Dependecaĵ-skanado kaj kontrolo

Importu el `@webc.site/compile/deps.js`:

- `importScan(code, file_path = 'input.js')`: analizas statikajn `import`-ojn kaj literalaĵajn dinamikajn `import()`-ojn; returnas `{ rel_li, pkg_li }`; aŭtomate forigas duplikatojn kaj filtras la enkonstruitajn protokolojn `node:` kaj `bun:`
- `bareImportFind(out_dir, skip_name = '')`: rekursie skanas la konstruitajn `.js`-produktaĵojn; returnas la unuan `[rel, pkg_li]`, kiu ankoraŭ enhavas nudan npm-pakan importon (kiam ĉiuj estas forigitaj, returnas `null`)

### Erarkodoj kaj konstantoj

Importita el `@webc.site/compile/const.js`:

- Nombraj erarkodoj: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Reĝimaj konstantoj: `MODE_DEV`, `MODE_PROD`, `IDENT_RE`
