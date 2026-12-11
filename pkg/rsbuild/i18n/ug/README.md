# @webc.site/rsbuild

webc غا قارىلىدىغان [Rsbuild](https://rsbuild.dev/) كومپىلىياتسىيە قوشۇمچە پروگراممىسى، ئۇسلۇب تەكشۈرگۈچى ۋە ئورتاق يېتەكچى كود ھاسىللىغۇچى.

Stylus كومپىلىياتسىيە ۋە كومپونېنتلار ئارىسىدىكى ئۇسلۇب چەكلىمىسى تەكشۈرۈشىنى ئورۇنلاشتۇرۇش، كومپونېنت/كۆرگەزما چېگراسى بويىچە `$i18n` ماكروسىنى قايتا يېزىش، تەرەققىيات مەزگىلىدە زۆرۈرىيەتكە قاراپ تىل بوغچىسى ۋە SSE قىزىق يېڭىلاش ئارايۈزىنى تەمىنلەش، شۇنداقلا يۈرۈش مەزگىلىدىكى يول ماسلاشتۇرۇشى ۋە يېتەكچى كودنى ھاسىل قىلىش.

## ئىشلىتىش

نامۇنا [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) دىن كەلگەن:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus ۋە `$i18n` كومپىلىياتسىيە قوشۇمچە پروگراممىلىرى بار تەڭشەكنى ھاسىل قىلىش
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// كومپونېنت ئۇسلۇب قائىدىلىرىنى تەكشۈرۈش (`.styl` ھۆججەتلىرىدە كومپونېنتلار ئارا `@import` قىلىشقا يول قويۇلمايدۇ)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## ئارېل

### rsbuildConf

`rsbuildConf(opts)` تولۇق Rsbuild سەپلىمە ئوبيېكتىنى ھاسىل قىلىدۇ:

- ئومۇمىي تاللاشلار: `cwd`、`entry`、`out_dir`（كۆڭۈلدىكى قىممىتى `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- چىقىرىش ۋە بەت تاللاشلار: `html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ۋە ۋەقە ئېقىمى يولى `I18N_WATCH_PATH`（`'/_i18n_watch'`）شۇنداقلا ياردەمچى فۇنكسىيەلەر `compDirFind`、`devLangLoad` كۆڭۈلدىكى كىرىش نۇقتىسىدىن ئېكسپورت قىلىنىدۇ:

- `.styl` نى ئۆزگەرتىشتىن بۇرۇن `stylCheck` نى ئىجرا قىلىدۇ
- `$i18n` ئىچىگە ئالغان `.js` مودۇللىرىنى ئۆزگەرتىش جەريانىدا، يۇقىرىغا قاراپ ئەڭ يېقىن `i18n/<from_lang>/_.nt` نى تاپىدۇ（`demo/` قىسقۇچ چېگراسىدا ئاپتوماتىك توختىتىدۇ، بۇنىڭ بىلەن كۆرگەزمە ھۆججەتلەرنىڭ چېگرا ئۆتۈپ كومپونېنتنىڭ ئۆز سۆزلىرىنى خاتا ئىشلىتىشىنىڭ ئالدى ئېلىنىدۇ）
- ئىشلەپچىقىرىش ھالىتىدە ئاساسىي بوغچىدىكى سۆزلەر `manifest` ئارقىلىق `i18nReg` قىلىپ كومپىلىياتسىيە قىلىنىدۇ، كۆرگەزمە بوغچىسىدىكى سۆزلەر بولسا `demo_manifest` ئارقىلىق `i18nComp` قىلىپ كومپىلىياتسىيە قىلىنىدۇ؛ تەرەققىيات مۇلازىمېتىرى ئىچىدە `/_i18n/<comp_key>/<lang>.js` زۆرۈرىيەتكە قاراپ كومپىلىياتسىيە قىلىش ئارايۈزى ۋە `.nt` ھۆججەتلىرىنى كۆزىتىدىغان SSE يوللاش قۇرۇلغان.

### boot ۋە runtimeMapBuild

`@webc.site/rsbuild/boot.js` دىن كىرگۈزۈلىدۇ:

- `runtimeMapBuild()`：`@webc.site/i18n` ۋە ئىچكى CSS سېلىش قورالىنىڭ ھەقىقىي يوللىرىنى ئايرىپ تەھلىل قىلىپ، Rsbuild نىڭ `alias` ۋە `dl` قۇرۇلۇشىدا ئىشلىتىلىدىغان `dl_map` نى بىرلا ۋاقىتتا قايتۇرىدۇ
- `i18nBootCode(opts)`：ئورتاق ئىشلىتىلىدىغان `langConf` ۋە `/_i18n_watch` تەرەققىيات كۆزىتىش يېتەكچى كودىنى ھاسىل قىلىدۇ

### stylCheck ۋە stylCompile

`@webc.site/rsbuild/stylCheck.js` دىن كىرگۈزۈلىدۇ:

- `stylCheck(code, file_path)`：بارلىق `/_.styl` بىلەن تۈگەيدىغان ھۆججەتلەردە `@import` قائىدىسى بار-يوقلۇقىنى تەكشۈرىدۇ؛ كومپونېنتلار ئارا نەقىل كۆرسىتىش بايقالسا، قۇرۇلمىلىق خاتالىق چىقىرىپ، `_.js` ئىچىدە كىرگۈزۈشنى ئەسكەرتىدۇ
- `stylCompile(code, file_path, compress = false)`：ئاۋۋال `stylCheck` نى ئىجرا قىلىپ، ئاندىن [Stylus](https://stylus-lang.com/) ئارقىلىق ساپ CSS سىزىقىغا تەرجىمە قىلىدۇ
