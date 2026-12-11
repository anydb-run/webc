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
  "import { $txt } from '../dom/_.js'\n" +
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

// ویب ESM زبان پیک کی تصدیق اور تیاری کریں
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

### ٹولز اور ورژن پڑھنا

`@webc.site/compile/fs.js` سے امپورٹڈ:

- `posNorm(path_str)`: یونی فارم POSIX فاروڈ سلش پاتھ میں تبدیل کرتا ہے
- `realDir(path_str)`: سیملک حل کرنے کے بعد حقیقی ڈائریکٹری پاتھ کی نارملائزڈ پرتشخیص
- `isDir(path_str)`: فیصلہ کرتا ہے کہ پاتھ موجود ہے اور ڈائریکٹری ہے یا نہیں
- `sha(input, len = 12, enc = 'base64url')`：مختصر کردہ SHA-256 ڈائجسٹ کا حساب لگاتا ہے
- `csvSplit(li)`：کوما سے جدا شدہ پیرا میٹرز کی فہرست کو الگ کرتا ہے، ڈوپلیکیٹ اور خالی اندراجات ہٹاتا ہے
- `pkgVerRead(dir, fallback = '0.1.0')`：مقررہ ڈائریکٹری میں `package.json` کا ورژن نمبر پڑھتا ہے

### compileNt

`@webc.site/compile/nt.js` سے امپورٹڈ، مقررہ ڈائریکٹری کے تحت `i18n/<زبان>/_.nt` انٹریز کو اسکین کرتا ہے اور [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) اور [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) کے ذریعے لینگویج پیک میں کائلڈ کرتا ہے:

- کونفیگریشن `{ dir_li, cwd, from_lang = 'zh', mode = 'prod', suffix = '.js', include_demo = false, demo_only = false, allow_empty = false }` قبول کرتا ہے
- ڈیفالٹ ایکسپورٹ ESM ایریز اور ایرو فنکشن ماڈیولز آؤٹ پٹ کرتا ہے؛ ضرورت کے مطابق انتہائی مختصر HTML اسکیپنگ شامل کرتا ہے؛ ہر `manifest` اندراج میں `lang_li` بھی درج ہوتا ہے
- ڈویلپمنٹ حالت یا `demo_only` موڈ میں `<comp_key>/<lang>.js` کے مطابق الگ کمپوننٹ/ڈیمو پیکجز آؤٹ پٹ کرتا ہے؛ پروڈکشن حالت میں زبان کے لحاظ سے مرکزی کمپوننٹس یکجا کرتا ہے اور SHA-256 کے پہلے 12 حروف کو base64url میں بدلتے ہوئے فائل نام کے طور پر استعمال کرتا ہے؛ غائب اندراجات کے لیے خودکار طور پر ماخذ زبان کا فالبیک استعمال کرکے `diag_li` میں درج کرتا ہے
- `{ manifest, asset_li, diag_li }` واپس کرتا ہے

### checkNt

`@webc.site/compile/nt.js` سے امپورٹڈ، اسٹیک اسٹرکچر اور سنگکٹکس پری چیک چلاتا ہے:

- کنفیگیشن `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` قبول کرتا ہے
- ہر زبان کی ڈائریکٹری میں زیادہ سے زیادہ ایک ہی `_.nt` فائل کی اجازت، کیز نامز آئیڈینٹیفائر کنوینشن کے مطابق ہوں اور ویلیوز صرف اسٹرنگ یا اسٹرنگ اری ہو، اور [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) متغیر سلاٹ ویلیڈٹی کی تصدیق

### انحصارات کی اسکیننگ اور جانچ

`@webc.site/compile/deps.js` سے امپورٹ:

- `importScan(code, file_path = 'input.js')`：سٹیٹک `import` اور لٹرل ڈائنامک `import()` کو پارس کرتا ہے، `{ rel_li, pkg_li }` واپس کرتا ہے، خودکار طور پر ڈوپلیکیٹ ہٹاتا ہے اور `node:` اور `bun:` کے بلٹ اِن پروٹوکولز کو فلٹر کرتا ہے
- `bareImportFind(out_dir, skip_name = '')`：تعمیر شدہ آؤٹ پٹ کے `.js` فائلز کو ریکورسیو اسکین کرتا ہے، پہلے ایسے `[rel, pkg_li]` واپس کرتا ہے جس میں اب بھی نکیے npm پیکج کے امپورٹس موجود ہوں (تمام ختم ہونے پر `null` واپس کرتا ہے)

### ایرر کوڈز اور کونسٹنٹس

`@webc.site/compile/const.js` سے امپورٹڈ:

- نمبری ایرر کوڈز: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- موڈ مستقلات: `MODE_DEV`، `MODE_PROD`، `IDENT_RE`
