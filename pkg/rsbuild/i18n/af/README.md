# @webc.site/rsbuild

[Rsbuild](https://rsbuild.dev/) kompilierings-innskakeling vir webc, styltoetser en algemene staselaai-generator.

Verantwoordelik vir Stylus-kompiliering en oor-komponent-stylbeperkingstoetse, die omskryf van `$i18n`-makros by komponent/demonstrasiegrense, die verskaffing van op-aanvraag-taalpakkette en SSE-live-verfris-interfaces tydens ontwikkeling, en die generering van tydens-uitvoering paaismapping en staselaai-kode.

## Gebruik

Voorbeeld van [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer konfigurasie met WebC Stylus- en $i18n-kompilierings-innskakeling
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valideer komponent-stylreëls (@import oor komponente is verbied in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interfaces

### rsbuildConf

`rsbuildConf(opts)` genereer 'n volledige Rsbuild-konfigurasie-objek:

- Algemene opsies: `cwd`, `entry`, `out_dir` (standaard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Uitvoer- en bladoptsies: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` en gebeurtenisstroom-pad `I18N_WATCH_PATH` (`'/_i18n_watch'`) asook hulprogrammas `compDirFind` en `devLangLoad` geë

- Voer `stylCheck` uit voor die omskakeling van `.styl`
- Wanneer jy `.js`-modules wat `$i18n` bevat, omskakel, lokaliseer die naaste `i18n/<from_lang>/_.nt` opwaarts (en sny outomaties by die `demo/`-gidsgrens af om te voorkom dat demonstrasielêers oor die grens na die komponent se kerntermene gryp)
- In produksiemodus word hoofpakket-termene deur `manifest` na `i18nReg` gekompileer, en demonstrasiepakket-termene deur `demo_manifest` na `i18nComp` gekompileer; die ontwikkelingsbediener het 'n ingeboude `/_i18n/<comp_key>/<lang>.js` op-aanvraag-kompileringsskoppelvlak en `.nt`-lêerluistering met SSE-stuit

### boot en runtimeMapBuild

Voer in vanaf `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：ontleed die werklike paaie van `@webc.site/i18n` en die ingeboude CSS-injeksie-instrument, en gee gelyktydig Rsbuild se `alias` en die `dl_map` vir `dl`-bouwerk terug
- `i18nBootCode(opts)`: Genereer die gedeelde `langConf` en die `/_i18n_watch`-ontwikkelingsluisteringsekode

### stylCheck en stylCompile

Ingevoer vanuit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontroleer of enige lêer wat op `/_.styl` eindig `@import`-reëls bevat; gooi 'n gestruktureerde fout uit by inter-komponent-verwysings en wys in dat dit in `_.js` geïmporteer moet word
- `stylCompile(code, file_path, compress = false)`: Voer eers `stylCheck` uit en gebruik dan [Stylus](https://stylus-lang.com/) om dit te kompyleer na 'n suiwer CSS-ting
