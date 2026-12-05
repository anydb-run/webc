# @webc.site/rsbuild

Միասնական [Rsbuild](https://rsbuild.dev/) պլագինների հավաքածու և զարգացման սերվերի միջնաճամբ Web-ի և [Lynx](https://lynxjs.org/) երկվեկայյին կառուցման համար.

Դիմավորում է Stylus կոմպիլացիան և միջկոմպոնենտային ստիլերի սահմանափակումների ստուգումը, `$i18n` մակրոի իրական ժամանակային վերափոխումը, զարգացման փուլի բարբառի փաթեթի պահանջման ինտերֆեյսն ու ֆայլի փոփոխության ջերմ վերաբեռնումը, ինչպես նաև կոմպոնենտների Ցուցադրական կայքի ռեսուրսների ինդեքսի ինտերֆեյսը.

## Օգտագործում

Օրինակ՝ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ֆայլից.

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Web Rsbuild կոնֆիգուրացիա Ցուցադրական կայքի զարգացման միջնաճամբով
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Lynx Rsbuild կոնֆիգուրացիա SSE վերաբեռնման փոխանցմամբ
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Կոմպոնենտի ստիլերի կանոնների ստուգում (զգուշացում _.styl-ում միջկոմպոնենտային @import-ից)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Ինտերֆեյս

### rsbuildConf

`await rsbuildConf(opts)`-ը ձևավորում է ամբողջական Rsbuild կոնֆիգուրացիոն օբյեկտ.

- Ընդհանուր օպցիաներ՝ `cwd`՝ `target` (`'web'` կամ `'lynx'`)՝ `entry`՝ `out_dir` (լեզու՝ `'dist'`)՝ `from_lang`՝ `is_prod`՝ `manifest`՝ `define`՝ `extra_plugins`՝ `extra_alias`
- Web-ի բացառ օպցիաներ՝ `html_template`՝ `dist_root`՝ `asset_prefix`՝ `clean_dist`
- Երբ ընտրվում է `target: 'lynx'`՝ բեռնվում է [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin)՝ ավտոմատ վերահաղորդելով `@webc.site/web`՝ `clip.js` և `scroll.js` դեպի [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) համապատասխան օբյեկտներ, և կարգավորելով `all-in-one` բաժանման ռաբարդարություն

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })`-ը և մշտական իրադարձության հոսքի ուղի `I18N_WATCH_PATH` (`'/_i18n_watch'`) արտահանվում են լեզու մուտքից.

- `.styl` փոխարկելուց առաջ կատարվում է `stylCheck`
- Երբ փոխարկվում է `$i18n` պարունակող `.js` մոդուլ՝ վերև գտնվում է կոմպոնենտի `i18n/<from_lang>/_.nt` ուղին և կոչվում է `i18nTransform`
- Զարգացման սերվերն ինքնաֆունկցիոն ունի `/_i18n/<comp_key>/<lang>.js` պահանջով կոմպիլացիայի ինտերֆեյս և `.nt` ֆայլների դիտարկման SSE հաղորդում

### stylCheck և stylCompile

Էքսպորտվում է `@webc.site/rsbuild/stylCheck.js`-ից.

- `stylCheck(code, file_path)`՝ ստուգում է բոլոր `/_.styl` վերջավորվող ֆայլերի մեջ `@import` կանոնների առկայությունը. միջկոմպոնենտային վերաբերում հայտնաբերելիս արտաձիգում է ստրուկտուրացված սխալ և խրատում է `_.js`-ում ներմուծել
- `stylCompile(code, file_path, compress = false)`՝ նախ կատարում է `stylCheck`՝ արդյունքում [Stylus](https://stylus-lang.com/) օգտագործելով կոմպիլացում է մաքուր CSS շարադրություն

### pluginLynxReload և lanIpFind

Էքսպորտվում է `@webc.site/rsbuild/lynxReload.js`-ից.

- `pluginLynxReload()`՝ ռեգիստրում է `RELOAD_PATH` (`'/_webc_reload'`) SSE վերջակի կետը. ամեն անգամ Lynx-ի ինկրեմենտային սխալազերծ կոմպիլացիայից հետո հաղորդում է `data: reload` տիրող ընդունիչին
- `lanIpFind()`՝ վերադարձնում է տեղի առաջին ոչ-հետադարձ IPv4 տեղական ցանցի հասցեն, որպեսզի շարժական սարքերը կարողանան սքանավորել կամ ձեռք տալ debug-ի հասցեն

### Ցուցադրական կայքի գործիքներ և պլագիններ

Էքսպորտվում է `@webc.site/rsbuild/site.js`-ից.

- `pluginSite({ cwd, ui_dir, from_lang })`՝ Ցուցադրական կայքի զարգացման ռեժիմում բռնում է `/ls/<lang>.json` և `/doc/<Comp>/<lang>.md`՝ արգասավորելով կոմպոնենտների ցուցակ և թվացույթ
- Օգնական արտահանումներ՝ `DEFAULT_SITE`՝ `siteCompScan`՝ `siteLangScan`՝ `docRead`՝ `briefFromMd`՝ `lsBuild`՝ `catalogCodeGen`
