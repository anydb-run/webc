# @webc.site/compile

បណ្ណាល័យឧបករណ៍ពេលបញ្ចក់ផ្នែក front-end ផ្អែកលើ [oxc-parser](https://www.npmjs.com/package/oxc-parser) និង [magic-string](https://www.npmjs.com/package/magic-string)។

បំពេញការងារបញ្ចក់សំខាន់ ៣ ចំណុច៖ រៀបចំឡើងវិញការរក្សា `$i18n` ក្នុងម៉ូឌុល ផ្ទៀងផ្ទាត់ និងប្រមូលផ្ដុំពាក្យបក `.nt` ទៅជាកញ្ចប់ភាសាសង្ខេប ពិនិត្យមើលភាពពឹងផ្អែកមើលផ្លូវ និងកញ្ចប់ភាគទាត់ទីបីក្នុងកូដប្រភព។

## ការប្រើប្រាស់

ឧទាហរណ៍យកមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)៖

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

// បម្លែងអនុប្បវេទិកាព្រៀត $i18n ទៅជាការប្រើ index អារេលក់ ហើយបង្កើត source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ចាប់យកផ្លូវម៉ូឌុលមើលផ្លូវ និងឈ្មោះកញ្ចប់ npm ភាគទាត់ទីបីពីកូដប្រភព
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// ផ្ទៀងផ្ទាត់ និងសាងសង់កញ្ចប់ភាសា Web ESM
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ជំរាបសួរ, $[name]\n'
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

## ចំណែកប្រើប្រាស់

### i18nTransform

ចេញពីចំណុចបញ្ចូលដោយឬវេនៃ `@webc.site/compile` សញ្ញាមុខ `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`៖

- ជំនួសការនាំចូល និងការរក្សា `$i18n` ដែលមកពី `@webc.site/i18n` ជា `i18nReg` (ម៉ូដលក់) ឬ `i18nDev` (ម៉ូដអភិវឌ្ឍន៍)
- ផ្ទៀងផ្ទាត់ថាអនុប្បវេទិកាព្រៀតត្រូវតែជា arrow function ហើយប៉ារ៉ាម៉ែតរគ្រប់មែងជាម៉ាកសញ្ញាសុទ្ធ រៀបចំឡើងវិញការយោងប៉ារ៉ាម៉ែតរដែលមិនត្រូវបានបិទបាំងក្នុងខ្សែសង្វាក់ scope ដោយមានសុវត្ថិភាព (គាំទ្រការពង្រីកសម្ភារៈខ្លីនៃវត្ថុ ឧ. `{ hello }` -> `{ hello: _l[0] }`)
- ត្រឡប់ `{ code, map, changed }` ដោយលំហាត់ `$i18n` មិនមាន ត្រឡប់ដូចដើមជា `changed: false`

### ការបម្លែងប្រមូលផ្ដុំម៉ូឌុលឯករាជ្យ

