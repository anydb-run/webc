# @webc.site/compile

ប្រើ OXC ដើម្បីវិភាគ JS ប្រើ eslint-scope ដើម្បីកំណត់អត្តសញ្ញាណការភ្ជាប់បញ្ចូល ហើយប្រើ MagicString ដើម្បីកែសម្រួលកូដប្រភព និងបង្កើតផែនទីប្រភព។

បំពេញការងារបញ្ចក់សំខាន់ ៣ ចំណុច៖ រៀបចំឡើងវិញការរក្សា `$i18n` ក្នុងម៉ូឌុល ផ្ទៀងផ្ទាត់ និងប្រមូលផ្ដុំពាក្យបក `.nt` ទៅជាកញ្ចប់ភាសាសង្ខេប ពិនិត្យមើលភាពពឹងផ្អែកមើលផ្លូវ និងកញ្ចប់ភាគទាត់ទីបីក្នុងកូដប្រភព។

## ការប្រើប្រាស់

ឧទាហរណ៍យកមកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)៖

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
  ['zh', 'សួស្តី,'],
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

## ចំណែកប្រើប្រាស់

### i18nFile

បញ្ចូលពី `@webc.site/compile`។ ម៉ាស៊ីនបកប្រែកំណត់អត្តសញ្ញាណ `$i18n` ដែលបញ្ចូលតាមផ្លូវធៀបពី `$i18n/_.js` ហើយគាំទ្រឈ្មោះហៅក្រៅសម្រាប់ការបញ្ចូល។ ប៉ារ៉ាម៉ែត្រ ឬអថេរមូលដ្ឋានដែលមានឈ្មោះដូចគ្នានៅក្នុងអនុគមន៍ផ្ទៃក្នុង ត្រូវរក្សាទុកដូចដើម។ ម៉ាក្រូអាចត្រូវបានហៅដោយផ្ទាល់ប៉ុណ្ណោះ ហើយទទួលអនុគមន៍ព្រួញមួយ។ ការប្រគល់ម៉ាក្រូទៅអថេរផ្សេង ការបញ្ចូលអាគុយម៉ង់ជាក់ស្តែងច្រើន ឬការប្រើរចនាសម្ព័ន្ធបំបែក នឹងបង្កឱ្យមាន `ERR_MACRO_ARG`។ ឈ្មោះប៉ារ៉ាម៉ែត្រត្រូវតែមាននៅក្នុងវចនាណុកប្រភព។

