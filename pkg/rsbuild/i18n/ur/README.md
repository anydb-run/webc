# @webc.site/rsbuild

ویب سی (WebC) کے لیے [Rsbuild](https://rsbuild.dev/) کمپائل پلگ اِن، اسٹائل چیکر اور عمومی بوٹ اسٹریپ جینریٹر۔

اسٹائلوس کمپائلیشن اور کراس کمپوننٹ اسٹائل پابندیوں کی جانچ کو ماؤنٹ کرنے، کمپوننٹ/ڈیمو کی حدود کے مطابق `$i18n` میکرو کو دوبارہ لکھنے، ڈیولپمنٹ کے دوران حسبِ ضرورت زبان کے پیکج اور SSE ہاٹ ریفریش انٹرفیس فراہم کرنے، نیز رن ٹائم پاتھ میپنگ اور بوٹ اسٹریپ کوڈ تیار کرنے کا ذمہ دار۔

## استعمال

نمونہ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) سے:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC اسٹائلوس اور $i18n کمپائل پلگ اِنز کے ساتھ کنفیگریشن تیار کریں
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// کامپوننٹ اسٹائل اصولوں کی توثیق ( _.styl میں اینٹر-کامپوننٹ @import کی ممنوعیت)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## انٹرفیس

### rsbuildConf

`rsbuildConf(opts)` مکمل Rsbuild کنفیگریشن آبجیکٹ تیار کرتا ہے:

- عمومی آپشنز: `cwd`، `entry`، `out_dir` (ڈیفالٹ `'dist'`)، `from_lang`، `is_prod`، `manifest`، `demo_manifest`، `define`، `extra_plugins`، `extra_alias`
- آؤٹ پٹ اور صفحے کے آپشنز: `html_template`، `asset_prefix`، `clean_dist`، `disable_html`، `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` اور ایونٹ فلو پاتھ `I18N_WATCH_PATH` (`'/_i18n_watch'`)، نیز معاون فنکشنز `compDirFind` اور `devLangLoad` ڈیفالٹ انٹری سے ایکسپورٹ کیے جاتے ہیں:

- `.styl` کی تبدیلی سے پہلے `stylCheck` چلایا جاتا ہے
- `$i18n` والے `.js` ماڈیولز کو تبدیل کرتے وقت، اوپر کی جانب سب سے قریب موجود `i18n/<from_lang>/_.nt` تلاش کیا جاتا ہے (اور `demo/` ڈائریکٹری کی حد پر خودکار طور پر روکا جاتا ہے تاکہ ڈیمو فائلز کمپوننٹ کے اصل الفاظ کا غلط استعمال نہ کریں)
- پروڈکشن موڈ میں مرکزی پیکیج کے الفاظ `manifest` کے ذریعے `i18nReg` میں کمپائل ہوتے ہیں، جبکہ ڈیمو پیکیج کے الفاظ `demo_manifest` کے ذریعے `i18nComp` میں کمپائل ہوتے ہیں؛ ڈیولپمنٹ سرور میں `/_i18n/<comp_key>/<lang>.js` کا حسبِ ضرورت کمپائلیشن انٹرفیس اور `.nt` فائلز کی نگرانی کے لیے SSE پش شامل ہے

### بوٹ اور runtimeMapBuild

`@webc.site/rsbuild/boot.js` سے امپورٹ کریں:

- `runtimeMapBuild()`：`@webc.site/i18n` اور داخلی CSS انجیکٹر کے حقیقی پاتھز کو پارس کرتا ہے، اور ہم وقت Rsbuild کے `alias` اور `dl` تعمیر کے لیے `dl_map` واپس کرتا ہے
- `i18nBootCode(opts)`: مشترکہ `langConf` اور `/_i18n_watch` ڈیولپمنٹ لسننگ کا بوٹ اسٹریپ کوڈ تیار کرتا ہے

### stylCheck اور stylCompile

`@webc.site/rsbuild/stylCheck.js` سے امپورٹ:

- `stylCheck(code, file_path)`: تمام `/_.styl` پر ختم فائلوں میں `@import` اصولوں کی جانچ کرتا ہے، اینٹر-کامپوننٹ ریفرنس ملنے پر سٹرکچریڈ ایرر پھینکتا ہے اور `_.js` میں امپورٹ کرنے کی ہدایت دیتا ہے
- `stylCompile(code, file_path, compress = false)`: پہلے `stylCheck` چلاتا ہے، پھر [Stylus](https://stylus-lang.com/) کے ذریعے پیور CSS سٹرنگ میں کامپائل کرتا ہے
