# @webc.site/compile

Pirtûkxaneya amûrên kompîlasyona dema rûpêşê ya li ser [oxc-parser](https://www.npmjs.com/package/oxc-parser) û [magic-string](https://www.npmjs.com/package/magic-string).

Sê karên sereke yên kompîlasyonê temam dike: nûvekirina bixwehişandinên `$i18n` di nav modulên navxweyî de, piştrastkirin û pakkirina gotinên wergiyariya `.nt` wek pakkên zimanî yên kompakt, û lêgerîna ginandîna modulên nîvî û pakêtên sêyemîn di koda çavkaniyê de.

## Bikaranîn

Nîşandana ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js):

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

// Fonksiyonên callback ên $i18n veguherîne nêzîkatiya îndeksa rêzê ya modê hilberînê û source map çêdike
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// Rêyên modulên nîvî û navên pakêtên npm yên sêyemîn ji koda çavkaniyê derdixe
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Verastkirin û avakirina pakêta zimanî ya Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: Silav, $[name]\n'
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

## Rûkar

### i18nTransform

Ji bingeha default a `@webc.site/compile` derdikeve, îmza `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- Bihêzkirin û bixwehişandinên `$i18n` ji `@webc.site/i18n` bi `i18nReg` (moda hilberînê) an `i18nDev` (moda pêşveçûnê) diguherîne
- Piştrast dike ku callback divê fonksiyona stêrkan be û hemû parameter nîşaneyên saf bin, referansên parameterên ne-girtî di zincîra karanînê de bi ewle rewî nûve dike (piştgiriya firehkirina taybetmendiyên kurt ên objektayê wek `{ hello }` -> `{ hello: _l[0] }` heye)
- `{ code, map, changed }` vedigerîne; dema `$i18n` têk nebe, wek e `changed: false` vedigerîne

### Veguherîna pakkirina modûla serxwe

Wekî din ji bingeha default a `@webc.site/compile` derdikeve:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` nûve dike wek bixwehişandina dema çalakiyê ya ESM ya serxwe `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: `cssLoad` û bihêzkirinên nîvî yên `../` di encama gava yekem de nûve dike bo pûneya katalogê bingehîn ên belavkirinê, CSS-a pakkirî û referansên `./svg/<hash>.js` yên ji dubareyê valakirî vedixe û `./i18n/<comp>/` dirêj dike

### Xwendina amûr û guhertoyan

Ji `@webc.site/compile/fs.js` tê xwarin:

- `posNorm(path_str)`: bi awayekî yekgirtî veguherîne rêyên jêrbirara dilop a POSIX
- `realDir(path_str)`: rêya katalogê rast piştî analîza girêdanên sembolîk nûve dike
- `isDir(path_str)`: diyar dike ka rê heye yan na û katalog e
- `sha(input, len = 12, enc = 'base64url')`: kurtahiya qutkirî ya SHA-256 hesab dike
- `csvSplit(li)`: lîsteya parametreyan a bi koma veqetandî parçe dike û dubare û vala jê radike
- `pkgVerRead(dir, fallback = '0.1.0')`: hejmara guhertoyê ji `package.json` a di peldanka armanc de dixwîne

### compileNt

Ji `@webc.site/compile/nt.js` tê xwarin, gotinên `i18n/<ziman>/_.nt` di katalogên diyarkirî de lê dike û bi rêya [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) û [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) wek pakkên zimanî kompîlê dike:

- konfîgurasyona `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` qebûl dike
- bi awayê bingehîn rêzeke ESM û modûlên fonksiyonên tîrêj derdixe; veşartina HTML ya herî sade li gorî pêdiviyê tê bicihkirin; her keteya `manifest` di heman demê de `lang_li` tomar dike
- di rewşa pêşxistinê an moda `demo_only` de, komponentên serbixwe/pakêtên nîşandanê li gorî `<comp_key>/<lang>.js` tên derxistin; di rewşa hilberînê de komponentên sereke li gorî ziman tên komkirin û 12 tîpên pêşîn ên SHA-256 bi base64url wek navê pelê tên bikaranîn; keteyên kêm bi awayê xweber bi zimanê çavkaniyê tên tijekirin û di `diag_li` de tên tomarkirin
- `{ manifest, asset_li, diag_li }` vedigerîne

### checkNt

Ji `@webc.site/compile/nt.js` tê xwarin, pêş-şopandina struktur û gramarê ya statîk çêdike:

- Rêveberiyê qebûl dike `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- Di katalogê her zimane de herî zû yek dosya `_.nt` maf dike, navên kîjan divê li gorî nîşaneyên saf bin û nirx tenê zîncîrkirin an rêza zîncîrkirinan bin, û wergiraniya qulên guherbaran yên [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) piştrast dike

### Skanîkirin û kontrolkirina girêdayîyan

Ji `@webc.site/compile/deps.js` tên werbixin:

- `importScan(code, file_path = 'input.js')`: `import`ên statîk û `import()`ên dînamîk ên literal analîz dike, `{ rel_li, pkg_li }` vedigere; xweber dubareyan radike û protokolên hundirîn ên `node:` û `bun:` filtre dike
- `bareImportFind(out_dir, skip_name = '')`: encamên avakirinê yên `.js` bi awayê rekursîf skan dike û yekem `[rel, pkg_li]` ku hîn jî importeke pakêta npm ya bê rêyê dihewîne vedigere (dema hemû bên rakirin, `null` vedigere)

### Kodên xeletiyê û domander

Ji `@webc.site/compile/const.js` tê xwarin:

- Kodên hejmarî yên xeletiyê: `ERR_NT_NESTED` (1), `ERR_NT_KEY` (2), `ERR_NT_VAR` (3), `ERR_MACRO_ARG` (4), `ERR_KEY_MISSING` (5), `ERR_NT_MULTI` (6), `ERR_NT_EMPTY` (7)
- Sabîtên modê: `MODE_DEV`、`MODE_PROD`、`IDENT_RE`