- `i18nFile(code, file_path, root, from_lang, options)` មាន `code` ជាកូដប្រភពរបស់ម៉ូឌុល `file_path` ជាផ្លូវពេញលេញរបស់ម៉ូឌុល `root` ជាឌីរ៉ិចទូឫសរបស់សមាសភាគ ហើយ `from_lang` ជាភាសាប្រភព។ `options` រួមមាន `mode`、`manifest` និង `demo_manifest` ដែល `mode` អាចមានតម្លៃ `dev`、`prod` ឬ `comp` រីឯពីរចុងក្រោយគឺជាបញ្ជីដែលបង្កើតដោយ `compileNt`។ បើគ្មានការបញ្ចូលម៉ាក្រូទេ នឹងប្រគល់ត្រឡប់ `undefined` ហើយភាគីហៅរក្សាទុកអត្ថបទដើម។ បន្ទាប់ពីរកឃើញម៉ាក្រូ នឹងប្រគល់ត្រឡប់ `{ code, map }` របៀបសមាសភាគឯករាជ្យ `comp` មិនបង្កើតផែនទីប្រភពទេ `map` មានតម្លៃ `null`។
- ម៉ាស៊ីនបកប្រែស្វែងរកវចនាណុកប្រភពឡើងលើពីម៉ូឌុលបច្ចុប្បន្ន រហូតដល់ `demo/` ឬឌីរ៉ិចទូឫសរបស់គម្រោង។ ម៉ូឌុលចូលរបស់សមាសភាគ និងម៉ូឌុលជំនួយនៅក្នុងឌីរ៉ិចទូក្នុង អនុវត្តតាមច្បាប់ដូចគ្នា។
- ក្នុងរបៀបអភិវឌ្ឍ `dev` វចនាណុកប្រភពត្រូវបានប្រើដោយផ្ទាល់ដើម្បីផ្ទៀងផ្ទាត់ឈ្មោះគន្លឹះ បំបែកតាមឈ្មោះគន្លឹះ ហើយបញ្ចូល `i18nDev` ដោយស្វ័យប្រវត្តិពី `$i18n/dev.js`។ ការធ្វើបច្ចុប្បន្នភាពក្តៅអាចកែសម្រួលលំដាប់បញ្ជីពាក្យបាន។ `devLangCode` បកប្រែតែសមាសភាគ និងភាសាដែលត្រូវបានស្នើសុំប៉ុណ្ណោះ។
- ការហៅត្រឡប់ក្នុងរបៀបផលិត បំបែកតាមសន្ទស្សន៍លេខនៃវចនាណុកប្រភព។ ប្រសិនបើ `copy` មានសន្ទស្សន៍ 0 ហើយ `failed` មានសន្ទស្សន៍ 2 ការហៅត្រឡប់ `(failed, copy) => …` នឹងត្រូវបានបកប្រែទៅជា `({2:failed,0:copy}) => …`។
- របៀបផលិត `prod` បង្កើត `i18nReg` ដោយផ្អែកលើ `manifest` ហើយបង្កើត `i18nDemo` សម្រាប់ការបង្ហាញតាមអ៊ីនធឺណិតដោយផ្អែកលើ `demo_manifest`។ របៀបសមាសភាគឯករាជ្យ `comp` ប្រើ `i18nComp(import.meta.url, …)` ដើម្បីកំណត់ទីតាំងកញ្ចប់ភាសារបស់សមាសភាគខ្លួនឯង។

មុខងារជំនួយសម្រាប់ការកុំប៉ីលភាសាដែលនាំចូលពី `@webc.site/compile/intl/compile.js`៖

- `devLangCode(comp_dir, from_lang, lang)`៖ អានវចនាណុកប្រភពរបស់សមាសភាគ និងបញ្ជីពាក្យសម្រាប់ភាសាដែលបានកំណត់ រួចប្រគល់ត្រឡប់កូដម៉ូឌុលកញ្ចប់ភាសាសម្រាប់របៀបអភិវឌ្ឍ។ ប្រសិនបើភាសាគោលដៅខ្វះ នឹងប្រើភាសាប្រភពជាការត្រឡប់។
- `compRead(dir, from_lang)`៖ អានភាសាទាំងអស់របស់សមាសភាគ ប្រគល់ត្រឡប់ `{ keys, lang_li, fb_li, lang_map }` បើគ្មានវចនាណុកប្រភព នឹងប្រគល់ត្រឡប់ `undefined`។ `keys` គឺជាការផ្គូផ្គងពីឈ្មោះគន្លឹះទៅសន្ទស្សន៍លេខ `lang_map` គឺជាការផ្គូផ្គងពីភាសាទៅវត្ថុវចនាណុក។

### ការចេញផ្សាយសមាសភាគឯករាជ្យ

`webc dl` អានវចនាណុករបស់សមាសភាគនីមួយៗដោយផ្ទាល់ ប្រើឡើងវិញ `compAssets` ដើម្បីបង្កើតកញ្ចប់ភាសា ដោយជៀសវាងការស្កែនដោយរាងកាយ និងការលាយបញ្ជីពាក្យពីឌីរ៉ិចទូក្នុង។

