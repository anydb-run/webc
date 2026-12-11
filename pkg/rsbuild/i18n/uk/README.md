# @webc.site/rsbuild

Плагін компіляції, інструмент перевірки стилів і генератор загального стартового коду для [Rsbuild](https://rsbuild.dev/), орієнтованого на webc.

Відповідає за підключення компіляції Stylus і перевірку обмежень стилів між компонентами, перетворення макросів `$i18n` відповідно до меж компонентів/демонстрацій, надання мовних пакетів за запитом у режимі розробки та інтерфейсу гарячого оновлення через SSE, а також генерує мапу шляхів часу виконання й стартовий код.

## Використання

Приклад взято з [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерує конфігурацію з плагінами компіляції WebC Stylus і $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Перевірити правила стилів компонентів (заборонено міжкумунентне @import у файлах _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Інтерфейси

### rsbuildConf

`rsbuildConf(opts)` створює повний об'єкт конфігурації Rsbuild:

- Загальні параметри: `cwd`, `entry`, `out_dir` (за замовчуванням `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Параметри виводу та сторінок: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, а також шлях потоку подій `I18N_WATCH_PATH` (`'/_i18n_watch'`) і допоміжні функції `compDirFind`, `devLangLoad` експортуються з точки входу за замовчуванням:

- Перед перетворенням `.styl` виконується `stylCheck`
- Під час перетворення модулів `.js`, що містять `$i18n`, шукають найближчий файл `i18n/<from_lang>/_.nt` рухом вгору (і автоматично обрізають пошук на межі каталогу `demo/`, щоб запобігти помилковому використанню термінів основного компонента в демонстраційних файлах)
- У режимі виробництва терміни основного пакета компілюються за `manifest` у `i18nReg`, а терміни демонстраційного — за `demo_manifest` у `i18nComp`; розробничий сервер вбудовує інтерфейс компіляції за запитом `/_i18n/<comp_key>/<lang>.js` і SSE-сповіщення для моніторингу файлів `.nt`

### boot і runtimeMapBuild

Імпорт з `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：розбирає `@webc.site/i18n` і реальний шлях вбудованого ін’єктора CSS, синхронно повертаючи Rsbuild `alias` та `dl_map` для побудови `dl`
- `i18nBootCode(opts)`: генерує спільний `langConf` і стартовий код для розробничого моніторингу `/_i18n_watch`

### stylCheck і stylCompile

Імпорт з `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: перевіряє, чи містять усі файли з суфіксом `/_.styl` правила `@import`; при виявленні міжкумунентного посилання викидає структуровану помилку і пропонує імпортувати його у `_.js`
- `stylCompile(code, file_path, compress = false)`: спочатку виконує `stylCheck`, потім компілює в чистий CSS-рядок за допомогою [Stylus](https://stylus-lang.com/)
