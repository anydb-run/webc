# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) ۋە [magic-string](https://www.npmjs.com/package/magic-string) غا ئاساسلانغان ئالدىنقى قىسىم مۇرەككەپلەشتۈرۈش مەزگىلى قورال كىتابخانىسى.

ئۈچ ئاساسلىق مۇرەككەپلەشتۈرۈش ۋەزىپىسىنى تاماملايدۇ: تەركىبلەر ئىچىدىكى `$i18n` چاقىرىقلىرىنى قايتا يېزىش، `.nt` تەرجىمە ئەزالىرىنى تەكشۈرۈپ سىخ تىل بوغچىسى قىلىپ يىغىش، شۇنداقلا مەنبە كودىدىكى نىسپىي ۋە ئۈچىنچى تەرەپ بوغچا بېقىنىشلىرىنى تەكشۈرۈش.

## ئىشلىتىش

كۆرگەزمە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) دىن ئېلىندى:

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

// $i18n قايتىش ئىقتىدارىنى ئىشلەپچىقىرىش ھالىتىدىكى تىزىلىم ئىندېكسىغا ئېرىشىشكە ئۆزگەرتىپ، source map ھاسىل قىلىش
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// مەنبە كودىدىكى نىسپىي مودۇل يوللىرى ۋە ئۈچىنچى تەرەپ npm بوغچا ناملىرىنى ئايرىپ چىقىرىش
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM تىل بوغچىسىنى تەكشۈرۈپ قۇرۇش
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: ساڵام،$[name]\n'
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

## ئارايۈز

### i18nTransform

`@webc.site/compile` نىڭ كۆڭۈلدىكى كىرىش نۇقتىسىدىن ئېكسپورت قىلىنىدۇ، ئىمزا `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` دىن كىرگۈزۈلگەن `$i18n` نى ۋە ئۇنىڭ چاقىرىقلىرىنى `i18nReg` (ئىشلەپچىقىرىش ھالىتى) ياكى `i18nDev` (ئىجادىيەت ھالىتى) بىلەن ئالماشتۇرۇش
- قايتىش ئىقتىدارىنىڭ چوقۇم ئوق ئىقتىدارى بولۇشى ۋە شەكىللىك ئۆزگەرگۈچىلىرىنىڭ ھەممىسى ساپ ئىدېنتىفىكاتور بولۇشىنى تەكشۈرۈش، شۇنداقلا دائىرە زەنجىرى ئىچىدە توسۇلۇپ قالمىغان پارامېتىر ئىستىنادلىرىنى بىخەتەر ھالدا قايتا يېزىش (`{ hello }` -> `{ hello: _l[0] }` قاتارلىق ئوبيېكت قىسقىچە خاسلىق كېڭەيتىلىشىنى قوللايدۇ)
- `{ code, map, changed }` قايتۇرىدۇ؛ `$i18n` غا مۇناسىۋەتلىك ئۆزگەرتىش بولمىسا، ئەسلى ھالەتتە `changed: false` قايتۇرىدۇ

### مۇستەقىل تەركىبلەرنى يىغىپ ئۆزگەرتىش

