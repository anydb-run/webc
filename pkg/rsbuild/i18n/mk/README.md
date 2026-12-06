# @webc.site/rsbuild

Пакет приклучоци и среден софтвер за развојен сервер за едновремено градење за Web и [Lynx](https://lynxjs.org/) со [Rsbuild](https://rsbuild.dev/).

Одговара за монтирање на компилирање со Stylus и проверка на ограничувања на стилот меѓу компоненти, реално време преписување на макрото `$i18n`, обезбедување на интерфејс за барање јазични пакети во фаза на развој и топло освежување при промени на датотеки, како и интерфејс за индекс на ресурси на страницата за прикажување компоненти.

## Употреба

Демото потекнува од [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерирајте Web Rsbuild-конфигурација со среден софтвер за развој на страницата за прикажување
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Генерирајте Lynx Rsbuild-конфигурација со SSE-канал за презагружување
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Проверете ги правилата за стил на компонентите (забрането е меѓукомпонентно @import во _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Интерфејси

### rsbuildConf

`await rsbuildConf(opts)` генерира целосен објект на Rsbuild-конфигурација:

- Општи опции: `cwd`, `target` (`'web'` или `'lynx'`), `entry`, `out_dir` (стандардно `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Опции специфични за Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Кога е избрано `target: 'lynx'`, се вчитува [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), а `@webc.site/web`, `clip.js` и `scroll.js` автоматски се пренасочуваат кон соодветните реализации во [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) и се конфигурира стратегија за поделба на пакети `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` и патеката на постојаниот тек на настани `I18N_WATCH_PATH` (`'/_i18n_watch'`) се извезуваат од стандардната влезна точка:

- Пред конвертирање на `.styl` се извршува `stylCheck`
- При конвертирање на `.js`-модули што содржат `$i18n`, се локацира нагоре до `i18n/<from_lang>/_.nt` на компонентата и се повикува `i18nTransform`
- Развојниот сервер вградува интерфејс `/_i18n/<comp_key>/<lang>.js` за компилирање по барање и SSE-испратки за следење на `.nt` датотеки

### stylCheck и stylCompile

Се импортира од `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Проверува дали во сите датотеки што завршуваат со `/_.styl` постојат `@import` правила; при откривање меѓукомпонентна референца исфрла структурирана грешка и упатува на импортирање во `_.js`
- `stylCompile(code, file_path, compress = false)`: Прво го извршува `stylCheck`, а потоа компајлира со [Stylus](https://stylus-lang.com/) во чист CSS-стринг

### pluginLynxReload и lanIpFind

Се импортира од `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Регистрира SSE-крајна точка `RELOAD_PATH` (`'/_webc_reload'`); по секое инкрементално Lynx-компилирање без грешки испраќа `data: reload` до хост-клиентот
- `lanIpFind()`: Враќа ја првата локална IPv4-адреса што не е повратна, за скенирање со мобилен уред или внесување на адресата за дебагирање

### Алатки и приклучоци за страницата за прикажување

Се импортира од `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: Во режим на развој на страницата за прикажување ги пресретнува `/ls/<lang>.json` и `/doc/<Comp>/<lang>.md` и динамички враќа список на компоненти и документација
- Помошни извози: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
