# @webc.site/compile

[oxc-parser](https://www.npmjs.com/package/oxc-parser) اور [magic-string](https://www.npmjs.com/package/magic-string) پر مبنی فرینٹ اینڈ کائلڈ ٹائم ٹول لائبریری۔

تین بنیادی کائلڈیشن کی کامیابی: کمپوننٹس کے اندر `$i18n` کالز کی ری رائیٹنگ، `.nt` ترجمہ انٹریز کی تصدیق اور کامپیکٹ لینگویج پیک میں پیکنگ، سورس کوڈ کے ریلیٹیو اور تھرڈ پارٹی پیک ڈپینڈنسیز کی اسکیننگ۔

## استعمال

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) سے ڈیمو:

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

// $i18n کال بیک فنکشن کو پروڈکشن موڈ میں اری انڈیکس ایکسیس میں تبدیل کرتا ہے اور source map پیدا کرتا ہے
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// سورس کوڈ کے ریلیٹیو ماڈول پاتھز اور تھرڈ پارٹی npm پیک نامز کو نکالتا ہے
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// Web ESM اور Lynx JSON لینگویج پیک کی تصدیق اور علیحدہ تعمیر
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: سلام علیکم،$[name]\n'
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

## انٹرفیس

### i18nTransform

`@webc.site/compile` کے ڈیفالٹ انٹری سے ایکسپورٹڈ، سائنچر `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)`:

- `@webc.site/i18n` سے آنے والی `$i18n` امپورٹس اور کالز کو `i18nReg` (پروڈکشن موڈ) یا `i18nDev` (ڈیولپمنٹ موڈ) سے تبدیل کرتا ہے
- تصدیق کرتا ہے کہ کال بیک ضرور رائیو فنکشن ہو اور تمام فارمیٹیک پیرامیٹرز خالص آئیڈینٹیفائر ہوں، اسکوپ چین کے اندر محفوظ طریقے سے نہ چھپے ہوئے پیرامیٹر ریفرنسز کو ری رائٹ کرتا ہے (آبجیکٹ شیرٹ ہینڈیڈ پراپرٹی ایکسپینشن جیسے `{ hello }` -> `{ hello: _l[0] }` سپورٹڈ)
- `{ code, map, changed }` واپس کرتا ہے؛ `$i18n` شامل نہ ہو تو `changed: false` کے ساتھ جیسا ہے ویسا واپس کرتا ہے

### آزاد کمپوننٹ پیکنگ ٹرانسفارمیشن

اسی طرح `@webc.site/compile` کے ڈیفالٹ انٹری سے ایکسپورٹڈ:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: `$i18n(...)` کو آزاد ESM رن ٹائم کال `i18nComp(import.meta.url, ...)` میں ری رائٹ کرتا ہے
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: پہلے مرحلے کی پیداوار میں `cssLoad` اور `../` ریلیٹیو امپورٹس کو پبلش روٹ ڈائریکٹری اسٹرکچر میں ری رائٹ کرتا ہے، کمپریسڈ CSS اور ڈیپلیکیٹ فری `./svg/<hash>.js` ریفرنسز انجیکٹ کرتا ہے اور `./i18n/<comp>/` کو ری ڈائریکٹ کرتا ہے

### فائل پاتھ ٹولز

`@webc.site/compile/fs.js` سے امپورٹڈ:

- `posNorm(path_str)`: یونی فارم POSIX فاروڈ سلش پاتھ میں تبدیل کرتا ہے
- `realDir(path_str)`: سیملک حل کرنے کے بعد حقیقی ڈائریکٹری پاتھ کی نارملائزڈ پرتشخیص
- `isDir(path_str)`: فیصلہ کرتا ہے کہ پاتھ موجود ہے اور ڈائریکٹری ہے یا نہیں

### compileNt

`@webc.site/compile/nt.js` سے امپورٹڈ، مقررہ ڈائریکٹری کے تحت `i18n/<زبان>/_.nt` انٹریز کو اسکین کرتا ہے اور [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) اور [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) کے ذریعے لینگویج پیک میں کائلڈ کرتا ہے:

- کنفیگیشن `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` قبول کرتا ہے
- `target: 'web'` (ڈیفالٹ ایکسپورٹ ESM اری اور رائیو فنکشن ماڈیولز آؤٹ پٹ، ضرورت کے مطابق منیمم HTML ایسکیپنگ بائی این) اور `target: 'lynx'` (کامپیکٹ JSON پِیسنز اری آؤٹ پٹ) سپورٹڈ
- ڈیولپمنٹ موڈ میں `<comp_key>/<lang>.js` کے طور پر اکیلا کمپوننٹ پیک آؤٹ پٹ؛ پروڈکشن موڈ میں زبان کے لحاظ سے تمام کمپوننٹس کو مجموعہ کرتا ہے اور SHA-256 کے پہلے 12 ہجوں base64url کو فائل نام کے طور پر استعمال کرتا ہے، غایب انٹریز خودکار طور پر سرِ زبان بیک فِل سے پُر ہوتی ہیں اور `diag_li` میں ریکارڈ ہوتی ہیں
- `{ manifest, asset_li, diag_li }` واپس کرتا ہے

### checkNt

`@webc.site/compile/nt.js` سے امپورٹڈ، اسٹیک اسٹرکچر اور سنگکٹکس پری چیک چلاتا ہے:

- کنفیگیشن `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` قبول کرتا ہے
- ہر زبان کی ڈائریکٹری میں زیادہ سے زیادہ ایک ہی `_.nt` فائل کی اجازت، کیز نامز آئیڈینٹیفائر کنوینشن کے مطابق ہوں اور ویلیوز صرف اسٹرنگ یا اسٹرنگ اری ہو، اور [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) متغیر سلاٹ ویلیڈٹی کی تصدیق

### importScan

`@webc.site/compile/deps.js` سے امپورٹڈ، `importScan(code, file_path = 'input.js')` اسٹیک `import` اور لیٹرل ڈائنامک `import()` کو پارس کرتا ہے:

- `{ rel_li, pkg_li }` واپس کرتا ہے، خودکار ڈیپلیکیٹیم اور `node:` اور `bun:` بلٹ ان پروٹوکولز کو فلٹر کرتا ہے، `webc add` کے لیے کمپوننٹ ڈپینڈنسی ریکرسیو پیرسنگ اور پیک نام جمع کے لیے

### ایرر کوڈز اور کونسٹنٹس

`@webc.site/compile/const.js` سے امپورٹڈ:

- نمبری ایرر کوڈز: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- موڈ اور ٹارگٹ کونسٹنٹس: `MODE_DEV`، `MODE_PROD`، `TARGET_WEB`، `TARGET_LYNX`، `IDENT_RE`
