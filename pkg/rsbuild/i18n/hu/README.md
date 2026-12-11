# @webc.site/rsbuild

A webc-hez készült [Rsbuild](https://rsbuild.dev/) fordítóbeépülő, stílusellenőrző és közös indító kódgenerátor.

Feladata a Stylus-fordítás és a komponensek közötti stíluskorlát-ellenőrzés csatolása, a `$i18n` makrók komponens-/bemutatóhatár szerinti átírása, a fejlesztési időszak igény szerinti nyelvi csomagjainak és az SSE forrófrissítési interfészének biztosítása, valamint a futásidejű útvonal-leképezés és az indító kód generálása.

## Használat

A minta a [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js) fájlból származik:

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// WebC Stylus- és $i18n-fordító beépülő modulokat tartalmazó konfiguráció létrehozása
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Komponens-stíluszabályok ellenőrzése (a _.styl-ben komponensek közti @import tilos)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfész

### rsbuildConf

Az `rsbuildConf(opts)` teljes Rsbuild-konfigurációs objektumot állít elő:

- Általános opciók: `cwd`, `entry`, `out_dir` (alapértelmezés: `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Kimeneti és oldalelemek opciói: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

A `pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, az `I18N_WATCH_PATH` eseményfolyam-útvonal (`'/_i18n_watch'`), valamint a `compDirFind` és `devLangLoad` segédfüggvények az alapértelmezett belépési pontból lettek exportálva:

- `.styl` konverzió előtt `stylCheck` futtatása
- Az `$i18n`-t tartalmazó `.js` modulok átalakításakor felfelé keresi a legközelebbi `i18n/<from_lang>/_.nt` fájlt (a `demo/` könyvtár határán automatikusan megszakítva, hogy a bemutatófájlok ne használják véletlenül a komponens saját fordítási egységeit)
- Termelési módban a fő csomag fordítási egységei a `manifest` alapján `i18nReg`-gé, a bemutatócsomagé a `demo_manifest` alapján `i18nComp`-gé fordítva; a fejlesztőszerverbe beépített `/_i18n/<comp_key>/<lang>.js` igény szerinti fordítási interfész és `.nt` fájlfigyeléses SSE-küldés

### boot és runtimeMapBuild

A `@webc.site/rsbuild/boot.js`-ből importálva:

- A `runtimeMapBuild()` feldolgozza a `@webc.site/i18n` és a beépített CSS-beillesztő valódi elérési útját, majd szinkronban visszaadja az Rsbuild `alias` értékét, valamint a `dl` építéshez szükséges `dl_map`-et.
- `i18nBootCode(opts)`: létrehozza a megosztott `langConf`-ot és a `/_i18n_watch` fejlesztési figyelő indító kódját

### stylCheck és stylCompile

Importálás a `@webc.site/rsbuild/stylCheck.js`-ből:

- `stylCheck(code, file_path)`: Ellenőrzi, hogy a `/_.styl` végződésű fájlokban van-e `@import` szabály; komponensek közti hivatkozás esetén strukturált hibát dob, és a `_.js`-ben történő importálásra utal
- `stylCompile(code, file_path, compress = false)`: Először `stylCheck`-t futtat, majd [Stylus](https://stylus-lang.com/) segítségével tiszta CSS stringgé fordít