បញ្ចូល `pubCompTransform(code, comp = '', min_css = '', svg_hash_li = [])` ពី `@webc.site/compile/pub.js`។ `code` គឺជាកូដប្រភពរបស់ម៉ូឌុលដែលត្រូវចេញផ្សាយ `comp` គឺជាឈ្មោះសមាសភាគ បើមិនបញ្ចូលទេ នឹងដំណើរការជាប្លុករួម `min_css` គឺជាអត្ថបទរចនាដែលត្រូវបញ្ចូលផ្ទាល់ក្នុងការហៅ `cssLoad` ហើយ `svg_hash_li` គឺជាបញ្ជីហាស SVG រួមដែលត្រូវបញ្ចូលនៅផ្នែកខាងលើរបស់ម៉ូឌុល។ អនុគមន៍នេះប្រគល់ត្រឡប់ខ្សែអក្សរកូដប្រភពដែលបានកែសម្រួល ដោយកែសម្រួលផ្លូវធៀបនៃកំណែទាញយកទៅជាផ្លូវ CDN បញ្ចូល CSS និង SVG រួម ហើយកែសម្រួលការហៅ `i18nComp` ដែលបានបញ្ចូលឱ្យចង្អុមទៅ `./i18n/<comp>/`។

ការកំណត់ស្តង់ដារសកលរបស់សមាសភាគ ត្រូវបានរក្សាទុកក្នុង `default.js` នៅក្នុងឌីរ៉ិចទូដូចគ្នា។ `webc dl` រក្សាទុកកូដប្រភពដែលអាចកែសម្រួលបាន និងប្រមូលអាស្រ័យភាពរបស់វា `webc pub` ចេញផ្សាយចំណុចចូលជា `ឈ្មោះសមាសភាគ.default.js` ហើយកែសម្រួលការបញ្ចូលតាមផ្លូវធៀបទៅ `./_.js` និងសមាសភាគផ្សេងទៀត។

### ឧបករណ៍សម្រាប់ឯកសារ និងប្រភេទ

នាំចូលពី `@webc.site/compile/fs.js`៖

- `posNorm(path_str)`៖ បម្លែងផ្លូវទាំងអស់ទៅជាផ្លូវប្រើស្លាបផ្ដេក POSIX ឱ្យស្របគ្នា ហើយប្រគល់ត្រឡប់ `'.'` ប្រសិនបើខ្សែអក្សរទទេ។
- `realDir(path_str)`៖ កំណត់ផ្លូវឌីរ៉ិចទូពិតប្រាកដបន្ទាប់ពីកែសម្រួល និងបំលែងតំណភ្ជាប់សញ្ញា ប្រសិនបើផ្លូវមិនមានទេ នឹងប្រគល់ត្រឡប់ផ្លូវពេញលេញដែលបានកំណត់។
- `isDir(path_str)`៖ ផ្ទៀងផ្ទាត់ថាផ្លូវមានស្ថិតស្ថេរ និងជាឌីរ៉ិចទូឬអត់។
- `isPathIn(parent, child)`៖ ផ្ទៀងផ្ទាត់ថា `child` ស្ថិតនៅក្នុង `parent` ឬស្មើនឹង `parent` ឬអត់។
- `dirClean(dir)`៖ លុបឌីរ៉ិចទូដោយរាងកាយ រួចបង្កើតឌីរ៉ិចទូទទេឡើងវិញ។
- `fileCopy(src, dst)`៖ បង្កើតឌីរ៉ិចទូឪពុករបស់គោលដៅ រួចចម្លងឯកសារ។
- `sha(input, len = 12, enc = 'base64url')`៖ គណនាសង្ខេប SHA-256 ដែលត្រូវបានកាត់ខ្លី។
- `csvSplit(li = [])`៖ បំបែកបញ្ជីអាគុយម៉ង់ដែលបំណែងដោយកូម៉ា ហើយលុបការដដែល និងតម្លៃទទេចេញ។
- `pkgVerRead(dir, fallback = '0.1.0')`៖ អានលេខកំណែពី `package.json` នៅក្នុងឌីរ៉ិចទូគោលដៅ។

បញ្ចូល `attrEsc(val)`、`htmlEsc(val)` និង `xmlEsc(val)` ពី `@webc.site/compile/escape.js` ដែលប្រើសម្រាប់ការបញ្ចូលសញ្ញាតម្លៃលក្ខណៈ អត្ថបទ HTML និងអត្ថបទ XML រៀងៗខ្លួន។ ទាំងបីបញ្ចូលសញ្ញា `&`、`<`、`>` និង `"` ខណៈពីរចុងក្រោយបញ្ចូលសញ្ញាអប់រត់មួយទៅជា `&#39;` និង `&apos;` រៀងៗខ្លួន។

