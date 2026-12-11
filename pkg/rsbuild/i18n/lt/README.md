# @webc.site/rsbuild

WebC skirta [Rsbuild](https://rsbuild.dev/) kompiliavimo papildinys, stilių tikrintuvas ir bendrojo pradžios kodo generatorius。

Atsakingas už Stylus kompiliavimo ir tarp komponentų taikomų stilių apribojimų tikrinimo prijungimą, `$i18n` makro perrašymą pagal komponentų ir demonstracijų ribas, kalbos paketų teikimą poreikio principu kūrimo metu bei SSE karštojo atnaujinimo sąsajos suteikimą, taip pat už paleidimo metu naudojamų kelių žemėlapių ir pradžios kodo generavimą。

## Naudojimas

Demonstracija iš [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Sukurti konfigūraciją su WebC Stylus ir $i18n kompiliavimo papildiniais
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Patikrinti komponentų stilių taisykles (draudžiama @import tarp komponentų _.styl failuose)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Sąsaja

### rsbuildConf

`rsbuildConf(opts)` sukuria visą Rsbuild konfigūracijos objektą:

- Bendrieji parametrai：`cwd`、`entry`、`out_dir`（numatytoji vertė – `'dist'`）、`from_lang`、`is_prod`、`manifest`、`demo_manifest`、`define`、`extra_plugins`、`extra_alias`
- Išvesties ir puslapių parametrai：`html_template`、`asset_prefix`、`clean_dist`、`disable_html`、`emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ir įvykių srauto kelias `I18N_WATCH_PATH`（`'/_i18n_watch'`） bei pagalbinės funkcijos `compDirFind` ir `devLangLoad` eksportuojami iš numatytojo įėjimo taško：

- Prieš konvertuojant `.styl`, vykdomas `stylCheck`
- Konvertuojant `.js` modulius, kuriuose yra `$i18n`, aukštyn ieškoma artimiausio failo `i18n/<from_lang>/_.nt`（o `demo/` katalogo ribose paieška automatiškai nutraukiama, kad demonstracijos failai netyčia nenaudotų pagrindinio komponento terminų）
- Gamybos režimu pagrindinio paketo terminai per `manifest` kompiliuojami į `i18nReg`, o demonstracijos paketo terminai per `demo_manifest` kompiliuojami į `i18nComp`；kūrimo serveryje integruota `/_i18n/<comp_key>/<lang>.js` sąsaja, kompiliuojanti reikiamus paketus poreikio principu, bei `.nt` failų stebėjimo SSE pranešimai

### boot ir runtimeMapBuild

Importuoti iš `@webc.site/rsbuild/boot.js`：

- `runtimeMapBuild()`：analizuoja `@webc.site/i18n` ir integruoto CSS įterpėjo tikruosius kelius, sinchroniškai grąžindama Rsbuild `alias` ir `dl` kūrimui skirtą `dl_map`
- `i18nBootCode(opts)`：sugeneruoja bendrą `langConf` ir kūrimo metu stebėjimo `/_i18n_watch` pradžios kodą

### stylCheck ir stylCompile

Importuojama iš `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: tikrina, ar visuose failuose, pasibaigiančiuose `/_.styl`, nėra `@import` taisyklių; aptikus tarpkomponentinę nuorodą, išmetama struktūrizuota klaida ir nurodoma importuoti `_.js` faile
- `stylCompile(code, file_path, compress = false)`: pirmiausia vykdomas `stylCheck`, tada naudojant [Stylus](https://stylus-lang.com/) kompiliuojama į gryno CSS eilutę
