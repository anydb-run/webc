# @webc.site/compile

کتێبخانەی ئامرازی کۆمپایلکردنی پێش-پەڕین، کە بنەمای [oxc-parser](https://www.npmjs.com/package/oxc-parser) و [magic-string](https://www.npmjs.com/package/magic-string)ە.

سێ ئەرکی سەرەکیی کۆمپایلکردن تەواو دەکات: نووسینەوەی ڕاوتی `$i18n` ناو کۆمپۆنەکان، ڕوانین و پەیکەرکردنی ڕەتەکانی وەرگێڕانی `.nt` بۆ کتێبی زمانیی توند، و وردەکردنی نێوەڕۆی سەرچاوە بۆ پەیوەندیی سەرەدا و باگەکانی سێیەم لایەن.

## بەکارهێنان

نموونە لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js)ەوە:

```js
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { i18nTransform } from '@webc.site/compile'
import { importScan } from '@webc.site/compile/deps.js'
import { checkNt, compileNt } from '@webc.site/compile/nt.js'

const SRC =
  "import { $i18n } from '@webc.site/i18n'\n" +
  "import { $txt } from '@webc.site/web'\n" +
  "import helper from './helper.js'\n\n" +
  'export default (el, name) =>\n' +
  '  $i18n((hello) => {\n' +
  '    $txt(el, hello(name) + helper())\n' +
  '  })\n'

// فەنکشنی گەڕانەوەی `$i18n` بۆ ڕێگای ژمارەی یەکەی ئارای دۆخی بەرهەمهێنان دەگۆڕێت و source map دروست دەکات
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// ڕێڕەوی مۆدیوڵە سەرەداکانی نێوەڕۆی سەرچاوە و ناوە باگەکانی npm ی سێیەم لایەن دەردەخات
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// ڕوانین و دروستکردنی جیاواز لە کتێبی زمانیی Web ESM و Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: سڵاو،$[name]\n'
  )
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/en/_.nt'),
    'hello: Hello, $[name]\n'
  )

  await checkNt({ dir_li: ['ui'], cwd: work_dir, from_lang: 'zh' })
  const web_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'web'
    }),
    lynx_res = await compileNt({
      dir_li: ['ui'],
      cwd: work_dir,
      from_lang: 'zh',
      target: 'lynx'
    })

  console.log(
    'web assets:',
    web_res.asset_li.map((a) => a.filename)
  )
  console.log(
    'lynx assets:',
    lynx_res.asset_li.map((a) => a.filename)
  )
} finally {
  rmSync(work_dir, { recursive: true, force: true })
}
```

## ڕووکار

### i18nTransform

