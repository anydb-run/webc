# @webc.site/rsbuild

Fyrir webc: [Rsbuild](https://rsbuild.dev/) samsetningartillaga, stílskoðunartæki og sameiginlegur ræsingarkóðamyndari.

Annast samsetningu Stylus og eftirlit með stílreglum milli íhluta, umbreytingu `$i18n`-hugorða eftir íhluta-/sýningarmörkum, veitingu tungumálapakka að beiðni í þróun og SSE-flýtivirkjunar, og myndun keyrslutímavörpunar og ræsingarkóða.

## Notkun

Sýnin kemur úr [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Mynda stillingar með WebC Stylus- og $i18n-samsetningartillögum
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Staðfesta stílrætur eyra (gildur @import milli eyra í _.styl er bannþáttur)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Gagnagripir

### rsbuildConf

`rsbuildConf(opts)` býr til fullkomið Rsbuild-stillingarhlut:

- Almennt valkostir: `cwd`, `entry`, `out_dir` (sjálfgefið `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Úttaks- og síðukostir: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` ásamt atburðarásarleiðinni `I18N_WATCH_PATH` (`'/_i18n_watch'`) og hjálparföllunum `compDirFind` og `devLangLoad` eru útflutt frá sjálfgefna innganginum:

- Keyra `stylCheck` áður en `.styl` er túlkað
- Þegar `.js`-einingar sem innihalda `$i18n` eru umbreyttar er leitast við að finna nánustu `i18n/<from_lang>/_.nt`-skrá ofar í skrártrénu (og er stöðvað sjálfkrafa við mörk `demo/`-mappa til að koma í veg fyrir að sýningarskrár noti óvart hugtök frá sjálfum íhlutnum)
- Í framleiðslustillingu eru hugtök aðalpakka samsett út frá `manifest` sem `i18nReg`, en hugtök sýningarpakka samsett út frá `demo_manifest` sem `i18nComp`; þróunarservinn inniheldur `/_i18n/<comp_key>/<lang>.js`-viðmót fyrir samsetningu að beiðni og SSE-tilkynningar um breytingar á `.nt`-skráum

### boot og runtimeMapBuild

Flutt frá `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：greiðir frá raunverulegum slóðum fyrir `@webc.site/i18n` og innbyggðan CSS-innsetjara og skilar samhliða `alias`-stillingu Rsbuild og `dl_map` fyrir `dl`-smíði
- `i18nBootCode(opts)`: Mynda sameiginlega `langConf` og ræsingarkóða fyrir `/_i18n_watch`-eftirlit í þróun

### stylCheck og stylCompile

Þessa er komið í gegnum `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Sér til hvort skrár sem enda á `/_.styl` hafa `@import` reglur; ef milliefra tilvísun finnst, kasta struktúruðu villu og mæla með innflutningi í `_.js`
- `stylCompile(code, file_path, compress = false)`: Keyrri fyrst `stylCheck`, svo túlkast í hrein CSS-streng með [Stylus](https://stylus-lang.com/)
