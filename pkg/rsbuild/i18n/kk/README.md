# @webc.site/rsbuild

WebC арналған [Rsbuild](https://rsbuild.dev/) компиляция плагині, стиль тексергіші және жалпы іске қосу кодын жасау құралы.

Stylus компиляциясын және компоненттер арасындағы стиль шектеулерін тексеруді іске қосып, компонент/демонстрация шекарасы бойынша `$i18n` макросын қайта жазып, даму кезеңінде тіл пакеттерін қажеттілік бойынша ұсыну және SSE арқылы жылдам жаңарту интерфейсін қамтамасыз етеді, сонымен қатар іске қосу кезіндегі жол картасы мен іске қосу кодын жасайды.

## Қолдану

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) мысалы:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus және $i18n компиляция плагиндері бар конфигурацияны жасау
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Компонент стиль ережелерін тексеру (_.styl файлында компоненттер арасындағы @import тыйым)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Интерфейс

### rsbuildConf

`rsbuildConf(opts)` толық Rsbuild конфигурациясының нысанын қалыптастырады:

- Жалпы опциялар: `cwd`, `entry`, `out_dir` (белгіленген мән — `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Шығару және бет опциялары: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` және оқиғалар ағынының жолы `I18N_WATCH_PATH` (`'/_i18n_watch'`), сондай-ақ көмекші функциялар `compDirFind` және `devLangLoad` стандартты кіру нүктесінен экспортталады:

- `.styl` конвертацияланбас бұрын `stylCheck` орындалады
- `$i18n` бар `.js` модульдерін түрлендіру кезінде жоғары қарай ең жақын `i18n/<from_lang>/_.nt` файлын табады (әрі `demo/` каталогының шекарасында автоматты түрде тоқтатады, демонстрация файлдарының компоненттің негізгі мазмұнын өзара шектен тыс пайдалануына жол бермеу үшін)
- Өндірістік режимде негізгі пакеттің мағыналары `manifest` арқылы `i18nReg` болып компиляцияланады, ал демонстрациялық пакеттің мағыналары `demo_manifest` арқылы `i18nComp` болып компиляцияланады; даму сервері `/_i18n/<comp_key>/<lang>.js` арқылы қажеттілік бойынша компиляциялау интерфейсін және `.nt` файлдарын бақылау арқылы SSE хабарламаларын іске қосуды жинақтап ұсынады

### boot және runtimeMapBuild

`@webc.site/rsbuild/boot.js` модулінен импортталады:

- `runtimeMapBuild()`: `@webc.site/i18n` және ішкі CSS енгізушісінің нақты жолдарын талдайды, сонымен қатар Rsbuild `alias` пен `dl` құруына арналған `dl_map` мәнін синхронды түрде қайтарады
- `i18nBootCode(opts)`: ортақ `langConf` және `/_i18n_watch` даму кезіндегі бақылау іске қосу кодын жасайды

### stylCheck пен stylCompile

`@webc.site/rsbuild/stylCheck.js` модулінен импортталады:

- `stylCheck(code, file_path)`: `/_.styl` жалғауымен аяқталатын барлық файлдарда `@import` ережесінің бар-жоғын тексереді, компоненттер арасындағы сілтеме табылса құрылымдалған қателікті тастап, `_.js` файлында импорттауды ұсынады
- `stylCompile(code, file_path, compress = false)`: алдымен `stylCheck` орындалады, содан кейін [Stylus](https://stylus-lang.com/) арқылы таза CSS тізбегіне компиляцияланады
