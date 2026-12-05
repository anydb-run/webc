# @webc.site/compile

کتابخانه‌ای برای ابزارهای کامپایل در زمان پیش‌پردازش فرانت‌اند که بر پایهٔ [oxc-parser](https://www.npmjs.com/package/oxc-parser) و [magic-string](https://www.npmjs.com/package/magic-string) ساخته شده است.

سه وظیفهٔ اصلی کامپایل را انجام می‌دهد: بازنویسی فراخوانی‌های `$i18n` درون مؤلفه‌ها، اعتبارسنجی و بسته‌بندی ورودی‌های ترجمهٔ `.nt` به بستهٔ زبانی فشرده، و اسکن وابستگی‌های پکیج‌های نسبی و شخص‌ثالث در کد منبع.

## استفاده

نمونهٔ نمایشی از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/compile/examples/basic.js) گرفته شده است:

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

// تبدیل تابع بازگشتی `$i18n` به دسترسی با نمایهٔ آرایه‌ای در حالت تولید و ایجاد source map
const transformed = i18nTransform(
  SRC,
  'ui/Demo/_.js',
  'ui/Demo',
  { hello: 0 },
  true,
  0
)
console.log('transformed:', transformed.changed)

// استخراج مسیرهای ماژول نسبی و نام پکیج‌های npm شخص‌ثالث از کد منبع
const scanned = importScan(SRC, 'ui/Demo/_.js')
console.log('deps:', scanned)

