# @webc.site/rsbuild

Web اور [Lynx](https://lynxjs.org/) دونوں ٹارگیٹس کی بلڈنگ کے لیے یکساں [Rsbuild](https://rsbuild.dev/) پلگ ان سیٹ اور ڈیولپمنٹ سرور میزمیئرین۔

اس کی ذمہ داری میں Stylus کامپائلیشن اور اینٹر-کامپوننٹ اسٹائل پابندیوں کی جانچ کا لگاؤ، `$i18n` میکرو کا ریئل-ٹائم ریوِرائٹنگ، ڈیولپمنٹ دورے میں لینگویج پیک کی درخواست کے انٹرفیس اور فائل تبدیلی ہٹ ریلیف، اور کامپوننٹ شیو سائٹ کے ریسورس انڈیکس انٹرفیس شامل ہیں۔

## استعمال

نمونہ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) سے:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// شیو سائٹ ڈیو میزمیئرین کے ساتھ Web Rsbuild کنفیگ produce کریں
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE ریلوڈ چینل کے ساتھ Lynx Rsbuild کنفیگ produce کریں
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// کامپوننٹ اسٹائل اصولوں کی توثیق ( _.styl میں اینٹر-کامپوننٹ @import کی ممنوعیت)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## انٹرفیس

### rsbuildConf

`await rsbuildConf(opts)` مکمل Rsbuild کنفیگ آبجیکٹ generate کرتا ہے:

- عام آپشنز: `cwd`, `target` (`'web'` یا `'lynx'`), `entry`, `out_dir` (ڈیفالٹ `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web کے مخصوص آپشنز: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- جب `target: 'lynx'` منتخب کیا جائے تو [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) لوڈ ہوتا ہے، `@webc.site/web`, `clip.js` اور `scroll.js` کو خودکار طور پر [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) کے متعلقہ اِطلاق پر ریڈائریکٹ کیا جاتا ہے اور `all-in-one` سپلٹنگ اسٹریٹیجی سیٹ کی جاتی ہے

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` اور دائمی ایونٹ سٹریم پاتھ `I18N_WATCH_PATH` (`'/_i18n_watch'`) ڈیفالٹ انٹری سے ایکسپورٹ ہوتے ہیں:

- `.styl` کی تبدیلی سے پہلے `stylCheck` چلایا جاتا ہے
- `$i18n` شامل `.js` ماڈیول کی تبدیلی پر، اوپر سے کامپوننٹ `i18n/<from_lang>/_.nt` کی شناخت کی جاتی ہے اور `i18nTransform` کال کیا جاتا ہے
- ڈیو سرور میں `/_i18n/<comp_key>/<lang>.js` آن-ڈیمانڈ کامپائلیشن انٹرفیس اور `.nt` فائل واچنگ SSE پیوش کیمرہ ہیں

### stylCheck اور stylCompile

`@webc.site/rsbuild/stylCheck.js` سے امپورٹ:

- `stylCheck(code, file_path)`: تمام `/_.styl` پر ختم فائلوں میں `@import` اصولوں کی جانچ کرتا ہے، اینٹر-کامپوننٹ ریفرنس ملنے پر سٹرکچریڈ ایرر پھینکتا ہے اور `_.js` میں امپورٹ کرنے کی ہدایت دیتا ہے
- `stylCompile(code, file_path, compress = false)`: پہلے `stylCheck` چلاتا ہے، پھر [Stylus](https://stylus-lang.com/) کے ذریعے پیور CSS سٹرنگ میں کامپائل کرتا ہے

### pluginLynxReload اور lanIpFind

`@webc.site/rsbuild/lynxReload.js` سے امپورٹ:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE انڈ پوائنٹ رجسٹر کرتا ہے، ہر Lynx انکریمنٹل بغیر-ایرر بلڈ کے بعد ہوسٹ کلینٹ کو `data: reload` پیوش کرتا ہے
- `lanIpFind()`: مائن مشین کی پہلی نان-لوپبیک IPv4 LAN پتہ واپس کرتا ہے، موبائل ڈیوائس کے QR اسکین یا ڈیBUG پتہ ڈالنے کے لیے

### شیو سائٹ ٹولز اور پلگ ان

`@webc.site/rsbuild/site.js` سے امپورٹ:

- `pluginSite({ cwd, ui_dir, from_lang })`: شیو سائٹ ڈیو موڈ میں `/ls/<lang>.json` اور `/doc/<Comp>/<lang>.md` کو انٹرسیپٹ کرتا ہے اور ڈائنامک طور پر کامپوننٹ فہرست اور دستاویزات واپس کرتا ہے
- معاون ایکسپورٹس: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