يەنىلا `@webc.site/compile` نىڭ كۆڭۈلدىكى كىرىش نۇقتىسىدىن ئېكسپورت قىلىنىدۇ:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` نى مۇستەقىل ESM مەزگىل ئىجرا قىلىش ئۇسۇلى بولغان `i18nComp(import.meta.url, ...)` غا قايتا يېزىش
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: بىرىنچى باسقۇچتىكى ناتىجىدىكى `cssLoad` ۋە `../` نىسپىي كىرگۈزۈشلەرنى تارقىتىش يىلتىز قۇرۇلمىسىغا ئۆزگەرتىش، سىقىلغان CSS نى قوشۇش، تەكرارلانغان `./svg/<hash>.js` ئىستىنادلىرىنى بىر تەرەپ قىلىش ۋە `./i18n/<comp>/` نى قايتا يۆنىلىشكە ئۆزگەرتىش

### قوراللار ۋە نۇسخىلارنى ئوقۇش

`@webc.site/compile/fs.js` دىن كىرگۈزۈلىدۇ:

- `posNorm(path_str)`: يولنى POSIX ئالدى سىزىق ستىلىغا بىرلەشتۈرۈش
- `realDir(path_str)`: سىمۋوللۇق ئۇلانمىلارنى نورماللاشتۇرۇپ، ھەقىقىي مودۇل يولىنى ھېسابلاش
- `isDir(path_str)`: يولنىڭ مەۋجۇت بولۇپ، مودۇل ئىكەنلىكىنى تەكشۈرۈش
- `sha(input, len = 12, enc = 'base64url')`：قىسقارتىلغان SHA-256 خۇلاسىسىنى ھېسابلاش
- `csvSplit(li)`：بەلگە ئايرىلغان پارامېتىرلار تىزىملىكىنى بۆلۈپ، تەكرارلارنى ۋە بوشلارنى تاشلاش
- `pkgVerRead(dir, fallback = '0.1.0')`：نىشان قىسقۇچىدىكى `package.json` نۇسخا نومۇرىنى ئوقۇش

### compileNt

`@webc.site/compile/nt.js` دىن كىرگۈزۈلىدۇ؛ بەلگىلەنگەن مودۇل ئىچىدىكى `i18n/<تىل>/_.nt` ئەزالىرىنى تەكشۈرۈپ، [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) ۋە [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ئارقىلىق تىل بوغچىسىغا مۇرەككەپلەشتۈرىدۇ:

- `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` كونفىگۇراتسىيەسىنى قوبۇل قىلىش
- كۆڭۈلدىكى چىقىرىش ESM ماسسىۋى ۋە ئوق-ئوقچىلىق فۇنكسىيە مودۇلى بولۇپ، زۆرۈر بولغاندا ئىچكى سىستېمىدا ئاددىي HTML ئېسكېپلاشنى قوشۇش؛ ھەر بىر `manifest` بېندىدا شۇنىڭ بىلەن بىللە `lang_li` مۇ خاتىرلىنىدۇ
- تەرەققىيات ھالىتى ياكى `demo_only` ھالىتىدە `<comp_key>/<lang>.js` شەكلىدە مۇستەقىل كومپونېنت/كۆرگەزمە پاكېتى چىقىرىلىدۇ؛ ئىشلەپچىقىرىش ھالىتىدە تىللار بويىچە ئاساسىي كومپونېنتلار خۇلاسىلىنىدۇ ۋە SHA-256 نىڭ ئالدىنقى 12 بەلگىلىك base64url نومۇرى ھۆججەت ئىسمى قىلىپ ئىشلىتىلىدۇ؛ يوق بېندلار ئاپتوماتىك ھالدا ئەسلى تىلدىكى قىممەت بىلەن تولدۇرۇلۇپ، `diag_li` غا خاتىرلىنىدۇ
- `{ manifest, asset_li, diag_li }` قايتۇرىدۇ

### checkNt

`@webc.site/compile/nt.js` دىن كىرگۈزۈلىدۇ، تۇراقلىق قۇرۇلما ۋە گرامماتىكا ئالدىن تەكشۈرۈشىنى ئىجرا قىلىدۇ:

- `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` تەڭشەكلىرىنى قوبۇل قىلىدۇ
- ھەر بىر تىل مودۇلى ئىچىدە ئەڭ كۆپ بولغاندا بىرلا `_.nt` ھۆججىتى بولۇشى، ئاچقۇچ ناملىرىنىڭ ئىدېنتىفىكاتور قائىدىسىگە ئۇيغۇن كېلىشى ۋە قىممەتلىرىنىڭ پەقەت سۆز ياكى سۆز تىزىلىمى بولۇشىنى مەجبۇرىي تەكشۈرۈش، شۇنداقلا [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) ئۆزگەرگۈچى ئورۇنلىرىنىڭ قانۇنلۇقلۇقىنى تەكشۈرۈش

### تايانچلىقلارنى تەكشۈرۈش ۋە سەلەستى قىلىش

`@webc.site/compile/deps.js` دىن كىرگۈزۈش:

- `importScan(code, file_path = 'input.js')`：ستاتىك `import` ۋە ھەرپلىك دىنامىكىلىق `import()` نى تەھلىل قىلىپ، `{ rel_li, pkg_li }` نى قايتۇرىدۇ؛ ئاپتوماتىك ھالدا تەكرارلارنى ئايرىپ، `node:` ۋە `bun:` ئىچكى پروتوكوللىرىنى سۈزۈپ تاشلايدۇ
- `bareImportFind(out_dir, skip_name = '')`：قۇرۇلغان ناتىجىدىكى `.js` ھۆججەتلىرىنى قايتا-قايتا سۈرۈپ تەكشۈرۈپ، يەنىلا يالىڭاچ npm پاكېتىنى كىرگۈزگەن تۇنجى `[rel, pkg_li]` نى قايتۇرىدۇ (ھەممىسى يوقىتىلغاندا `null` قايتۇرىدۇ)

### خاتالىق كودلىرى ۋە تۇراقلىق قىممەتلەر

`@webc.site/compile/const.js` دىن كىرگۈزۈلىدۇ:

- سانلىق خاتالىق كودلىرى: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- مودا مۇقىم قىممەتلىرى: `MODE_DEV`، `MODE_PROD`، `IDENT_RE`