នាំចូលអនុគមន៍កំណត់ប្រភេទ `isStr(val)`, `isArr(val)`, `isBuf(val)` និង `isObj(val)` ពី `@webc.site/compile/type.js`។ វាត្រឹមត្រូវកំណត់ប្រភេទមូលដ្ឋានតាម constructor ដោយមិនប្រើ `typeof` ឬពិនិត្យឆ្លង realm។

### ឧបករណ៍ស្កែន និង AST

បញ្ចូលពី `@webc.site/compile/scan.js`៖

- `dirSubList(dir)`：ត្រឡប់បញ្ជីឈ្មោះថតរងក្រោមថត ដែលតម្រៀបតាមឈ្មោះ និងមិនរាប់បញ្ចូលធាតុដែលចាប់ផ្តើមដោយចុច។
- `walkFiles(dir, skip_name = '')`：ត្រឡប់ផ្លូវឯកសារទាំងអស់ក្រោមថតដោយវិធីឡើងវិញ អាចរំលងធាតុកម្រិតកំពូលដែលមានឈ្មោះបានកំណត់។
- `compScan(ui_root)`：ស្កេនថតសមាសភាគដែលមាន `_.js` ឬ `_.styl` ហើយត្រឡប់បញ្ជី `{ name, dir, demo_file, kind, has_demo, has_js, has_styl, has_export, has_default, has_i18n }`។
- `langScan(ui_root, extra_dir_li = [], from_lang = 'zh', comp_li = null)`：បញ្ចូលកូដភាសាពីសមាសភាគ និងថតបន្ថែម ហើយត្រឡប់បញ្ជីដែលបានតម្រៀប និងលុបធាតុស្ទួន។ `comp_li` អាចបញ្ជូនលទ្ធផល `compScan` ដែលមានស្រាប់ ដើម្បីប្រើឡើងវិញ។

នាំចូលពី `@webc.site/compile/ast.js`：

- `jsParse(code, file_path = 'input.js', range = false)`៖ ប្រើ oxc ដើម្បី parse ESM ត្រឡប់ AST នៃកម្មវិធី ហើយបោះ `[ERR_MACRO_ARG, file_path, message]` នៅពេលមានកំហុសវាក្យសម្ព័ន្ធ។
- `astVisit(program, handlers)`៖ ធ្វើដំណើរ AST ដោយប្រើ oxc `Visitor` ដោយ `handlers` មានប្រភេទ node ជាកូនសោ។

### compileNt

នាំចូល `compileNt` និង `checkNt` ពី `@webc.site/compile/nt.js`។ បញ្ជីថតត្រូវដាក់នៅប៉ារ៉ាម៉ែត្រទីមួយ។ ការហៅនីមួយៗអានការកំណត់រចនាសម្ព័ន្ធដោយឯករាជ្យ អាច compile ក្នុងពេលតែមួយបាន។

`await compileNt(dir_li, options)` ស្កេនធាតុ `i18n/<ភាសា>/_.nt` នៅក្នុងថតដែលបានបញ្ជាក់ ហើយ compile ទៅជាកញ្ចប់ភាសាតាមរយៈ [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) និង [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)៖

