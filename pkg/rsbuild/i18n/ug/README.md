# @webc.site/rsbuild

Web ۋە [Lynx](https://lynxjs.org/) نىڭ ئىككى تەرەپلىك قۇرۇلمىسىنى بىرلەشتۈرگەن [Rsbuild](https://rsbuild.dev/) قوشۇمچە پروگرامما توپلىمى ۋە تەرەققىيات مۇلازىمەتچىسى ئوتتۇرا يازىلمىسى.

Stylus نى تەرجىمە قىلىپ ئورۇنلاشتۇرۇش ۋە كومپونېنتلار ئارا ئۇسلۇب چەكلىمىلىرىنى تەكشۈرۈش، `$i18n` ماکروسىنى ۋاقىتلىق ئۆزگەرتىش، تەرەققىيات باسقۇچىدىكى تىل توپلىمى سوراش ئارېلى ۋە ھۆججەت ئۆزگىرىشىدىن كېيىن قىزىق يېڭىلاش ئىقتىدارىنى تەمىنلەش، شۇنداقلا كومپونېنت كۆرگەزمە مەيدانىنىڭ بايلىق ئىندېكس ئارېلىنى يېتۈرۈپ بېرىش مەسئۇلى.

## ئىشلىتىش

نامۇنا [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) دىن كەلگەن:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// كۆرگەزمە مەيدانى تەرەققىيات ئوتتۇرا يازىلمىسى بار Web Rsbuild تەڭشەكلىرىنى ھاسىل قىلىش
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE قايتا يۈكلەش قانىلى بار Lynx Rsbuild تەڭشەكلىرىنى ھاسىل قىلىش
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// كومپونېنت ئۇسلۇب قائىدىلىرىنى تەكشۈرۈش (`.styl` ھۆججەتلىرىدە كومپونېنتلار ئارا `@import` قىلىشقا يول قويۇلمايدۇ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ئارېل

### rsbuildConf

`await rsbuildConf(opts)` تولۇق Rsbuild تەڭشەك ئوبيېكتىنى ھاسىل قىلىدۇ:

- ئومۇمىي تاللاشلار: `cwd`、`target`（`'web'` ياكى `'lynx'`）、`entry`、`out_dir`（كۆڭۈلدىكىسى `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Web غا خاس تاللاشلار: `html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- `target: 'lynx'` تاللانغاندا [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) نى يۈكلەيدۇ، `@webc.site/web`、`clip.js` ۋە `scroll.js` نى ئاپتوماتىك ھالدا [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) نىڭ ماس ئىجرا قىلىش نۇسخىلىرىغا يۆنىلىتىپ، `all-in-one` پارچىلاش ئىستراتېگىيەسىنى تەڭشەيدۇ

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` ۋە دائىملىق ۋەقە ئېقىمى يولى `I18N_WATCH_PATH`（`'/_i18n_watch'`）كۆڭۈلدىكى كىرىش نۇقتىسىدىن ئېكسپورت قىلىنىدۇ:

- `.styl` نى ئۆزگەرتىشتىن بۇرۇن `stylCheck` نى ئىجرا قىلىدۇ
- ئىچىدە `$i18n` بار `.js` مودۇللىرىنى ئۆزگەرتىش جەريانىدا، يۇقىرىغا قاراپ كومپونېنتنىڭ `i18n/<from_lang>/_.nt` ھۆججىتىنى تاپىدۇ ۋە `i18nTransform` نى چاقىرىدۇ
- تەرەققىيات مۇلازىمەتچىسىگە `/_i18n/<comp_key>/<lang>.js` نى تەلەپ بويىچە تەرجىمە قىلىش ئارېلى ۋە `.nt` ھۆججەتلىرىنى كۆزىتىدىغان SSE يوللاش ئىقتىدارى قۇرۇلما ئىچىگە كىرگۈزۈلگەن

### stylCheck ۋە stylCompile

`@webc.site/rsbuild/stylCheck.js` دىن كىرگۈزۈلىدۇ:

- `stylCheck(code, file_path)`：بارلىق `/_.styl` بىلەن تۈگەيدىغان ھۆججەتلەردە `@import` قائىدىسى بار-يوقلۇقىنى تەكشۈرىدۇ؛ كومپونېنتلار ئارا نەقىل كۆرسىتىش بايقالسا، قۇرۇلمىلىق خاتالىق چىقىرىپ، `_.js` ئىچىدە كىرگۈزۈشنى ئەسكەرتىدۇ
- `stylCompile(code, file_path, compress = false)`：ئاۋۋال `stylCheck` نى ئىجرا قىلىپ، ئاندىن [Stylus](https://stylus-lang.com/) ئارقىلىق ساپ CSS سىزىقىغا تەرجىمە قىلىدۇ

### pluginLynxReload ۋە lanIpFind

《@webc.site/rsbuild/lynxReload.js》 دىن كىرگۈزۈش:

- `pluginLynxReload()`：`RELOAD_PATH`（`'/_webc_reload'`）SSE ئۇچقۇچىسىنى تىزىمغا ئالىدۇ، Lynx ھەر قېتىم ئېشىملىق ھالدا خاتالىقسىز تەرجىمە قىلىپ بولغاندىن كېيىن، مېھمان خېرىدارغا `data: reload` نى يوللايدۇ
- `lanIpFind()`：ئۆز ئۈسكۈنىسىدىكى قايتىش يولىدىن باشقا بىرىنچى IPv4 يەرلىك تور ئادرېسىنى قايتۇرىدۇ، يان تېلېفون ئۈسكۈنىلىرىنىڭ QR كودىنى سىكاننېر قىلىشى ياكى سىناق ئادرېسىنى كىرگۈزۈشى ئۈچۈن

### كۆرگەزمە تور بېكىتى قوراللىرى ۋە قوشۇمچە پروگراممىلىرى

《@webc.site/rsbuild/site.js》 دىن كىرگۈزۈش:

- `pluginSite({ cwd, ui_dir, from_lang })`：كۆرگەزمە تور بېكىتىنىڭ تەرەققىيات ھالىتىدە `/ls/<lang>.json` ۋە `/doc/<Comp>/<lang>.md` نى توسۇپ، تەركىبلىك ماتېرىياللار تىزىملىكى بىلەن ھۆججەتلەرنى ھەقىقىي ۋاقىتتا قايتۇرىدۇ
- ياردەمچى چىقىرىش: `DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
