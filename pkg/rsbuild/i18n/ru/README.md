# @webc.site/rsbuild

Единый набор плагинов [Rsbuild](https://rsbuild.dev/) и middleware для dev-сервера, поддерживающий сборку под две цели — Web и [Lynx](https://lynxjs.org/).

Отвечает за подключение компиляции Stylus и проверку стилистических ограничений между компонентами, переписывание макросов `$i18n` в реальном времени, предоставление dev-эндпоинтов для запроса языковых пакетов и hot-reload при изменении файлов, а также эндпоинта индекса ресурсов сайта-витрины компонентов.

## Использование

Пример из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерация конфигурации Web Rsbuild с dev-middleware сайта-витрины
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Генерация конфигурации Lynx Rsbuild с SSE-каналом перезагрузки
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Проверка правил стилей компонентов (запрет межузельного @import в _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` формирует полный объект конфигурации Rsbuild:

- Общие опции: `cwd`, `target` (`'web'` или `'lynx'`), `entry`, `out_dir` (по умолчанию `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Опции, специфичные для Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- При выборе `target: 'lynx'` загружается [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), `@webc.site/web`, `clip.js` и `scroll.js` автоматически перенаправляются в соответствующие реализации [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), также настраивается стратегия разбивки бандлов `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` и путь постоянного event-потока `I18N_WATCH_PATH` (`'/_i18n_watch'`) экспортируются из модуля по умолчанию:

- Выполняет `stylCheck` перед конвертацией `.styl`
- При конвертации модулей `.js` с `$i18n` ищет вышестоящий файл компонента `i18n/<from_lang>/_.nt` и вызывает `i18nTransform`
- Dev-сервер включает встроенный эндпоинт `/_i18n/<comp_key>/<lang>.js` для компиляции по требованию и SSE-оповещения при изменении `.nt`-файлов

### stylCheck и stylCompile

Импортируется из `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: проверяет все файлы, заканчивающиеся на `/_.styl`, на наличие директив `@import`; при обнаружении межкомпонентной ссылки бросает структурированную ошибку с рекомендацией импортировать в `_.js`
- `stylCompile(code, file_path, compress = false)`: сначала выполняет `stylCheck`, затем компилирует в чистую CSS-строку с помощью [Stylus](https://stylus-lang.com/)

### pluginLynxReload и lanIpFind

Импортируется из `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: регистрирует SSE-эндпоинт `RELOAD_PATH` (`'/_webc_reload'`), после каждой успешной инкрементальной компиляции Lynx отправляет хост-клиенту `data: reload`
- `lanIpFind()`: возвращает первый не-петлевой IPv4-адрес локальной сети данного host для сканирования QR-кода или ручного ввода адреса отладки на мобильном устройстве

### Инструменты и плагины сайта-витрины

Импортируется из `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: в режиме разработки сайта-витрины перехватывает `/ls/<lang>.json` и `/doc/<Comp>/<lang>.md`, динамически возвращая список компонентов и документацию
- Вспомогательные экспорты: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
