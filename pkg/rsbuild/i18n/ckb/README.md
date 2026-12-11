# @webc.site/rsbuild

پڵەگینی کۆمپایلکردن، پشکنەری ستایل و دروستکەری ڕێنمایی گشتی بۆ webc کە لە [Rsbuild](https://rsbuild.dev/) بەکاردێت.

بەرپرسیارە لە بەستنەوەی کۆمپایلکردنی Stylus و پشکنینی سنووردارکردنی ستایل لەنێوان پێکهاتەکان، دووبارەنووسینەوەی ماکرۆی `$i18n` بەپێی سنووری پێکهاتە/نموونە، دابینکردنی پاکێتی زمان بەپێی پێویستی لە ماوەی پەرەپێدان و ڕووکاری نوێکردنەوەی گەرمی SSE، هەروەها دروستکردنی نەخشەی ڕێڕەوی کاتی جێبەجێکردن و کۆدی ڕێنمایی.

## بەکارهێنان

نموونە لە [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) وەرگیراوە:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// ڕێکخستنێک دروست بکە کە پڵەگینەکانی کۆمپایلکردنی WebC Stylus و $i18n لەخۆ بگرێت
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ڕاسپاردنی یاساکانی شێوازی پێکهاتەکان (قەدەغەیە @import لە نێوان پێکهاتەکاندا لە _.styl بەکاربهێنرێت)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ڕووکار

### rsbuildConf

`rsbuildConf(opts)` ئۆبجێکتێکی تەواوی ڕێکخستنی Rsbuild دروست دەکات：

- هەڵبژاردە گشتییەکان: `cwd`، `entry`، `out_dir` (بەهای بنەڕەتی `'dist'`)، `from_lang`، `is_prod`، `manifest`، `demo_manifest`، `define`، `extra_plugins`، `extra_alias`
- هەڵبژاردەکانی دەرچوون و پەڕە: `html_template`، `asset_prefix`، `clean_dist`، `disable_html`، `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` لەگەڵ ڕێڕەوی ڕەوتی ڕووداوی `I18N_WATCH_PATH` (بەهای `'/_i18n_watch'`) و فانکشنە یارمەتیدەرەکانی `compDirFind` و `devLangLoad` لە خاڵی دەستپێکی بنەڕەتی دەردەخرێن:

- پێش گۆڕینی `.styl`، `stylCheck` جێبەجێ دەکرێت
- لە کاتی گۆڕینی مۆدیولەکانی `.js` کە `$i18n` لەخۆ دەگرن، بەرەو سەرەوە نزیکترین فایلی `i18n/<from_lang>/_.nt` دیاری دەکات (لە سنووری دایرێکتۆری `demo/` بە شێوەی خۆکار وەستێنێت، بۆ ئەوەی فایلەکانی نموونە بە هەڵە ناوەڕۆکی پێکهاتە سەرەکییەکە بەکارنەهێنن)
- لە دۆخی بەرهەمهێناندا، ناوەڕۆکی پاکێتی سەرەکی بە `manifest` کۆمپایل دەکرێت بۆ `i18nReg`، و ناوەڕۆکی پاکێتی نموونە بە `demo_manifest` کۆمپایل دەکرێت بۆ `i18nComp`؛ سێرڤەری پەرەپێدان ڕووکاری `/_i18n/<comp_key>/<lang>.js` بۆ کۆمپایلکردن بەپێی پێویستی و ناردنی SSE بۆ چاودێریکردنی فایلەکانی `.nt` لەخۆ دەگرێت

### boot و runtimeMapBuild

لە `@webc.site/rsbuild/boot.js` هەڵبگیرێت:

- `runtimeMapBuild()`：شیکردنەوەی ڕێڕەوی ڕاستەقینەی `@webc.site/i18n` و تۆمارکەری CSSی ناوخۆ، بە هەمانکات `alias`ی Rsbuild و `dl_map`ی پێویست بۆ دروستکردنی `dl` دەگەڕێنێتەوە
- `i18nBootCode(opts)`: `langConf`ی هاوبەش و کۆدی ڕێنمایی چاودێریکردنی پەرەپێدان بۆ `/_i18n_watch` دروست دەکات

### stylCheck و stylCompile

لە `@webc.site/rsbuild/stylCheck.js` هێنراوە:

- `stylCheck(code, file_path)`：پشکنینی ئەوە دەکات کە هەموو فایلەکانی کۆتاییان بە `/_.styl` ـە، یاسای `@import` ـیان تێدا هەیە یان نا؛ کاتێک سەنگاندنێکی نێوان پێکهاتەکان بدۆزێتەوە، هەڵەیەکی پێکهاتەدار دەداتەوە و ئاماژە بەوە دەکات کە لە `_.js` ـدا هێنراوەتە ژوورەوە.
- `stylCompile(code, file_path, compress = false)`：سەرەتا `stylCheck` جێبەجێ دەکات، پاشان بە [Stylus](https://stylus-lang.com/) وەک زنجیرەیەکی CSSی خاو کۆد دەکاتەوە
