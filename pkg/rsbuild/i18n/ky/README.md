# @webc.site/rsbuild

webc үчүн [Rsbuild](https://rsbuild.dev/) компиляция plugini, стилдерди текшерүүчү жана жалпы бутстрап генератору.

Stylus компиляциясын жана компоненттер аралык стилдик чектөөлөрдү текшерүүнү иштетүүгө, компонент/демо чек арасы боюнча `$i18n` макросун кайта иштетүүгө, иштөө учурунда талап кылуу боюнча тил пакеттерин жана SSE ысык жаңылоо интерфейсин сунууга, ошондой эле иштөө учурундагы жол картасын жана бутстрап коду түзүүгө жооптуу.

## Колдонуу

Демону [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) файлынан алынган:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus жана $i18n компиляция pluginин камтыган конфигурацияны түзүү
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Компоненттердин стиль эрежелерин текшерүү (_.styl файлдарында компоненттер аралык @import колдонууга тыюу салынат)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфейстер

### rsbuildConf

`rsbuildConf(opts)` толук Rsbuild конфигурациясынын объектисин түзөт:

- Жалпы опциялар: `cwd`, `entry`, `out_dir` (орду ` 'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Чыгуу жана бети үчүн опциялар: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, окуя агымынын жолу `I18N_WATCH_PATH` (`'/_i18n_watch'`), жардамчы функциялар `compDirFind`, `devLangLoad` негизги кирүү ноктосунан экспорттолот:

- `.styl` файлдарын өзгөртүүдөн мурун `stylCheck` аткарылат
- `$i18n` камтыган `.js` модульдерди кайта иштетүүдө, жогору карай эң жакын `i18n/<from_lang>/_.nt` орду аныкталат (жана `demo/` каталогунун чек арасында автоматтык түрдө кесилет, демо файлдары компоненттин негизги терминдерин чек арасын ашырып туура эмес колдонуусунан коргоо үчүн)
- Өндүрүштүк режимде негизги пакеттин терминдери `manifest` аркылуу `i18nReg` болуп компилетет, демо пакет `demo_manifest` аркылуу `i18nComp` болуп компилетет; иштөө серверинин ичинде `/_i18n/<comp_key>/<lang>.js` талап кылуу боюнча компиляция интерфейси жана `.nt` файлдарды көзөмөлдөө аркылуу SSE билдирүүлөр бар

### boot жана runtimeMapBuild

`@webc.site/rsbuild/boot.js` дан импорттолот:

- `runtimeMapBuild()`: `@webc.site/i18n` жана ички CSS-инъектордун чыныгы жолун аныктайт, синхрондуу түрдө Rsbuild `alias` жана `dl` курулушу үчүн `dl_map` маалыматын кайтарат
- `i18nBootCode(opts)`: жалпы `langConf` жана `/_i18n_watch` иштөө учурундагы көзөмөлдөө бутстрап коду түзөт

### stylCheck жана stylCompile

`@webc.site/rsbuild/stylCheck.js` файлынан импорттоо:

- `stylCheck(code, file_path)`: `/_.styl` менен аяктаган бардык файлдарда `@import` эрежелери бар-жогун текшерет; компоненттер аралык шилтеме табылса, түзүмдүү ката чыгарып, аны `_.js` файлынан импорттоону сунуштайт
- `stylCompile(code, file_path, compress = false)`: адегенде `stylCheck` аткарылып, андан соң [Stylus](https://stylus-lang.com/) аркылуу таза CSS сабына компиляцияланат