// اعتبارسنجی و ساخت جداگانهٔ بسته‌های زبانی Web ESM و Lynx JSON
const work_dir = mkdtempSync(join(tmpdir(), 'webc-compile-ex-'))
try {
  mkdirSync(join(work_dir, 'ui/Demo/i18n/zh'), { recursive: true })
  mkdirSync(join(work_dir, 'ui/Demo/i18n/en'), { recursive: true })
  writeFileSync(
    join(work_dir, 'ui/Demo/i18n/zh/_.nt'),
    'hello: سلام، $[name]\n'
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

## رابط‌ها

### i18nTransform

از نقطهٔ ورود پیش‌فرض `@webc.site/compile` صادر می‌شوند و امضای آن‌ها به‌صورت `i18nTransform(code, file_path, comp_key, key_map, is_prod = false, comp_id = 0)` است:

- واردات و فراخوانی‌های `$i18n` حاصل از `@webc.site/i18n` را با `i18nReg` (حالت تولید) یا `i18nDev` (حالت توسعه) جایگزین می‌کند.
- بررسی می‌کند که تابع بازگشتی حتماً یک تابع arrow باشد و تمام پارامترهای آن تنها شناسه‌های خالص باشند؛ همچنین مراجعات پارامترهایی را که پوشیده نشده‌اند، درون زنجیرهٔ دامنه به‌شکلی امن بازنویسی می‌کند (از ویژگی اختصاری گسترش ویژگی‌های شیء مانند `{ hello }` -> `{ hello: _l[0] }` پشتیبانی می‌کند).
- مقدار `{ code, map, changed }` را برمی‌گرداند؛ اگر هیچ موردی متعلق به `$i18n` وجود نداشته باشد، `changed: false` را به‌صورت اصلی برمی‌گرداند.

### تبدیل و بسته‌بندی مؤلفه‌های مستقل

همانند موارد فوق، از نقطهٔ ورود پیش‌فرض `@webc.site/compile` صادر می‌شوند:

- `i18nTransformComp(code, file_path, key_map, from_lang, lang_li, base_rel = './i18n/')`: فراخوانی‌های `$i18n(...)` را به فراخوانی‌های مستقل در زمان اجرای ESM با نام `i18nComp(import.meta.url, ...)` بازنویسی می‌کند.
- `pubCompTransform(code, comp, min_css = '', svg_hash_li = [])`: واردات نسبی `cssLoad` و `../` را در خروجی مرحلهٔ نخست به ساختار دایرکتوری ریشهٔ انتشار بازنویسی می‌کند، CSS فشرده و مراجعات تکرارشدهٔ `./svg/<hash>.js` را تزریق می‌کند و `./i18n/<comp>/` را بازنشانی می‌کند.

### ابزارهای مسیر فایل

از `@webc.site/compile/fs.js` وارد می‌شوند:

- `posNorm(path_str)`: مسیرها را به‌طور یکپارچه به مسیرهای POSIX با اسلش مثبت تبدیل می‌کند.
- `realDir(path_str)`: مسیر دایرکتوری واقعی را پس از تجزیهٔ نرمال‌سازی‌شدهٔ لینک‌های نمادین برمی‌گرداند.
- `isDir(path_str)`: بررسی می‌کند که آیا مسیر وجود دارد و دایرکتوری است یا خیر.

### compileNt

از `@webc.site/compile/nt.js` وارد می‌شوند؛ ورودی‌های `i18n/<زبان>/_.nt` را در دایرکتوری مشخص اسکن کرده و با استفاده از [@i18n.site/nt](https://www.npmjs.com/package/@i18n.site/nt) و [@i18n.site/bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) آن‌ها را به بستهٔ زبانی کامپایل می‌کنند:

- پیکربندی `{ dir_li, cwd, from_lang = 'zh', target = 'web', mode = 'prod', suffix = '.js', include_demo = false }` را می‌پذیرد.
- از `target: 'web'` (خروجی به‌صورت آرایهٔ ESM صادرشدهٔ پیش‌فرض و ماژول‌های تابع arrow، همراه با escape‌سازی HTML مینیمال در صورت نیاز) و `target: 'lynx'` (خروجی به‌صورت آرایهٔ تکه‌های JSON فشرده) پشتیبانی می‌کند.
- در حالت توسعه، بستهٔ مؤلفهٔ منفرد را به‌شکل `<comp_key>/<lang>.js` تولید می‌کند؛ در حالت تولید، تمام مؤلفه‌ها را بر اساس زبان یکجا کرده و ۱۲ کاراکتر نخست SHA-256 را به‌صورت base64url به‌عنوان نام فایل استفاده می‌کند. ورودی‌های گم‌شده به‌طور خودکار با بازگشت به زبان منبع پر می‌شوند و در `diag_li` ثبت می‌گردند.
- مقدار `{ manifest, asset_li, diag_li }` را برمی‌گرداند.

### checkNt

از `@webc.site/compile/nt.js` وارد می‌شوند و بررسی مقدماتی ساختار و نحو ایستا را انجام می‌دهند:

- پیکربندی `{ dir_li = ['ui'], cwd, from_lang = '', include_demo = true }` را می‌پذیرد.
- الزام می‌کند که درون دایرکتوری هر زبان حداکثر یک فایل `_.nt` وجود داشته باشد، نام کلیدها با قواعد شناسه مطابقت داشته باشد و مقادیر تنها از رشته یا آرایهٔ رشته تشکیل شوند؛ همچنین اعتبار جایگاه‌های متغیر [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) را بررسی می‌کند.

### importScan

از `@webc.site/compile/deps.js` وارد می‌شود؛ `importScan(code, file_path = 'input.js')` واردات ایستا و `import()`های پویای لترالی را تجزیه می‌کند:

- مقدار `{ rel_li, pkg_li }` را برمی‌گرداند، به‌طور خودکار موارد تکراری را حذف می‌کند و پروتکل‌های داخلی `node:` و `bun:` را فیلتر می‌کند؛ این خروجی برای تجزیهٔ بازگشتی وابستگی‌های مؤلفه‌ها و جمع‌آوری نام پکیج‌ها توسط `webc add` استفاده می‌شود.

### کدهای خطا و ثابت‌ها

از `@webc.site/compile/const.js` وارد می‌شوند:

- کدهای خطای عددی: `ERR_NT_NESTED` (1)، `ERR_NT_KEY` (2)، `ERR_NT_VAR` (3)، `ERR_MACRO_ARG` (4)، `ERR_KEY_MISSING` (5)، `ERR_NT_MULTI` (6)، `ERR_NT_EMPTY` (7)
- ثابت‌های حالت و هدف: `MODE_DEV`، `MODE_PROD`، `TARGET_WEB`، `TARGET_LYNX`، `IDENT_RE`