ចេញពីចំណុចបញ្ចូលដោយឬវេនៃ `@webc.site/compile` ដូចគ្នា៖

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')` រៀបចំឡើងវិញ `$i18n(...)` ទៅជាការរក្សា ESM runtime ឯករាជ្យ `i18nComp(import.meta.url, ...)`
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])` រៀបចំឡើងវិញ `cssLoad` និងការនាំចូលមើលផ្លូវ `../` ពីផលិតផលជំហានទី ១ ទៅជាទ្រង់ទម្រង់ root ឈុតប្រមូលផ្ដុំ ញ្ចូត CSS បង្រួម និងការយោង `./svg/<hash>.js` ដកអត្ថិភាព ហើយបង្វិលទិស `./i18n/<comp>/`

### ការអានឧបករណ៍ និងវេរង់

នាំចូលពី `@webc.site/compile/fs.js`៖

- `posNorm(path_str)` បម្លែងឱ្យស្របពាក្យទៅជានាមផ្លូវ POSIX ដងស្ដីមុខ
- `realDir(path_str)` បកស្រាយ និងរៀបចំផ្លូវ directory ពិតបន្ទាប់ពី symlink
- `isDir(path_str)` វិនិច្ឆ័យថាផ្លូវមានទេ និងជា directory ឬទេ
- `sha(input, len = 12, enc = 'base64url')`៖ គណនា digest SHA-256 ដែលកាត់
- `csvSplit(li)`៖ បំបែកបញ្ជីប៉ារ៉ាម៉ែត្រដែលបែងចែកដោយក្ប្បរ លុបចuplicat និងដែលទទេ
- `pkgVerRead(dir, fallback = '0.1.0')`៖ អានលេខវេរង់ពី `package.json` នៅក្នុងថតគោលដៅ

### compileNt

នាំចូលពី `@webc.site/compile/nt.js` ពិនិត្យមើល entry `i18n/<ភាសា>/_.nt` ក្នុង directory កំណត់ និងបញ្ចក់ជាកញ្ចប់ភាសាតាមរយៈ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) និង [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)៖

- ទទួលការកំណត់ `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }`
- បញ្ចេញបង្រៀន ESM និងម៉ូឌុលអនុពហ៌នសញ្ញាព្រួញជា default export កន្សាល HTML escape ខ្ចីបំផុតតាមតម្រូវការ។ រាល់ធាណ្ឌ `manifest` កត់ត្រា `lang_li` ផងដែរ
- កាល dev ឬរបៀប `demo_only` បញ្ចេញមុខងារ/កញ្ចប់បង្ហាញឯករាជ្យតាម `<comp_key>/<lang>.js`។ កាល prod បញ្ច្រក់មុខងារប្រធានតាមភាសា ប្រើ SHA-256 ១២ ខ្ទង់ទីមុខ base64url ជាឈ្មោះឯកសារ ពាក្យដែលខ្វះប្រើភាសាដើមជំនួសដោយស្វ័យប្រវត្តិ និងកត់ត្រាចូល `diag_li`
- ត្រឡប់ `{ manifest, asset_li, diag_li }`

### checkNt

នាំចូលពី `@webc.site/compile/nt.js` ដំណើរការពិនិត្យមុនរចនាសម្ព័ន្ធផ្ទៀងផ្ទាត់ និង syntax៖

- ទទួលការកំណត់ `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }`
- បង្ខំឱ្យ directory ភាសាមួយមួយមានឯកសារ `_.nt` ត្រឹមតែមួយ ឈ្មោះ key ត្រូវត្រឹមត្រូវតាមស្តង់ដារ identifier ហើយតម្លៃមានតែ string ឬ string អារេ ហើយផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវនៃ slot អថេរ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### ការសែង និងពិនិត្យកម្រិតពាក់ព័ន្ធ

បញ្ចូលពី `@webc.site/compile/deps.js`៖

- `importScan(code, file_path = 'input.js')`៖ វិភាគ `import` ថេរ និង `import()` ឌីណាមិកតំណាងក្ប្បរ ផ្តល់ក្រោយ `{ rel_li, pkg_li }` លុបចuplicat ដោយស្វ័យប្រវត្តិ និងលុបចេញប្រូតូកូលក្នុង `node:` និង `bun:`
- `bareImportFind(out_dir, skip_name = '')`៖ សែងជារង្វង់ផល build `.js` ផ្តល់ក្រោយ `[rel, pkg_li]` ទីមួយដែលនៅមានការបញ្ចូលកញ្ចប់ npm ឆ្លង (ពេលលុបចេញគ្រប់ ផ្តល់ក្រោយ `null`)

### លេខកំហុស និងថេរ

នាំចូលពី `@webc.site/compile/const.js`៖

- លេខកំហុសលេខ៖ `ERR_NT_NESTED` (1) `ERR_NT_KEY` (2) `ERR_NT_VAR` (3) `ERR_MACRO_ARG` (4) `ERR_KEY_MISSING` (5) `ERR_NT_MULTI` (6) `ERR_NT_EMPTY` (7)
- ថេររបៀប៖ `MODE_DEV`、`MODE_PROD`、`IDENT_RE`
