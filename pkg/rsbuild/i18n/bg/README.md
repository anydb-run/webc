# @webc.site/rsbuild

Обединени [Rsbuild](https://rsbuild.dev/) плъгини и middleware за разработка сървър, обслужващи изграждането както на Web, така и на [Lynx](https://lynxjs.org/).

Отговорни за монтиране на компилиране на Stylus и проверка на междукомпонентни стилови ограничения, преразписване на макроси `$i18n` в реално време, осигуряване на интерфейс за заявки за езикови пакети и горещо презареждане при промяна на файлове в режим на разработка, както и на интерфейс за индекс на ресурси на сайта за презентация на компоненти.

## Използване

Демонстрация от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генериране на Web Rsbuild конфигурация с middleware за разработка на сайта за презентация
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Генериране на Lynx Rsbuild конфигурация с SSE канал за презареждане
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Валидиране на правила за стилове на компоненти (межкампонентното @import в _.styl е забранено)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфейс

### rsbuildConf

`await rsbuildConf(opts)` генерира пълен обект на Rsbuild конфигурацията:

- Общи опции: `cwd`, `target` (`'web'` или `'lynx'`), `entry`, `out_dir` (по подразбиране `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Специфични за Web опции: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- При избор на `target: 'lynx'` се зарежда [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), който автоматично пренасочва `@webc.site/web`, `clip.js` и `scroll.js` към съответните имплементации в [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) и конфигурира `all-in-one` стратегия за разделяне на пакети

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` и постоянният път за поток от събития `I18N_WATCH_PATH` (`'/_i18n_watch'`) се експортират от основния вход:

- Изпълнение на `stylCheck` преди превръщане на `.styl`
- При превръщане на `.js` модул, съдържащ `$i18n`, се локализира `i18n/<from_lang>/_.nt` нагоре в дървото и се извиква `i18nTransform`
- Разработъчният сървър вгражда интерфейс за компилиране по поискване на `/_i18n/<comp_key>/<lang>.js` и SSE излъчване при промяна на `.nt` файлове

### stylCheck и stylCompile

Импортиране от `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Проверява дали във файлове, завършващи с `/_.styl`, присъства правило `@import`; при межкампонентно препосочване хвърля структурирана грешка и подсказва импортиране в `_.js`
- `stylCompile(code, file_path, compress = false)`: Първо изпълнява `stylCheck`, после компилира в чист CSS низ чрез [Stylus](https://stylus-lang.com/)

### pluginLynxReload и lanIpFind

Импортиране от `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Регистрира SSE краище `RELOAD_PATH` (`'/_webc_reload'`), което при всяка успешна инкрементална Lynx компилация изпраща `data: reload` към домакинския клиент
- `lanIpFind()`: Връща първия не-цикличен IPv4 адрес на локалната мрежа на текущата машина, за да могат мобилни устройства да сканират QR код или да въведат адрес за дебъгване

### Инструменти и плъгини за сайта за презентация

Импортиране от `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: В режим на разработка на сайта за презентация пресича `/ls/<lang>.json` и `/doc/<Comp>/<lang>.md` и динамично връща списъка на компонентите и документацията
- Вспомогателни експорти: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