- អាចលុប `options` ចោលបាន។ `cwd` លំនាំដើមយកថតធ្វើការបច្ចុប្បន្ន `from_lang` លំនាំដើមជា `zh` `mode` លំនាំដើមជា `prod` `suffix` លំនាំដើមជា `.js`។
- `accept(dir)` កំណត់ថាតើស្កេនឬមិនស្កេនមុនពេលចូលទៅក្នុងថត។ បើបញ្ជូន `dict_map` វាអាចរក្សាទុកពាក្យានុក្រមដែលបានវិភាគរួចស្របតាមថត ដើម្បីយកមកប្រើឡើងវិញក្នុងដំណើរការ build ដំណាលគ្នា។ គេហទំព័រដាក់ឈ្មោះធនធានតាម byte ចុងក្រោយ ហើយបើកំណត់ `suffix: null` វានឹងរំលងការគណនា hash នៃឈ្មោះឯកសារនៅចន្លោះ។
- លំនាំដើមរំលង demo។ ប្រើ `include_demo: true` ដើម្បីបញ្ចូល demo ឬប្រើ `demo_only: true` ដើម្បី compile តែ demo ប៉ុណ្ណោះ។ ពេល compile តែ demo អនុញ្ញាតឱ្យគ្មានវចនានុក្រម demo ត្រឡប់បញ្ជីទទេ និងបញ្ជីធនធានទទេ។ របៀបផ្សេងទៀតបើរកមិនឃើញវចនានុក្រមប្រភពនឹងបង្ហាញកំហុស។
- បញ្ចេញ ESM module ដោយរួម HTML escape ខាងក្នុងតាមតម្រូវការ។ គ្រប់ item ក្នុង `manifest` រួមមាន component លេខ `id` ការ map ឈ្មោះ key ទៅ index `keys` និងបញ្ជីភាសា `lang_li`។ ពាក្យសុគ្រីរក្សា key ភាសាប្រភពទាំងអស់ រៀបតាមលំដាប់ឯកសារប្រភព។
- `dev` បញ្ចេញ object ឈ្មោះ key តាម component គាំទ្រការបញ្ចូល និងរៀបចំចំណុចឡើងវិញពេល hot update។ `comp` បញ្ចេញ array ដែលអានតាម index សម្រាប់ component ដោយខ្លួនឯង និង demo លើខ្សែ។ ផ្លូវឯកសារទាំងពីរគឺ `<comp_key>/<lang>.js`។
- `prod` បង្រួបមូល array component ចម្បងតាមភាសា និងប្រើ 12 ខ្សែអក្សរដើម SHA-256 base64url ជាឈ្មោះឯកសារ ចំណុចដែលខ្វះបានពេញដោយស្វ័យប្រវត្តិដោយ fallback ភាសាប្រភព ហើយកត់ក្នុង `diag_li`
- ត្រឡប់ `{ manifest, asset_li, diag_li }`

### checkNt

`await checkNt(dir_li, cwd, from_lang)` ពិនិត្យពាក្យសុគ្រី component និង demo។ បើបំពង working directory ប្រើ directory បច្ចុប្បន្ន។ បើបំពងភាសាប្រភព ពិនិត្យភាសាទាំងអស់ បើបញ្ជាស្ទង់ ពិនិត្យតែភាសាសោះ។

- បង្ខំឱ្យ directory ភាសាមួយមួយមានឯកសារ `_.nt` ត្រឹមតែមួយ ឈ្មោះ key ត្រូវត្រឹមត្រូវតាមស្តង់ដារ identifier ហើយតម្លៃមានតែ string ឬ string អារេ ហើយផ្ទៀងផ្ទាត់ភាពត្រឹមត្រូវនៃ slot អថេរ [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)

### ការសែង និងពិនិត្យកម្រិតពាក់ព័ន្ធ

នាំចូលពី `@webc.site/compile/dep_li.js`：

- `specScan(code, file_path)` ត្រឡប់ផ្លូវធៀប ឈ្មោះម៉ូឌុលពេញលេញ សញ្ញាបញ្ជាក់ថាមាន export ឬអត់ និងថាមាន default export ឬអត់។ វាសម្គាល់ static import, re-export ព្រមទាំង dynamic import ដែលប្រើ string ឬ template គ្មាន interpolation។
- `importScan(code, file_path = 'input.js')`៖ វិភាគ `import` ថេរ និង `import()` ឌីណាមិកតំណាងក្ប្បរ ផ្តល់ក្រោយ `{ rel_li, pkg_li }` លុបចuplicat ដោយស្វ័យប្រវត្តិ និងលុបចេញប្រូតូកូលក្នុង `node:` និង `bun:`

នាំចូល `depGraph` និង `depWalk` ពី `@webc.site/compile/source.js`។

