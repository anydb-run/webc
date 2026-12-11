# @webc.site/rsbuild

Плагин компиляции, инструмент проверки стилей и генератор общего инициализационного кода для WebC на базе [Rsbuild](https://rsbuild.dev/).

Обеспечивает подключение компиляции Stylus и проверки межкомпонентных стилевых ограничений, переписывает макросы `$i18n` в соответствии с границами компонентов и демо-примеров, предоставляет языковые пакеты по требованию в режиме разработки и интерфейс горячего обновления через SSE, а также генерирует сопоставление путей во время выполнения и инициализационный код.

## Использование

Пример из [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерация конфигурации с плагинами компиляции WebC Stylus и $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Проверка правил стилей компонентов (запрет межузельного @import в _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts)` возвращает полный объект конфигурации Rsbuild:

- Общие опции: `cwd`, `entry`, `out_dir` (по умолчанию `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Опции вывода и страниц: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, путь потока событий `I18N_WATCH_PATH` (`'/_i18n_watch'`), а также вспомогательные функции `compDirFind` и `devLangLoad` экспортируются из точки входа по умолчанию:

- Выполняет `stylCheck` перед конвертацией `.styl`
- При преобразовании `.js`-модулей, содержащих `$i18n`, ищется ближайший файл `i18n/<from_lang>/_.nt` по восходящей иерархии (поиск автоматически обрывается на границе каталога `demo/`, чтобы предотвратить некорректное использование терминов основного компонента в файлах демо-примеров)
- В производственном режиме термины основного пакета компилируются через `manifest` в `i18nReg`, а термины демо-пакета — через `demo_manifest` в `i18nComp`; сервер разработки предоставляет встроенный интерфейс компиляции по требованию `/_i18n/<comp_key>/<lang>.js` и рассылку обновлений через SSE при изменении файлов `.nt`

### boot и runtimeMapBuild

Импорт из `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: резолвит фактические пути `@webc.site/i18n` и встроенного инжектора CSS, синхронно возвращает `alias` для Rsbuild и `dl_map` для сборки `dl`
- `i18nBootCode(opts)`: генерирует общий `langConf` и инициализационный код для разработки, включающий мониторинг `/_i18n_watch`

### stylCheck и stylCompile

Импортируется из `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: проверяет все файлы, заканчивающиеся на `/_.styl`, на наличие директив `@import`; при обнаружении межкомпонентной ссылки бросает структурированную ошибку с рекомендацией импортировать в `_.js`
- `stylCompile(code, file_path, compress = false)`: сначала выполняет `stylCheck`, затем компилирует в чистую CSS-строку с помощью [Stylus](https://stylus-lang.com/)