لە نقۆتی بنەڕەتی `@webc.site/compile`ەوە دەردەچێت، ڕووکار `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- ڕاوتی هاتن و ڕاوتی کردنی `$i18n` لە `@webc.site/i18n` بۆ `i18nReg` (دۆخی بەرهەمهێنان) یان `i18nDev` (دۆخی پەرەپێدان) دەگۆڕێت
- ڕوانینی فەنکشنی گەڕانەوە دەکات کە دەبێت فەنکشنی تیرە بێت و هەموو پارامەتەرەکان ڕوونکاری ڕاستەقینە بن، ڕێگای ڕێکخستنی ڕێوی پارامەتەرەکانی نەشاردراوە ناو زنجیرەی ڕووی بە بێ کێشە دەگۆڕێت (پشتگیری ڕوونکردنەوەی ڕووی سەرکەوتنی مۆلیکولە وەک `{ hello }` -> `{ hello: _l[0] }`)
- گەڕاندنی `{ code, map, changed }` دەگەڕێنێتەوە؛ ئەگەر `$i18n` تێکەڵ نەبێت، `changed: false` بە هەمان شێوە دەگەڕێنێتەوە

### گۆڕینی پەیکەرکردنی کۆمپۆنی سەربەخۆ

هەمان ڕووکار لە نقۆتی بنەڕەتی `@webc.site/compile`ەوە دەردەچێت:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: ڕاوتی `$i18n(...)` بۆ ڕاوتی ڕوونی ESM ی سەربەخۆ `i18nComp(import.meta.url, ...)` دەگۆڕێت
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: ڕێگای `cssLoad` و ڕاوتی سەرەدا `../` لە دەرکردنەکانی یەکەم هەنگاو بۆ پەیکەری نقۆتی بنەڕەتی بڵاوکردنەوە دەگۆڕێت، CSS ی پچڕکراو و ڕێوی `./svg/<hash>.js` ی بێ دووکەم دەخزێنێتەوە و `./i18n/<comp>/` ناوس دەکات

### ئامرازە ڕێڕەوی فایڵ

لە `@webc.site/compile/fs.js`ەوە دەهێنرێت:

- `posNorm(path_str)`: گۆڕینەوەی یەکگرتوو بۆ ڕێڕەوی POSIX ی ڕەسەن
- `realDir(path_str)`: ڕێڕەوی ڕاستەقینەی ڕووکارە بنەڕەتییەکان دوای ڕەوانکردنی بەستەری ڕوون
- `isDir(path_str)`: ڕوانینی ئەوەی ڕێڕەو بووین و ڕووکارە بێت

### compileNt

لە `@webc.site/compile/nt.js`ەوە دەهێنرێت، ڕەتەکانی `i18n/<زمان>/_.nt` ناو ڕووکارەکانی دیاریکراو دەردەخات و بە [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) و [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) بۆ کتێبی زمان دەکات:

- ڕوونکردنەوەی `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` وەردەگرێت
- پشتگیری `target: 'web'` (دەرکردنی ئارای بنەڕەتی ESM و فەنکشنی تیرە، بە کەمترین ڕوونکردنەوەی HTML ی ناو) و `target: 'lynx'` (دەرکردنی ئارای پارچەکانی JSON ی توند) دەکات
- دۆخی پەرەپێدان بە پەیکەری `<comp_key>/<lang>.js` بۆ هەر کۆمپۆنێک تیا دەدات؛ دۆخی بەرهەمهێنان هەموو کۆمپۆنەکان بە زمان کۆ دەکاتەوە و 12 ژمارەی یەکەمی SHA-256 ی base64url وەک ناوی فایڵ بەکاردەهێنێت، ڕەتەکانی نەبوو بە شێوەی ئۆتۆماتیکی بە زمانە سەرەکی ڕەوان دەکرێن و ناو `diag_li` تۆمار دەکرێن
- گەڕاندنی `{ manifest, asset_li, diag_li }` دەگەڕێنێتەوە

### checkNt

لە `@webc.site/compile/nt.js`ەوە دەهێنرێت، ڕوانینی پێش-ڕووی پەیکەر و ڕوونکاری دەکات:

- ڕوونکردنەوەی `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` وەردەگرێت
- ڕوونکردنەوەی ئەوەی ناو هەر ڕووکارێکی زمان تەنیا یەک فایلی `_.nt` هەبێت، ناوە ڕوونکارەکان ڕوونبن و ڕووکار تەنیا ڕووکار یان ئارای ڕوونکارەکان بن، و ڕوونکردنەوەی ڕەوانی ڕوونکارەکانی [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) دەکات

### importScan

لە `@webc.site/compile/deps.js`ەوە دەهێنرێت، `importScan(code, file_path = 'input.js')` ڕاوتی ڕوونکاری `import` و ڕاوتی داینامیکیی ڕوونکراو `import()` دەشکێنێت:

- گەڕاندنی `{ rel_li, pkg_li }` دەگەڕێنێتەوە، بە شێوەی ئۆتۆماتیکی دووکەمیی دەردەخات و ڕووی ڕەوتە بنەڕەتییەکانی `node:` و `bun:` دەردەخات، بۆ ڕەوانکردنی پەیوەندیی کۆمپۆنەکان و کۆکردنەوەی ناوە باگەکانی `webc add` بەکاردێت

### کۆدی هەڵە و ڕوونکارەکان

لە `@webc.site/compile/const.js`ەوە دەهێنرێت:

- کۆدی هەڵە ژمارەیی: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- ڕوونکارەکانی دۆخ و ڕووی: `MODE_DEV`، `MODE_PROD`، `TARGET_WEB`، `TARGET_LYNX`، `IDENT_RE`
