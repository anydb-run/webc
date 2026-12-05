# @webc.site/rsbuild

مجموعهٔ افزونه‌ها و میان‌افزارهای سرور توسعهٔ [Rsbuild](https://rsbuild.dev/) که ساخت وب و [Lynx](https://lynxjs.org/) را در هر دو پلتفرم یکپارچه می‌کند.

مسئول اتصال کامپایل Stylus و بررسی محدودیت‌های سبک بین مؤلفه‌ها، بازنویسی بلادرنگ ماکروهای `$i18n`، فراهم‌کردن رابط درخواست بستهٔ زبانی در زمان توسعه و تازه‌سازی گرم تغییرات فایل‌ها، و نیز رابط نمایهٔ منابع پایگاه نمایش مؤلفه‌هاست.

## استفاده

نمونهٔ نمایشی از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) گرفته شده است:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ایجاد پیکربندی Rsbuild وب با میان‌نرم‌افزار توسعهٔ پایگاه نمایش
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // ایجاد پیکربندی Rsbuild Lynx با کانال بارگذاری مجدد SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// بررسی قواعد سبک مؤلفه‌ها (ممنوعیت @import بین مؤلفه‌ها در فایل‌های _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## رابط‌ها

### rsbuildConf

`await rsbuildConf(opts)` یک شیء پیکربندی کامل Rsbuild ایجاد می‌کند:

- گزینه‌های عمومی: `cwd`، `target` (مقدار `'web'` یا `'lynx'`)، `entry`، `out_dir` (پیش‌فرض `'dist'`)، `from_lang`، `is_prod`، `manifest`، `define`، `extra_plugins`، `extra_alias`
- گزینه‌های اختصاصی وب: `html_template`، `dist_root`، `asset_prefix`، `clean_dist`
- هنگام انتخاب `target: 'lynx'`، افزونهٔ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) بارگذاری می‌شود و `@webc.site/web`، `clip.js` و `scroll.js` به‌طور خودکار به پیاده‌سازی‌های متناظر در [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) هدایت شده و استراتژی تفکیک بستهٔ `all-in-one` پیکربندی می‌شود

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` و مسیر جریان رویداد دائمی `I18N_WATCH_PATH` (مقدار `'/_i18n_watch'`) از نقطهٔ ورود پیش‌فرض صادر می‌شوند:

- پیش از تبدیل فایل‌های `.styl`، تابع `stylCheck` اجرا می‌شود
- هنگام تبدیل ماژول‌های `.js` حاوی `$i18n`، پوشهٔ مؤلفه `i18n/<from_lang>/_.nt` در مسیرهای بالاتر پیدا شده و تابع `i18nTransform` فراخوانی می‌شود
- سرور توسعه، رابط کامپایل درخواستی `/_i18n/<comp_key>/<lang>.js` و ارسال SSE برای پایش فایل‌های `.nt` را به‌صورت داخلی فراهم می‌کند

### stylCheck و stylCompile

از `@webc.site/rsbuild/stylCheck.js` وارد کنید:

- `stylCheck(code, file_path)`: بررسی می‌کند آیا در همهٔ فایل‌هایی که با `/_.styl` پایان می‌یابند قاعدهٔ `@import` وجود دارد یا نه؛ در صورت یافتن ارجاع بین‌مؤلفه‌ای، خطایی ساخت‌یافته پرتاب می‌کند و راهنمایی می‌کند که آن را در `_.js` وارد کنید
- `stylCompile(code, file_path, compress = false)`: ابتدا `stylCheck` را اجرا کرده و سپس با استفاده از [Stylus](https://stylus-lang.com/) آن را به رشتهٔ خالص CSS کامپایل می‌کند

### pluginLynxReload و lanIpFind

از `@webc.site/rsbuild/lynxReload.js` وارد کنید:

- `pluginLynxReload()`: نقطهٔ پایانی SSE با مسیر `RELOAD_PATH` (مقدار `'/_webc_reload'`) را ثبت می‌کند و پس از هر کامپایل افزایشی و بدون خطای Lynx، پیام `data: reload` را برای کلاینت میزبان ارسال می‌کند
- `lanIpFind()`: نخستین آدرس IPv4 شبکهٔ محلی (LAN) و غیر-loopback این دستگاه را برمی‌گرداند تا دستگاه‌های همراه بتوانند با اسکن کد یا واردکردن آدرس اشکال‌زدایی از آن استفاده کنند

### ابزارها و افزونه‌های پایگاه نمایش

از `@webc.site/rsbuild/site.js` وارد کنید:

- `pluginSite({ cwd, ui_dir, from_lang })`: در حالت توسعهٔ پایگاه نمایش، درخواست‌های `/ls/<lang>.json` و `/doc/<Comp>/<lang>.md` را رهگیری کرده و به‌صورت پویا فهرست مؤلفه‌ها و مستندات را بازمی‌گرداند
- خروجی‌های کمکی: `DEFAULT_SITE`، `siteCompScan`، `siteLangScan`، `docRead`، `briefFromMd`، `lsBuild`، `catalogCodeGen`
