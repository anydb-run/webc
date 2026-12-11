# @webc.site/rsbuild

Плагін кампіляцыі, праверкі стыляў і генератар агульнага загрузачнага кода для webc на аснове [Rsbuild](https://rsbuild.dev/).

Адказвае за падключэнне кампіляцыі Stylus і праверкі абмежаванняў стыляў паміж кампанентамі, перапісванне макраў `$i18n` паводле межаў кампанента/дэманстрацыі, забеспячэнне патрэбных пакетаў моў у рэжыме распрацоўкі і інтэрфейсу гарачага абнаўлення праз SSE, а таксама генераванне адпаведнасцей шляхоў часу выканання і загрузачнага кода.

## Выкарыстанне

Дэманстрацыя з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генеруе канфігурацыю з плагінамі кампіляцыі WebC Stylus і $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Праверка правілаў стылю кампанентаў (забарона паміжкампанентнага @import у _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Інтэрфейсы

### rsbuildConf

`rsbuildConf(opts)` стварае поўны аб'ект канфігурацыі Rsbuild:

- Агульныя опцыі: `cwd`, `entry`, `out_dir` (па змаўчанні `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Опцыі выхаду і старонак: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, шлях патоку падзей `I18N_WATCH_PATH` (`'/_i18n_watch'`) і дапаможныя функцыі `compDirFind`, `devLangLoad` экспартуюцца са стандартнай кропкі ўваходу:

- Перад канвертацыяй `.styl` выконваецца `stylCheck`
- Пры пераўтварэнні модуляў `.js`, якія змяшчаюць `$i18n`, у пошуку найбліжэйшага файла `i18n/<from_lang>/_.nt` рухаюцца ўверх і аўтаматычна спыняюцца на мяжы каталога `demo/`, каб прадухіліць выпадковае выкарыстанне тэрмінаў асноўнага кампанента дэманстрацыйнымі файламі)
- У рэжыме вытворчасці тэрміны асноўнага пакета кампілююцца праз `manifest` у `i18nReg`, а дэманстрацыйнага — праз `demo_manifest` у `i18nComp`; у распрацоўчым серверы ўбудаваны інтэрфейс кампіляцыі на патрабаванне `/_i18n/<comp_key>/<lang>.js` і SSE-паштаны для маніторынгу файлаў `.nt`

### boot і runtimeMapBuild

Імпартаваць з `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: разбірае рэальныя шляхі `@webc.site/i18n` і ўбудаванага ін’ектара CSS, адначасова вяртае Rsbuild `alias` і `dl_map` для зборкі `dl`
- `i18nBootCode(opts)`: генеруе агульныя `langConf` і загрузачны код для маніторынгу ў рэжыме распрацоўкі праз `/_i18n_watch`

### stylCheck і stylCompile

Імпартаецца з `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: праверка ўсіх файлаў, якія заканчваюцца на `/_.styl`, на наяўнасць правілаў `@import`; пры выяўленні паміжкампанентных адсылак выдасыца структураваная памылка з рэкамендацыяй імпартаваць у `_.js`
- `stylCompile(code, file_path, compress = false)`: спачатку выконваецца `stylCheck`, потым кампіляцыя ў чысты CSS-радок праз [Stylus](https://stylus-lang.com/)
