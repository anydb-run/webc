# @webc.site/rsbuild

ជា plugin collection និង middleware សម្រាប់សេវាកម្ម development server របស់ [Rsbuild](https://rsbuild.dev/) ដែលផ្តល់នូវការ build ទីវាល Web និង [Lynx](https://lynxjs.org/) ដោយមានភាពស្តង់ដារ។

មានតួនាទីក្នុងការ mount Stylus compilation និងការក្រឡាច័ត្រ constraint រចនាបថ cross-component, ការ rewrite macro `$i18n` ពេល real-time, ការ supply interface សម្រាប់ការ request បន្តប់ភាសា ក្នុង development កាល និង hot refresh ពេលមានការផ្លាស់ប្តូរ file, ក៏ដូចជា interface ឥណទន resource សម្រាប់វេទិកាបង្ហាញ component។

## ប្រើប្រាស់

Demo មកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)៖

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// បង្កើត config Rsbuild Web ដែលមាន middleware សេវាកម្ម development វេទិកាបង្ហាញ
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // បង្កើត config Rsbuild Lynx ដែលមាន SSE reload channel
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// ក្រឡាច័ត្រ style rules របស់ component (ហាម @import cross-component នៅក្នុង _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` បង្កើត config object Rsbuild ពេញលេញ៖

- Options រួមបញ្ចូល៖ `cwd`、`target`（`'web'` ឬ `'lynx'`）、`entry`、`out_dir`（by default `'dist'`）、`from_lang`、`is_prod`、`manifest`、`define`、`extra_plugins`、`extra_alias`
- Options ពិសេសសម្រាប់ Web៖ `html_template`、`dist_root`、`asset_prefix`、`clean_dist`
- ពេល select `target: 'lynx'` ឬ [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) នាំ `@webc.site/web`、`clip.js` និង `scroll.js` ទៅ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) implementation ត្រូវគ្នា ហើយ configure `all-in-one` ក្បួន chunking

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` និង event stream ពេញមួយពេល path `I18N_WATCH_PATH`（`'/_i18n_watch'`）ត្រូវ export ពី default entry៖

- ប្រើ `stylCheck` មុនពេល transform `.styl`
- ពេល transform `.js` module ដែលមាន `$i18n` រក component `i18n/<from_lang>/_.nt` ឡើងលើ ហើយប្រើ `i18nTransform`
- Development server មាន embedded interface `/_i18n/<comp_key>/<lang>.js` សម្រាប់ compile on-demand និង SSE push សម្រាប់ `.nt` file watching

### stylCheck និង stylCompile

Import ពី `@webc.site/rsbuild/stylCheck.js`៖

- `stylCheck(code, file_path)`៖ ក្រឡាច័ត្រថា file គ្រប់ដែលបញ្ចប់ដោយ `/_.styl` មាន `@import` rules ឬទេ បើរកឃើញ cross-component reference នឹង throw structured error និង advise ឱ្យ import នៅក្នុង `_.js`
- `stylCompile(code, file_path, compress = false)`៖ ប្រើ `stylCheck` មុនសិន រួចប្រើ [Stylus](https://stylus-lang.com/) compile ទៅ string CSS សុទ្ធសាធ

### pluginLynxReload និង lanIpFind

Import ពី `@webc.site/rsbuild/lynxReload.js`៖

- `pluginLynxReload()`៖ register `RELOAD_PATH`（`'/_webc_reload'`）SSE endpoint គ្រប់ពេល Lynx incremental compilation គ្មាន error នឹង push `data: reload` ទៅ host client
- `lanIpFind()`៖ កembalikan កន្លែង IPv4 LAN មិនជា loopback ដំបូងនៃកុំព្យូទ័រ សម្រាប់ឧបករណ៍ mobile ប្រើ QR code ឬបញ្ចូល debug address

### ឧបករណ៍ និង plugin សម្រាប់វេទិកាបង្ហាញ

Import ពី `@webc.site/rsbuild/site.js`៖

- `pluginSite({ cwd, ui_dir, from_lang })`៖ ក្នុង development mode របស់វេទិកាបង្ហាញ intercept `/ls/<lang>.json` និង `/doc/<Comp>/<lang>.md` ដើម្បី return បញ្ជី component និង documentation ប្រកបដោយ dynamic
- Auxiliary exports៖ `DEFAULT_SITE`、`siteCompScan`、`siteLangScan`、`docRead`、`briefFromMd`、`lsBuild`、`catalogCodeGen`
