# @webc.site/rsbuild

[Rsbuild](https://rsbuild.dev/) პლაგინთა კრებული და dev-server middleware, რომელიც აერთიანებს Web და [Lynx](https://lynxjs.org/) ორმაგი build-ის პროცესს.

მოუწესებია Stylus კომპილაციას და კომპონენტებს შორის სტილის შეზღუდვების შემოწმებას, `$i18n` მაკროების real-time რედაქტირებას, dev-პერიოდში ენობრივი პაკეტის მოთხოვნის ინტერფეისს და ფაილის ცვლილებების hot-reload-ს, ასევე კომპონენტების დემონსტრაციის საიტის რესურსების ინდექსის ინტერფეისს.

## გამოყენება

მაგალითი [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) ფაილიდან:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Web Rsbuild კონფიგურაციის გენერაცია, დემონსტრაციის საიტის dev-middleware-ით
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Lynx Rsbuild კონფიგურაციის გენერაცია SSE reload-არხით
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// კომპონენტის სტილის წესების ვალიდაცია (კომპონენტებს შორის @import დაშვებული არ არის _.styl ფაილებში)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## ინტერფეისი

### rsbuildConf

`await rsbuildConf(opts)` ქმნის სრულ Rsbuild კონფიგურაციის ობიექტს:

- ზოგადი ოფციები: `cwd`, `target` (`'web'` ან `'lynx'`), `entry`, `out_dir` (ნაგულისხმევ მნიშვნელობა: `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-ის ექსკლუზიური ოფციები: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` არჩევას იტვირთება [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin); `@webc.site/web`, `clip.js` და `scroll.js` ავტომატურად გადამისამართდება [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) შესაბამის რეალიზაციებზე და მითითდება `all-in-one` chunking სტრატეგია

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` და მუდმივი event-stream გზა `I18N_WATCH_PATH` (`'/_i18n_watch'`) ექსპორტირებულია default entry-დან:

- `.styl`-ის ტრანსფორმაციის წინ ივრცელებება `stylCheck`
- `$i18n`-ს შემატებით `.js` მოდულის ტრანსფორმაციისას, ზემოთ იძებნება კომპონენტის `i18n/<from_lang>/_.nt` და იკვითება `i18nTransform`
- dev-სერვერში ჩაშენებულია `/_i18n/<comp_key>/<lang>.js` on-demand კომპილაციის ინტერფეისი და `.nt` ფაილების სმენის SSE push-არხი

### stylCheck და stylCompile

`@webc.site/rsbuild/stylCheck.js`-დან იმპორტი:

- `stylCheck(code, file_path)`: შემოწმებს ყველა `/_.styl`-ზე მთავრება მისაბრუნველ ფაილში `@import` წესის არსებობას; კომპონენტებს შორის მითხვემის პოვნისას ამოყრის სტრუქტურულ შეცდომას და იგვირნებს, რომ `_.js`-ში უნდა შესრულდეს import
- `stylCompile(code, file_path, compress = false)`: ჯერ ივრცელებს `stylCheck`-ს, შემდეგ [Stylus](https://stylus-lang.com/) მეშვეობით კომპილაციას pure CSS სტრიქუნად

### pluginLynxReload და lanIpFind

`@webc.site/rsbuild/lynxReload.js`-დან იმპორტი:

- `pluginLynxReload()`: რეგისტრირებს `RELOAD_PATH` (`'/_webc_reload'`) SSE endpoint-ს; ყოველი Lynx ინკრემენტული, შეცდომა-მუხრის კომპილაციის შემდეგ უგზავნის host-კლიენტს `data: reload`
- `lanIpFind()`: დაუბრუნებს მოდის მანქანის პირველ არა-loopback IPv4 LAN მისამართს, მობილური მოწყობილობის QR კოდის სკანირების ან debug მისამართის შესატანად

### დემონსტრაციის საიტის ინსტრუმენტები და პლაგინები

`@webc.site/rsbuild/site.js`-დან იმპორტი:

- `pluginSite({ cwd, ui_dir, from_lang })`: დემონსტრაციის საიტის dev-რეჟიმში intercept-ავს `/ls/<lang>.json` და `/doc/<Comp>/<lang>.md` მოთხოვნებს და დინამიურად დაუბრუნებდა კომპონენტების სია და დოკუმენტაციას
- დახმარებითი ექსპორტები: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
