# @webc.site/rsbuild

WebC-ի համար նախատեսված [Rsbuild](https://rsbuild.dev/) կոմպիլյացիոն պլագին, ոճերի ստուգիչ և համընդհանուր մեկնարկային կոդի գեներատոր։

Պատասխանատու է Stylus-ի կոմպիլյացիայի և բաղադրիչների միջև ոճերի սահմանափակումների ստուգման կապակցման, `$i18n` մակրոների վերաձևակերպման՝ ըստ բաղադրիչի/ցուցադրման սահմանների, զարգացման փուլում լեզվային փաթեթների ըստ պահանջի մատակարարման և SSE տաք թարմացման ինտերֆեյսի ապահովման, ինչպես նաև ռունթայմի ուղիների քարտեզման և մեկնարկային կոդի գեներացման համար։

## Օգտագործում

Օրինակ՝ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ֆայլից.

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Գեներացնել կոնֆիգուրացիա՝ WebC Stylus-ի և $i18n կոմպիլյացիոն պլագիններով
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Կոմպոնենտի ստիլերի կանոնների ստուգում (զգուշացում _.styl-ում միջկոմպոնենտային @import-ից)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Ինտերֆեյս

### rsbuildConf

`rsbuildConf(opts)`-ը ստեղծում է Rsbuild-ի կարգավորումների ամբողջական օբյեկտ․

- Ընդհանուր տարբերակներ՝ `cwd`, `entry`, `out_dir` (ենթադրյալ՝ `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Ելքի և էջի տարբերակներ՝ `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`-ը, իրադարձությունների հոսքի ուղի `I18N_WATCH_PATH`-ը (`'/_i18n_watch'`) և օժանդակ ֆունկցիաներ `compDirFind`-ը, `devLangLoad`-ը՝ ենթադրյալ մուտքից արտահանվում են․

- `.styl` փոխարկելուց առաջ կատարվում է `stylCheck`
- `$i18n` պարունակող `.js` մոդուլները փոխակերպելիս վերև է որոնվում ամենամոտ `i18n/<from_lang>/_.nt`-ը (և `demo/` հավաքածուի սահմանին ինքնաբերաբար կտրվում է՝ խուսափելու ցուցադրման ֆայլերի կողմից բաղադրիչի հիմնական տերմինների սխալ օգտագործումից)։
- Արտադրական ռեժիմում հիմնական փաթեթի տերմինները `manifest`-ի միջոցով կոմպիլյացվում են որպես `i18nReg`, իսկ ցուցադրման փաթեթի տերմինները՝ `demo_manifest`-ի միջոցով որպես `i18nComp`․ զարգացման սերվերում ներկառուցված է `/_i18n/<comp_key>/<lang>.js` ըստ պահանջի կոմպիլյացիայի ինտերֆեյսը և `.nt` ֆայլերի դիտարկման SSE ուղարկումները։

### boot և runtimeMapBuild

Արտահանվում է `@webc.site/rsbuild/boot.js`-ից․

- `runtimeMapBuild()`：վերլուծում է `@webc.site/i18n`-ի և ներկառուցված CSS ներարկիչի իրական հասցեները՝ համաժամանակյա վերադարձնելով Rsbuild-ի `alias`-ը և `dl` կառուցման համար անհրաժեշտ `dl_map`-ը
- `i18nBootCode(opts)`․ գեներացնում է ընդհանուր `langConf`-ը և `/_i18n_watch` զարգացման դիտարկման մեկնարկային կոդը։

### stylCheck և stylCompile

Էքսպորտվում է `@webc.site/rsbuild/stylCheck.js`-ից.

- `stylCheck(code, file_path)`՝ ստուգում է բոլոր `/_.styl` վերջավորվող ֆայլերի մեջ `@import` կանոնների առկայությունը. միջկոմպոնենտային վերաբերում հայտնաբերելիս արտաձիգում է ստրուկտուրացված սխալ և խրատում է `_.js`-ում ներմուծել
- `stylCompile(code, file_path, compress = false)`՝ նախ կատարում է `stylCheck`՝ արդյունքում [Stylus](https://stylus-lang.com/) օգտագործելով կոմպիլացում է մաքուր CSS շարադրություն
