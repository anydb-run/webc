# @webc.site/rsbuild

Пакет плагінів [Rsbuild](https://rsbuild.dev/) та middleware сервера розробки для уніфікованої збірки для Web і [Lynx](https://lynxjs.org/).

Відповідає за підключення компіляції Stylus і перевірки обмежень стилів між компонентами, перетворення макросів `$i18n` у реальному часі, надання інтерфейсів запиту пакетів мов у режимі розробки та гарячого оновлення при зміні файлів, а також інтерфейсу індексу ресурсів для сайту демонстрації компонентів.

## Використання

Приклад взято з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Створити конфігурацію Web Rsbuild із middleware розробки сайту демонстрації
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Створити конфігурацію Lynx Rsbuild із каналом перевантаження SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Перевірити правила стилів компонентів (заборонено міжкумунентне @import у файлах _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Інтерфейси

### rsbuildConf

`await rsbuildConf(opts)` створює повний об'єкт конфігурації Rsbuild:

- Загальні опції: `cwd`, `target` (`'web'` або `'lynx'`), `entry`, `out_dir` (за замовчуванням `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Опції, специфічні для Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Якщо вибрано `target: 'lynx'`, завантажується [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), а `@webc.site/web`, `clip.js` та `scroll.js` автоматично перенаправляються на відповідні реалізації в [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) із налаштуванням стратегії розбиття `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` та шлях постійного потоку подій `I18N_WATCH_PATH` (`'/_i18n_watch'`) експортуються з точки входу за замовчуванням:

- Перед перетворенням `.styl` виконується `stylCheck`
- Під час перетворення модулів `.js`, що містять `$i18n`, угору шукається файл компонента `i18n/<from_lang>/_.nt` і викликається `i18nTransform`
- У сервері розробки вбудовано інтерфейс компіляції на вимогу `/_i18n/<comp_key>/<lang>.js` та SSE-публікації для моніторингу змін файлів `.nt`

### stylCheck і stylCompile

Імпорт з `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: перевіряє, чи містять усі файли з суфіксом `/_.styl` правила `@import`; при виявленні міжкумунентного посилання викидає структуровану помилку і пропонує імпортувати його у `_.js`
- `stylCompile(code, file_path, compress = false)`: спочатку виконує `stylCheck`, потім компілює в чистий CSS-рядок за допомогою [Stylus](https://stylus-lang.com/)

### pluginLynxReload та lanIpFind

Імпорт з `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: реєструє SSE-ендпоінт `RELOAD_PATH` (`'/_webc_reload'`), після кожного інкрементального компілювання Lynx без помилок надсилає `data: reload` хостовому клієнту
- `lanIpFind()`: повертає першу локальну IPv4-адресу в LAN, що не є петлевою, для сканування QR-коду або введення налагоджувальної адреси на мобільних пристроях

### Інструменти та плагіни демонстраційного сайту

Імпорт з `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: у режимі розробки демонстраційного сайту перехоплює `/ls/<lang>.json` і `/doc/<Comp>/<lang>.md` та динамічно повертає список компонентів і документацію
- Допоміжні експорти: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
