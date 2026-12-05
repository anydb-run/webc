# @webc.site/rsbuild

Web һәм [Lynx](https://lynxjs.org/) ике очлы төзелеш өчен бердәм [Rsbuild](https://rsbuild.dev/) плагиннары җыелмасы һәм dev-серверның арадаш программасы.

Stylus компиляциясен һәм компонентара стиль чикләүләрен тикшерүне тоташтыру, `$i18n` макросын реаль вакытта үзгәртү, эшләү вакытында тел пакетын сорау интерфейсын һәм файл үзгәргәндә кайнар яңартуны тәэмин итү, шулай ук компонентлар күргәзмә сайтының ресурс индекслау интерфейсы.

## Куллану

Демо [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) файлыннан алынган:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Күргәзмә сайтының dev-сервер арадаш программасы белән Web Rsbuild конфигурациясен булдыру
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // SSE яңарту каналы белән Lynx Rsbuild конфигурациясен булдыру
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Компонент стиль кагыйдәләрен тикшерү (_.styl эчендә компонентлар арасында @import тыела)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфейслар

### rsbuildConf

`await rsbuildConf(opts)` тулы Rsbuild конфигурация объектын булдыра:

- Гомуми опцияләр: `cwd`, `target` (`'web'` яки `'lynx'`), `entry`, `out_dir` (килешү буенча `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web өчен махсус опцияләр: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- `target: 'lynx'` сайланганда [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) йөкләнә, `@webc.site/web`, `clip.js` һәм `scroll.js` автоматик рәвештә [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) тиешле реализациясенә юнәлтелә һәм `all-in-one` кодны бүлү стратегиясе көйләнә

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` һәм даими вакыйгалар агымы юлы `I18N_WATCH_PATH` (`'/_i18n_watch'`) килешү буенча керү ноктасыннан экспортлана:

- `.styl` файлларын үзгәртү алдыннан `stylCheck` башкарыла
- `$i18n` булган `.js` модульне үзгәрткәндә, югарыга таба эзләп компонентның `i18n/<from_lang>/_.nt` файлы билгеләнә һәм `i18nTransform` чакырыла
- Dev-серверның эченә `/_i18n/<comp_key>/<lang>.js` ихтыяҗ буенча компиляцияләү интерфейсы һәм `.nt` файлларын күзәтеп SSE җибәрү кертелгән

### stylCheck һәм stylCompile

`@webc.site/rsbuild/stylCheck.js` файлыннан импортлана:

- `stylCheck(code, file_path)`: `/_.styl` белән тәмамланучы барлык файлларда `@import` кагыйдәләре бармы-юкмы икәнен тикшерә; компонентлар арасындагы сылтама табылса, структуралаштырылган хата ыргыта һәм `_.js` эчендә импортларга күрсәтмә бирә
- `stylCompile(code, file_path, compress = false)`: башта `stylCheck` башкара, аннары [Stylus](https://stylus-lang.com/) ярдәмендә саф CSS юлына компиляцияли

### pluginLynxReload һәм lanIpFind

`@webc.site/rsbuild/lynxReload.js` файлыннан импортлана:

- `pluginLynxReload()`: `RELOAD_PATH` (`'/_webc_reload'`) SSE очын теркәй, һәр Lynx инкременталь хатасыз компиляциядән соң хост-клиентка `data: reload` җибәрә
- `lanIpFind()`: җирле машинаның беренче loopback булмаган IPv4 локаль челтәр адресын кайтара; мобиль җайланмаларда QR-код сканерлау яки отладка адресын кертү өчен кулланыла

### Күргәзмә сайты кораллары һәм плагиннары

`@webc.site/rsbuild/site.js` файлыннан импортлана:

- `pluginSite({ cwd, ui_dir, from_lang })`: күргәзмә сайтының үсеш режимында `/ls/<lang>.json` һәм `/doc/<Comp>/<lang>.md` сорауларын тотып кала һәм компонентлар исемлеге белән документларны динамик рәвештә кайтара
- Ярдәмче экспортлар: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
