# @webc.site/rsbuild

Web жана [Lynx](https://lynxjs.org/) платформаларында эки тараптуу курууга арналган [Rsbuild](https://rsbuild.dev/) плагиндеринин жана иштеп чыгуу серверинин middleware'инин бирдиктүү топтомун.

Stylus компиляциясын жана компоненттер аралык стиль чектөөлөрүн текшерүүнү орнотууга, `$i18n` макронун реалдуу убакытта кайра жазууга, иштеп чыгуу учурунда тил пакеттерин сурап алуу интерфейсин жана файлдар өзгөргөндө ысык жаңыртууну камсыздоого, ошондой эле компоненттер көрсөтмө сайтынын ресурстар индекси интерфейсин берүүгө жооптуу.

## Колдонуу

Демону [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) файлынан алынган:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Көрсөтмө сайтынын иштеп чыгуу middleware'и менен Web үчүн Rsbuild конфигурациясын түзүү
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE аркылуу кайра жүктөө каналы менен Lynx үчүн Rsbuild конфигурациясын түзүү
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Компоненттердин стиль эрежелерин текшерүү (_.styl файлдарында компоненттер аралык @import колдонууга тыюу салынат)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфейстер

### rsbuildConf

`await rsbuildConf(opts)` толук Rsbuild конфигурациясынын объектисин түзөт:

- Жалпы параметрлер: `cwd`, `target` (`'web'` же `'lynx'`), `entry`, `out_dir` (дефолту `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web үчүн гана параметрлер: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` тандалганда [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) жүктөлөт; `@webc.site/web`, `clip.js` жана `scroll.js` автоматтык түрдө [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) пакетинин тиешелүү ишке ашырылышына багытталып, `all-in-one` бөлүштүрүү стратегиясы жөндөлөт

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` жана туруктуу окуя агымынын жолу `I18N_WATCH_PATH` (`'/_i18n_watch'`) дефолттуу киргизүү чекитинен экспорттолот:

- `.styl` файлдарын өзгөртүүдөн мурун `stylCheck` аткарылат
- `$i18n` камтылган `.js` модулдарын өзгөртүүдө, компоненттин `i18n/<from_lang>/_.nt` файлы жогору багытта изделет жана `i18nTransform` чакырылат
- Иштеп чыгуу серверине `/_i18n/<comp_key>/<lang>.js` керек болгондо компиляциялоо интерфейси жана `.nt` файлдарын көзөмөлдөөчү SSE-жөнөтүү интеграцияланган

### stylCheck жана stylCompile

`@webc.site/rsbuild/stylCheck.js` файлынан импорттоо:

- `stylCheck(code, file_path)`: `/_.styl` менен аяктаган бардык файлдарда `@import` эрежелери бар-жогун текшерет; компоненттер аралык шилтеме табылса, түзүмдүү ката чыгарып, аны `_.js` файлынан импорттоону сунуштайт
- `stylCompile(code, file_path, compress = false)`: адегенде `stylCheck` аткарылып, андан соң [Stylus](https://stylus-lang.com/) аркылуу таза CSS сабына компиляцияланат

### pluginLynxReload жана lanIpFind

`@webc.site/rsbuild/lynxReload.js` файлынан импорттоо:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE чекитин каттайт; Lynx ар бир инкременттүү жана катасыз компиляцияланган сайын, аны колдоно турган кардарга `data: reload` жөнөтөт
- `lanIpFind()`: жергиликтүү компьютердин эң биринчи ээлебеген IPv4 локалдык тармак адресин кайтарат; аны мобилдик түзмөктөр QR-кодду сканерлөө же иштетүү адресин кол менен киргизүү үчүн колдонууга болот

### Көрсөтмө сайтынын куралдары жана плагиндери

`@webc.site/rsbuild/site.js` файлынан импорттоо:

- `pluginSite({ cwd, ui_dir, from_lang })`: көрсөтмө сайтынын иштеп чыгуу режиминде `/ls/<lang>.json` жана `/doc/<Comp>/<lang>.md` сурамдарын кармап, компоненттердин тизмеси менен документациясын динамикалык түрдө кайтарат
- Көмөкчү экспорттор: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
