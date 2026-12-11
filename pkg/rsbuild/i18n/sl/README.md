# @webc.site/rsbuild

Kompilacijski vtičnik, preverjevalec sloga in generator skupne inicializacije za webc, zasnovan za [Rsbuild](https://rsbuild.dev/).

Odgovarja za priklop kompilacije Stylus in preverjanje omejitev sloga med komponentami, predelavo makrov `$i18n` glede na meje komponent in predstavitev, zagotavljanje jezikovnih paketov po meri v razvoju ter vmesnika za SSE vroče osveževanje, ob tem pa ustvari preslikave poti v času izvajanja in inicializacijsko kodo.

## Uporaba

Predstavitev je na voljo v [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Ustvari konfiguracijo z vtičnikoma za kompilacijo WebC Stylus in $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Preveri pravila slogov komponent (prepoveduje @import med komponentami v datotekah _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Vmesniki

### rsbuildConf

`rsbuildConf(opts)` ustvari celoten objekt konfiguracije Rsbuild:

- Splošne možnosti: `cwd`, `entry`, `out_dir` (privzeto `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Možnosti izpisa in strani: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, pot pretoka dogodkov `I18N_WATCH_PATH` (`'/_i18n_watch'`) ter pomožni funkciji `compDirFind` in `devLangLoad` se izvažajo iz privzetega vhoda:

- Pred prevajanjem datotek `.styl` se izvede `stylCheck`
- Ob pretvorbi modulov `.js`, ki vsebujejo `$i18n`, se navzgor poišče najbližja datoteka `i18n/<from_lang>/_.nt` (na meji imenika `demo/` pa se iskanje samodejno ustavi, da se prepreči napačna uporaba izrazov iz komponente v datotekah predstavitev)
- V produkcijskem načinu se izrazi glavnega paketa prek `manifest` zberejo v `i18nReg`, izrazi paketa predstavitev pa prek `demo_manifest` v `i18nComp`; razvojni strežnik vgrajeno ponuja vmesnik za kompilacijo po meri `/_i18n/<comp_key>/<lang>.js` in SSE-poročila za spremljanje datotek `.nt`

### boot in runtimeMapBuild

Uvoz iz `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：razčleni dejanske poti modula `@webc.site/i18n` in vgrajenega vbrizgalnika CSS ter sinhronizirano vrne Rsbuildove `alias` in `dl_map` za gradnjo z `dl`
- `i18nBootCode(opts)`: ustvari skupno `langConf` in inicializacijsko kodo za spremljanje v razvoju `/_i18n_watch`

### stylCheck in stylCompile

Uvozi iz `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)` preveri, ali se v vseh datotekah, katerih ime se konča z `/_.styl`, pojavljajo pravila `@import`; ob odkritju sklicevanja med komponentami sproži strukturirano napako in predlaga uvoz v datoteko `_.js`
- `stylCompile(code, file_path, compress = false)` najprej izvede `stylCheck`, nato pa z [Stylus](https://stylus-lang.com/) prevede vsebino v niz čistega CSS-a
