# @webc.site/rsbuild

یەکخستنی کۆمەڵە پڵەگینەکان و میدڵوێری سێرڤەری پەرەپێدانی [Rsbuild](https://rsbuild.dev/) بۆ دروستکردنی هەردوو لایەنی Web و [Lynx](https://lynxjs.org/).

بەرپرسیارە لە بەستنەوەی پێکهێنانی Stylus و پشکنینی سنووردارکردنی شێوازی نێوان پێکهاتەکان، نووسینەوەی ڕاستەوخۆی ماکرۆی `$i18n`، دابینکردنی ڕووکاری داواکاریی پاکێتی زمان لە قۆناغی پەرەپێدان و نوێکردنەوەی گەرمی گۆڕانکارییەکانی فایل، هەروەها ڕووکاری نیشاندەری سەرچاوەکانی ماڵپەڕی پیشاندانی پێکهاتەکان.

## بەکارهێنان

نموونە لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) وەرگیراوە:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ڕێکخستنی Web Rsbuild بۆ دروستکردنی میدڵوێری پەرەپێدانی وێبسایتی پیشاندەر
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // ڕێکخستنی Lynx Rsbuild بۆ دروستکردنی کەناڵی SSE-ی بارکردنەوە
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ڕاسپاردنی یاساکانی شێوازی پێکهاتەکان (قەدەغەیە @import لە نێوان پێکهاتەکاندا لە _.styl بەکاربهێنرێت)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ڕووکار

### rsbuildConf

`await rsbuildConf(opts)` ئۆبجێکتی تەواوی ڕێکخستنی Rsbuild دروست دەکات:

- هەڵبژاردە گشتییەکان: `cwd`، `target`（`'web'` یان `'lynx'`），`entry`، `out_dir`（پێشوەختە `'dist'`），`from_lang`، `is_prod`، `manifest`، `define`، `extra_plugins`، `extra_alias`
- هەڵبژاردە تایبەتەکانی Web: `html_template`، `dist_root`، `asset_prefix`، `clean_dist`
- کاتێک `target: 'lynx'` هەڵدەبژێردرێت، [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) بار دەکرێت و `@webc.site/web`، `clip.js` و `scroll.js` بە شێوەی خۆکار دەنێردرێنەوە بۆ جێبەجێکردنی پەیوەندیداری [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) و ستراتیژی دابەشکردنی `all-in-one` ڕێک دەخرێت

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` و ڕێڕەوی ڕووداوی هەمیشەیی `I18N_WATCH_PATH`（`'/_i18n_watch'`）لە خاڵی دەستپێکی بنەڕەتی هەناردە دەکرێن:

- پێش گۆڕینی `.styl`، `stylCheck` جێبەجێ دەکرێت
- لە کاتی گۆڕینی مۆدیولی `.js` کە `$i18n` لەخۆدەگرێت، بەرەو سەرەوە بگەڕێ بۆ پێکهاتەی `i18n/<from_lang>/_.nt` و `i18nTransform` بانگ بکە
- سێرڤەری پەرەپێدان `/_i18n/<comp_key>/<lang>.js`ـی ناوخۆیی هەیە بۆ ئینتەرفەیزی وەرگێڕانی پێویست و گوێگرتن لە فایلەکانی `.nt` بۆ ناردنی SSE

### stylCheck و stylCompile

لە `@webc.site/rsbuild/stylCheck.js` هێنراوە:

- `stylCheck(code, file_path)`：پشکنینی ئەوە دەکات کە هەموو فایلەکانی کۆتاییان بە `/_.styl` ـە، یاسای `@import` ـیان تێدا هەیە یان نا؛ کاتێک سەنگاندنێکی نێوان پێکهاتەکان بدۆزێتەوە، هەڵەیەکی پێکهاتەدار دەداتەوە و ئاماژە بەوە دەکات کە لە `_.js` ـدا هێنراوەتە ژوورەوە.
- `stylCompile(code, file_path, compress = false)`：سەرەتا `stylCheck` جێبەجێ دەکات، پاشان بە [Stylus](https://stylus-lang.com/) وەک زنجیرەیەکی CSSی خاو کۆد دەکاتەوە

### pluginLynxReload و lanIpFind

لە `@webc.site/rsbuild/lynxReload.js` هێنراوە:

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）ی SSE ئەندپۆینت تۆمار دەکات، هەر جارێک Lynx بە شێوەی زیادە و بێ هەڵە کۆمپایل بکرێت، `data: reload` بۆ کلیێنتی میوان ناردنەوە دەکات
- `lanIpFind()`：یەکەم ناونیشانی IPv4ی تۆڕی ناوخۆیی (LAN) کە loopback نییە دەگەڕێنێتەوە، بۆ ئەوەی ئامێرەکانی مۆبایل سکانی بکەن یان ناونیشانی دیباگ بنووسن

### ئامراز و پڵەگینی نمایشگە

لە `@webc.site/rsbuild/site.js` هێنراوە:

- `pluginSite({ cwd, ui_dir, from_lang })`：لە دۆخی گەشەپێدانی وێبسایتی پیشانداندا، `/ls/<lang>.json` و `/doc/<Comp>/<lang>.md` ڕادەگرێت و بە شێوەی دینامیکی لیستی پێکهاتەکان و بەڵگەنامەکان دەگەڕێنێتەوە
- هەناردەکردنی یارمەتیدەر: `DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
