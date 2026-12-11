# @webc.site/rsbuild

Webc өчен [Rsbuild](https://rsbuild.dev/) компиляциясе плагиннары, стиль тикшергече һәм уртак башлангыч код генераторы.

Stylus компиляциясен һәм компонентлар арасындагы стиль чикләүләрен тикшерүне эшкәртә, `$i18n` макросын компонент/demo чикләре буенча үзгәртә, эшләү чорында ихтыяҗ буенча тел пакетларын тәэмин итә һәм SSE аша җылы яңарту интерфейсын бирә, шулай ук эш вакытындагы юллар картасын һәм башлангыч кодны генерацияли.

## Куллану

Демо [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) файлыннан алынган:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus һәм $i18n компиляциясе плагиннары белән конфигурация генерацияләү
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Компонент стиль кагыйдәләрен тикшерү (_.styl эчендә компонентлар арасында @import тыела)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфейслар

### rsbuildConf

`rsbuildConf(opts)` тулы Rsbuild конфигурация объектын булдыра:

- Гомуми параметрлар: `cwd`, `entry`, `out_dir` (килешенгәнчә `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Чыгарылыш һәм бит параметрлары: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, вакыйгалар агымы юлы `I18N_WATCH_PATH` (`'/_i18n_watch'`), шулай ук ярдәмче функцияләр `compDirFind`, `devLangLoad` килешенгән керү ноктасыннан экспортлана:

- `.styl` файлларын үзгәртү алдыннан `stylCheck` башкарыла
- `$i18n` булган `.js` модульләрен үзгәрткәндә, иң якын `i18n/<from_lang>/_.nt` файлына югарыга таба эзләү башлана (`demo/` каталогы чигендә автоматик туктатыла, demo файлларының компонентның үз эчке терминын чик артып ялгыш куллануын булдырмак)
- Җитештерү режимында төп пакет термины `manifest` аша `i18nReg` итеп компиляцияләнә, ә demo пакеты `demo_manifest` аша `i18nComp` итеп компиляцияләнә; эшләү серверы эчендә `/_i18n/<comp_key>/<lang>.js` аша ихтыяҗ буенча компиляция интерфейсы һәм `.nt` файлларын күзәтүче SSE тапшыру урнаштырылган

### boot һәм runtimeMapBuild

`@webc.site/rsbuild/boot.js` файлыннан импорт:

- `runtimeMapBuild()`: `@webc.site/i18n` һәм эчке CSS инжекторының чын юлларын анализлый, синхрон рәвештә Rsbuild өчен `alias` һәм `dl` төзелеше өчен `dl_map` кайтара
- `i18nBootCode(opts)`: уртак `langConf` һәм `/_i18n_watch` эшләү күзәтүе өчен башлангыч код генерацияли

### stylCheck һәм stylCompile

`@webc.site/rsbuild/stylCheck.js` файлыннан импортлана:

- `stylCheck(code, file_path)`: `/_.styl` белән тәмамланучы барлык файлларда `@import` кагыйдәләре бармы-юкмы икәнен тикшерә; компонентлар арасындагы сылтама табылса, структуралаштырылган хата ыргыта һәм `_.js` эчендә импортларга күрсәтмә бирә
- `stylCompile(code, file_path, compress = false)`: башта `stylCheck` башкара, аннары [Stylus](https://stylus-lang.com/) ярдәмендә саф CSS юлына компиляцияли
