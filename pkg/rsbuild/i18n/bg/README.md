# @webc.site/rsbuild

Компилиращ плъгин за [Rsbuild](https://rsbuild.dev/), предназначен за webc, инспектор на стилове и генератор на общ бутстрап.

Отговаря за монтирането на компилацията на Stylus и проверката на ограниченията на стиловете между компонентите, преписването на макрото `$i18n` според границите на компонент/демо, предоставянето на езикови пакети по заявка по време на разработка и интерфейс за SSE горещо обновяване, както и генерирането на времево изпълнение на пътеки и бутстрап код.

## Използване

Демонстрация от [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерира конфигурация с плъгини за компилация на WebC Stylus и $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Валидиране на правила за стилове на компоненти (межкампонентното @import в _.styl е забранено)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфейс

### rsbuildConf

`rsbuildConf(opts)` генерира пълен обект с конфигурация на Rsbuild:

- Общи опции: `cwd`, `entry`, `out_dir` (по подразбиране `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Опции за изход и страница: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` и пътят на потока от събития `I18N_WATCH_PATH` (`'/_i18n_watch'`), както и спомагателните функции `compDirFind` и `devLangLoad` се експортират от входа по подразбиране:

- Изпълнение на `stylCheck` преди превръщане на `.styl`
- При преобразуване на `.js` модули, съдържащи `$i18n`, се локализира най-близкият файл `i18n/<from_lang>/_.nt` нагоре по дървото (и автоматично се прекъсва на границата на директорията `demo/`, за да се предотврати погрешното използване на термини от самия компонент в демонстрационни файлове извън границите)
- В режим на производство термините от основния пакет се компилират чрез `manifest` в `i18nReg`, а термините от демонстрационния пакет се компилират чрез `demo_manifest` в `i18nComp`; сървърът за разработка вгражда интерфейс за компилация по заявка `/_i18n/<comp_key>/<lang>.js` и SSE излъчване при наблюдение на файлове `.nt`

### boot и runtimeMapBuild

Импортирани от `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：разрешава реалните пътища на `@webc.site/i18n` и вградения CSS инжектор, като синхронно връща Rsbuild `alias` и `dl_map` за изграждане на `dl`
- `i18nBootCode(opts)`: генерира споделения `langConf` и бутстрап код за наблюдение по време на разработка на `/_i18n_watch`

### stylCheck и stylCompile

Импортиране от `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Проверява дали във файлове, завършващи с `/_.styl`, присъства правило `@import`; при межкампонентно препосочване хвърля структурирана грешка и подсказва импортиране в `_.js`
- `stylCompile(code, file_path, compress = false)`: Първо изпълнява `stylCheck`, после компилира в чист CSS низ чрез [Stylus](https://stylus-lang.com/)