```js
const [scan, dependencies] = depGraph(root_li, alias_root, expand)
const dirs = depWalk(entry_dirs, dependencies, check)
```

- `root_li` រាយបញ្ជីថតឫសនៃសមាសភាគក្នុងស្រុក និងខាងក្រៅ។ `alias_root` គឺជាថតដែល `@webc.site/ui/` យោងទៅ។ តំណភ្ជាប់ទន់រក្សាទុកផ្លូវតក្កវិជ្ជានៅក្នុងគម្រោង។
- `scan(file)` វិភាគឯកសារដូចគ្នាតែមួយដងប៉ុណ្ណោះក្នុងការកសាងនីមួយៗ ដោយរក្សាទុកព័ត៌មានយោង និងការនាំចេញ ហើយបញ្ចេញដើមទ្រូងវេយ្យាករណ៍។ `expand(spec, follow)` អាចបន្ថែមឯកសារដែលត្រូវគ្នានឹងម៉ូឌុលនិម្មិត និងឈ្មោះហៅក្រៅរបស់ក្របខណ្ឌ។
- `dependencies(dir, demo = false, entry_li = [])` ស្កេនថត និងចំណុចចូលបន្ថែម ហើយប្រគល់តារាងផ្គូផ្គងពីថតសមាសភាគទៅផ្លូវកណ្ដាល។ តាមលំនាំដើម វាមិនរាប់បញ្ចូលថតបង្ហាញទេ ប៉ុន្តែឯកសារបង្ហាញដែលត្រូវបាននាំចូលយ៉ាងច្បាស់នៅតែត្រូវបានផ្ទៀងផ្ទាត់។
- `depWalk` នៅពេលទៅដល់ថតថ្មីមួយ វាហៅ `check(dir, chain)`។ លទ្ធផលត្រូវបានរៀបតាមលំដាប់ដែលអាស្រ័យផ្អែកនៅមុន។ ការស្កេនគ្របដណ្ដប់លើការនាំចូលស្ថិតស្ថេរ ការនាំចេញបន្ត ការនាំចូលឌីណាមិក ទីតាំងធនធាន ការរចនា និងការបញ្ចូលតំប្លេត។ ការនាំចូលឌីណាមិកដែលមិនមែនជាតម្លៃតាមអក្សរត្រូវតែត្រូវបានសម្គាល់យ៉ាងច្បាស់ថាជាការផ្ទុកនៅពេលដំណើរការ។

### ឧបករណ៍ធនធាន SVG

- `@webc.site/compile/svgDataUrl.js` បង្គាញ export បង្គាញ `svgDataUrl(source)`៖ បង្រួប whitespace និង quote ក្នុង SVG សាមញ្ញ ត្រឡប់ address `data:image/svg+xml,` ដែលអាចសរសេរចូល CSS ផ្ទាល់។ បើមាន text CDATA ឬ quote លាយ រក្សា structure ដើម។
- `@webc.site/compile/svgShare.js` បង្គាញ export បង្គាញ `svgShare(css_map, share)`៖ `css_map` ជា mapping ពី resource key ទៅ CSS text `share(hash, definition, owner_set)` ទទួល hash នៃ shared SVG definition ការ define អថេរ `--w_<hash>` និង collection resource key ជាម្ចាស់។ បើ resource តែមួយប្រើឡើងវិញ រក្សាខាងក្នុង stylesheet របស់វា បើ resource ច្រើន share definition ដូចគ្នា ប្រគល់ទៅ callback ដោះស្រាយ អនុប្បត្តិកាសរសេរឡើងវិញ `css_map` ក្នុងកន្លែង។

### លេខកំហុស និងថេរ

នាំចូលពី `@webc.site/compile/const.js`៖

- លេខកំហុសលេខ៖ `ERR_NT_NESTED` (1) `ERR_NT_KEY` (2) `ERR_NT_VAR` (3) `ERR_MACRO_ARG` (4) `ERR_KEY_MISSING` (5) `ERR_NT_MULTI` (6) `ERR_NT_EMPTY` (7)
- ថេរ mode៖ `MODE_DEV`、`MODE_COMP`、`MODE_PROD`
