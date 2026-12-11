# @webc.site/rsbuild

افزونهٔ کامپایل [Rsbuild](https://rsbuild.dev/)، بررسی‌کنندهٔ سبک‌ها و مولد راه‌اندازی عمومی برای webc.

وظیفهٔ اتصال کامپایل Stylus و بررسی محدودیت‌های سبک بین مؤلفه‌ها، بازنویسی ماکروهای `$i18n` بر اساس مرزهای مؤلفه/نمایش، ارائهٔ بسته‌های زبانی درخواستی در زمان توسعه و رابط به‌روزرسانی گرم SSE، و تولید نگاشت مسیرهای زمان اجرا و کد راه‌اندازی.

## استفاده

نمونهٔ نمایشی از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) گرفته شده است:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// تولید پیکربندی شامل افزونه‌های کامپایل Stylus برای WebC و $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// بررسی قواعد سبک مؤلفه‌ها (ممنوعیت @import بین مؤلفه‌ها در فایل‌های _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## رابط‌ها

### rsbuildConf

`rsbuildConf(opts)` یک شیء پیکربندی کامل Rsbuild ایجاد می‌کند:

- گزینه‌های عمومی: `cwd`، `entry`، `out_dir` (پیش‌فرض `'dist'`)، `from_lang`، `is_prod`، `manifest`، `demo_manifest`، `define`، `extra_plugins`، `extra_alias`
- گزینه‌های خروجی و صفحه: `html_template`، `asset_prefix`، `clean_dist`، `disable_html`، `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` و مسیر جریان رویداد `I18N_WATCH_PATH`（`'/_i18n_watch'`） و توابع کمکی `compDirFind` و `devLangLoad` از نقطهٔ ورود پیش‌فرض صادر می‌شوند:

- پیش از تبدیل فایل‌های `.styl`، تابع `stylCheck` اجرا می‌شود
- هنگام تبدیل ماژول‌های `.js` حاوی `$i18n`، به‌سمت بالا نزدیک‌ترین `i18n/<from_lang>/_.nt` را پیدا می‌کند (و در مرز دایرکتوری `demo/` به‌طور خودکار قطع می‌شود تا از استفادهٔ نادرست فایل‌های نمایشی از اصطلاحات خود مؤلفه جلوگیری شود)
- در حالت تولید، اصطلاحات بستهٔ اصلی از طریق `manifest` به `i18nReg` کامپایل می‌شوند و بستهٔ نمایشی از طریق `demo_manifest` به `i18nComp`؛ سرور توسعه دارای رابط کامپایل درخواستی `/_i18n/<comp_key>/<lang>.js` و ارسال SSE برای نظارت بر فایل‌های `.nt` است

### boot و runtimeMapBuild

وارد کردن از `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：مسیرهای واقعی `@webc.site/i18n` و تزریق‌کنندهٔ CSS داخلی را تحلیل می‌کند و به‌صورت همگام `alias` مربوط به Rsbuild و `dl_map` مورد استفاده در ساخت `dl` را بازمی‌گرداند
- `i18nBootCode(opts)`: کد راه‌اندازی مشترک `langConf` و نظارت توسعهٔ `/_i18n_watch` را تولید می‌کند

### stylCheck و stylCompile

از `@webc.site/rsbuild/stylCheck.js` وارد کنید:

- `stylCheck(code, file_path)`: بررسی می‌کند آیا در همهٔ فایل‌هایی که با `/_.styl` پایان می‌یابند قاعدهٔ `@import` وجود دارد یا نه؛ در صورت یافتن ارجاع بین‌مؤلفه‌ای، خطایی ساخت‌یافته پرتاب می‌کند و راهنمایی می‌کند که آن را در `_.js` وارد کنید
- `stylCompile(code, file_path, compress = false)`: ابتدا `stylCheck` را اجرا کرده و سپس با استفاده از [Stylus](https://stylus-lang.com/) آن را به رشتهٔ خالص CSS کامپایل می‌کند
