# @webc.site/rsbuild

Адзінкавы набор плагінаў [Rsbuild](https://rsbuild.dev/) і middleware сервера развіцця для двухбаковай зборкі (Web і [Lynx](https://lynxjs.org/)).

Забяспечвае кампіляцыю Stylus і праверку межкампанентных абмежаванняў стылю, рэальна-часовае перапісанне макраў `$i18n`, інтэрфейс запытаў мовных пакетаў у рэжыме развіцця з хат-абнаўленнем пры змяненні файлаў, а таксама інтэрфейс індэксу рэсурсаў сайта-паказалкі кампанентаў.

## Выкарыстанне

Дэманстрацыя з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Стварэнне Web Rsbuild-канфігурацыі з middleware развіцця сайта-паказалкі
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Стварэнне Lynx Rsbuild-канфігурацыі з SSE-каналом перазарадкі
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Праверка правілаў стылю кампанентаў (забарона паміжкампанентнага @import у _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Інтэрфейсы

### rsbuildConf

`await rsbuildConf(opts)` стварае поўны аб'ект Rsbuild-канфігурацыі:

- Агульныя опцыі: `cwd`, `target` (`'web'` або `'lynx'`), `entry`, `out_dir` (па змаўчанні `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Уласныя опцыі Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Пры выбары `target: 'lynx'` загружаецца [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), `@webc.site/web`, `clip.js` і `scroll.js` аўтаматычна перанакіруюцца на адпаведныя рэалізацыі ў [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) і наладжваецца стратэгія разбіцця па пакетах `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` і шлях да сталага патоку падзей `I18N_WATCH_PATH` (`'/_i18n_watch'`) экспартуюцца са зыходнага ўваходу па змаўчанні:

- Перад канвертацыяй `.styl` выконваецца `stylCheck`
- Пры канвертацыі `.js`-модуляў, якія змяшчаюць `$i18n`, вярхоўня вызначаецца кампанент `i18n/<from_lang>/_.nt` і выклікаецца `i18nTransform`
- У сервер развіцця ўбудаваны інтэрфейс кампіляцыі па патрэбе `/_i18n/<comp_key>/<lang>.js` і SSE-канал маніторынгу файлаў `.nt`

### stylCheck і stylCompile

Імпартаецца з `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: праверка ўсіх файлаў, якія заканчваюцца на `/_.styl`, на наяўнасць правілаў `@import`; пры выяўленні паміжкампанентных адсылак выдасыца структураваная памылка з рэкамендацыяй імпартаваць у `_.js`
- `stylCompile(code, file_path, compress = false)`: спачатку выконваецца `stylCheck`, потым кампіляцыя ў чысты CSS-радок праз [Stylus](https://stylus-lang.com/)

### pluginLynxReload і lanIpFind

Імпартаецца з `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: рэгістрацыя SSE-канца `RELOAD_PATH` (`'/_webc_reload'`), пасля кожнай інкрэментальнай кампіляцыі Lynx без памылак выштурхванне `data: reload` у хост-кліент
- `lanIpFind()`: вяртае першы не-петлявы IPv4-адрас лакальнай сеткі, каб на мабільным прыладзе можна было сканаваць QR-код або ўвесці адрас адладкі

### Інструменты і плагіны сайта-паказалкі

Імпартаецца з `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: у рэжыме развіцця сайта-паказалкі інтэрцыя `/ls/<lang>.json` і `/doc/<Comp>/<lang>.md` з дынамічным вяртаннем спісу кампанентаў і дакументацыі
- Дапаможныя экспарты: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
