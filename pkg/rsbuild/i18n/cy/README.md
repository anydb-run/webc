# @webc.site/rsbuild

Ar gyfer [Rsbuild](https://rsbuild.dev/) webc: plugin cyfaddarnadu, gwiryydd arddull a chynhyrchydd darganfio cyffredin.

Yn gyfrifol am gosod cyfaddarnadu Stylus a gwireiddio cyfyngiadau arddull rhwng cydrannau, ailysgrifennu macro `$i18n` yn ôl ffiniau cydran/dangos, darparu pecynnau iaith ar dymriwedd a rhyngwyneb adnewyddu llym SSE yn ystod datblygu, a chynhyrchu map llwybr rhedeg a chod darganfio.

## Defnydd

Mae'r arddangosiad yn dod o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Cynhyrchu cyfansoddiad gyda phlugin cyfaddarnadu WebC Stylus a $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Gwiri rheolau arddull cydrannau (gwahardd @import rhwng cydrannau mewn ffeiliau _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Rhyngwynebau

### rsbuildConf

`rsbuildConf(opts)` yn creu gwrthrych cyfluniad Rsbuild cyflawn:

- Opsiynau cyffredin: `cwd`, `entry`, `out_dir` (yn ddiofyn `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opsiynau allbwn a phag: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` a llwybr llif digwyddiadau `I18N_WATCH_PATH` (`'/_i18n_watch'`) a chweilion cyrffangwedd `compDirFind`, `devLangLoad` yn cael eu hollforio o'r man mewnosod diogel:

- Cyn troi ffeiliau `.styl`, gweithredu `stylCheck`
- Wrth drosi modiwlau `.js` sy'n cynnwys `$i18n`, canfod y `i18n/<from_lang>/_.nt` agosaf i fyny (ac yn torri'n awtomatig ar ffin y `demo/` i atal i ffeiliau dangos groesi dros ffiniau a defnyddio gairwaith y cydran yn anweddol)
- Yn y modd cynhyrchu, mae gairwaith y prif fag yn mynd trwy `manifest` i gyfaddarnadu fel `i18nReg`, a mae bagiau dangos yn mynd trwy `demo_manifest` i gyfaddarnadu fel `i18nComp`; mae'r gweinydd datblygu â rhyngwyneb cyfaddarnadu ar dymriwedd `/_i18n/<comp_key>/<lang>.js` a phusio SSE gwylio ffeiliau `.nt` wedi'u hango

### boot a runtimeMapBuild

Importio o `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：dadansoddi `@webc.site/i18n` a phrif lwybr y mewnosodwr CSS mewnol, a dychwelyd yn gydamserol `alias` Rsbuild a `dl_map` ar gyfer y broses lunio `dl`
- `i18nBootCode(opts)`: cynhyrchu `langConf` wedi'i rhannu a chod darganfio gwylio datblygu `/_i18n_watch`

### stylCheck a stylCompile

Mewnforio o `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Gwiriwch a oes rheolau `@import` mewn unrhyw ffeiliau sy'n gorffen â `/_.styl`; os canfyddir cyfeiriadau rhwng cydrannau, taflwch gamgymeriad strwythuredig a chyngor i fewnosod yn `_.js`
- `stylCompile(code, file_path, compress = false)`: Gweithredu `stylCheck` yn gyntaf, yna defnyddio [Stylus](https://stylus-lang.com/) i gyfieithu i ddynodiad CSS pur
