# @webc.site/rsbuild

Компилациски плугин, стилски проверувач и генератор на заеднички почетен код за [Rsbuild](https://rsbuild.dev/) наменет за webc.

Одговара за монтирање на компилацијата со Stylus и проверката на стилски ограничувања меѓу компонентите, претворање на макротите `$i18n` според границите на компонента/демонстрација, обезбедување на јазични пакети по барање во развојната фаза и SSE интерфејс за топло освежување, како и генерирање на рунтајм-мапирање на патеки и почетен код.

## Употреба

Демото потекнува од [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Генерира конфигурација со плугините за компилација на WebC Stylus и $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Проверете ги правилата за стил на компонентите (забрането е меѓукомпонентно @import во _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфејси

### rsbuildConf

`rsbuildConf(opts)` генерира целосен објект со конфигурација на Rsbuild:

- Општи опции: `cwd`, `entry`, `out_dir` (стандардно `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Опции за излез и страница: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` и патеката на текот на настаните `I18N_WATCH_PATH` (`'/_i18n_watch'`), како и помошните функции `compDirFind` и `devLangLoad`, се извезуваат од стандардната влезна точка:

- Пред конвертирање на `.styl` се извршува `stylCheck`
- При претворање на `.js` модули што содржат `$i18n`, се наоѓа најблискиот `i18n/<from_lang>/_.nt` нагоре (и автоматски се запира на границата на директориумот `demo/` за да се спречи демонстрациската датотека да презема термини од самата компонента)
- Во продукциски режим, термините од главниот пакет се компилираат преку `manifest` во `i18nReg`, а термините од демонстрацискиот пакет преку `demo_manifest` во `i18nComp`; развојниот сервер вградува интерфејс за компилација по барање на `/_i18n/<comp_key>/<lang>.js` и SSE испраќања при следење на `.nt` датотеки

### boot и runtimeMapBuild

Се увезува од `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: ги решава вистинските патеки на `@webc.site/i18n` и вградениот CSS инжектор, синхронски ги враќа Rsbuild `alias` и `dl_map` за градење на `dl`
- `i18nBootCode(opts)`: генерира заедничка `langConf` и почетен код за развојно следење на `/_i18n_watch`

### stylCheck и stylCompile

Се импортира од `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Проверува дали во сите датотеки што завршуваат со `/_.styl` постојат `@import` правила; при откривање меѓукомпонентна референца исфрла структурирана грешка и упатува на импортирање во `_.js`
- `stylCompile(code, file_path, compress = false)`: Прво го извршува `stylCheck`, а потоа компајлира со [Stylus](https://stylus-lang.com/) во чист CSS-стринг
