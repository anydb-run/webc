# @webc.site/rsbuild

ប្រព័ន្ធប្រែកូដ [Rsbuild](https://rsbuild.dev/) សម្រាប់ webc រួមជាមួយកម្មវិធីពិនិត្យរចនា និងកម្មវិធីបង្កើតកូដ boot រួម។

ទទួលខុសត្រូវក្នុងការតំឡើងការប្រែកូដ Stylus និងការពិនិត្យកំហិតរចនាខ្វែងសមាសធាតុ កែសម្រួលម៉ាគ្រូ `$i18n` តាមព្រំដែនសមាសធាតុ/ការបង្ហាញ ផ្តល់កញ្ចប់ភាសាតាមតម្រូវការក្នុងដំណាក់កាលអភិវឌ្ឍន៍ និងប្រេសអ៊ីនទ្រែហ្វ SSE រៀនកក់ ព្រមទាំងបង្កើតផ្ទាំងផ្លូវ runtime និងកូដ boot។

## ប្រើប្រាស់

Demo មកពី [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js)៖

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// បង្កើតកំណត់ដែលមាន plug-in ប្រែកូដ WebC Stylus និង $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// ក្រឡាច័ត្រ style rules របស់ component (ហាម @import cross-component នៅក្នុង _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts)` បង្កើតវត្ថុការកំណត់ Rsbuild ពេញលេញ៖

- ជម្រើសទូទៅ៖ `cwd`、`entry`、`out_dir`（លំនាំដើម `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- ជម្រើសលទ្ធផល និងទំព័រ៖ `html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` និងផ្លូវ event stream `I18N_WATCH_PATH`（`'/_i18n_watch'`）និងសម្ភារ់បរិច្ចាគ `compDirFind`、`devLangLoad` ត្រូវបាននាំចេញពីចំណុចចូលលំនាំដើម៖

- ប្រើ `stylCheck` មុនពេល transform `.styl`
- ពេលប្រែកូដម៉ូឌុល `.js` ដែលមាន `$i18n` កំណត់ទីតាំង `i18n/<from_lang>/_.nt` ដែលជិតបំផុតក្នុងទិសដៅលើ (និងកាត់ផ្តាច់ស្វ័យប្រវែងនៅព្រំដែនថតិទស `demo/` ដើម្បីទប់ស្កាត់ឯកសារបង្ហាញហ៊ានព្រំដែនប្រើពាក្យសមាសធាតុខុស)
- ក្នុងម៉ូដផលិតកម្ម ពាក្យកញ្ចប់ចម្បងទៅ `manifest` ប្រែកូដជា `i18nReg` កញ្ចប់បង្ហាញទៅ `demo_manifest` ប្រែកូដជា `i18nComp` ។ ម៉ាស៊ីនបម្រើការអភិវឌ្ឍន៍មានបង្ហាញ `/_i18n/<comp_key>/<lang>.js` ប្រេសអ៊ីនទ្រែហ្វប្រែកូដតាមតម្រូវការ និងការតាមដានឯកសារ `.nt` SSE push

### boot និង runtimeMapBuild

នាំចូលពី `@webc.site/rsbuild/boot.js`៖

- `runtimeMapBuild()`：វិភាគផ្លូវពិតប្រាកដរបស់ `@webc.site/i18n` និងឧបករណ៍បញ្ចូល CSS ក្នុងខ្លួន ហើយត្រឡប់ Rsbuild `alias` និង `dl_map` សម្រាប់ការបង្កើត `dl` ជាមួយគ្នា
- `i18nBootCode(opts)`៖ បង្កើត `langConf` រួម និងកូដ boot ការតាមដានអភិវឌ្ឍន៍ `/_i18n_watch`

### stylCheck និង stylCompile

Import ពី `@webc.site/rsbuild/stylCheck.js`៖

- `stylCheck(code, file_path)`៖ ក្រឡាច័ត្រថា file គ្រប់ដែលបញ្ចប់ដោយ `/_.styl` មាន `@import` rules ឬទេ បើរកឃើញ cross-component reference នឹង throw structured error និង advise ឱ្យ import នៅក្នុង `_.js`
- `stylCompile(code, file_path, compress = false)`៖ ប្រើ `stylCheck` មុនសិន រួចប្រើ [Stylus](https://stylus-lang.com/) compile ទៅ string CSS សុទ្ធសាធ
