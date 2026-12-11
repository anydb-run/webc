# @webc.site/rsbuild

Een compileplugin, stijlenchecker en gedeelde bootstrapper voor webc op basis van [Rsbuild](https://rsbuild.dev/).

Verantwoordelijk voor het koppelen van Stylus-compilatie en de controle op stijlenbeperkingen tussen componenten, het herschrijven van `$i18n`-macros op basis van component- en demogrenzen, het aanbieden van taalpakketten on-demand en een SSE-hot-reload-interface tijdens de ontwikkeling, en het genereren van runtime-padtoewijzingen en bootstrapcode.

## Gebruik

Voorbeeld uit [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Genereer een configuratie met WebC Stylus- en $i18n-compilatieplugins
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valideer componentstijlregels (geen cross-component @import in _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Interface

### rsbuildConf

`rsbuildConf(opts)` genereert een volledig Rsbuild-configuratieobject:

- Algemene opties: `cwd`, `entry`, `out_dir` (standaard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Opties voor output en pagina's: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })`, de eventstreamroute `I18N_WATCH_PATH` (`'/_i18n_watch'`) en de hulpfuncties `compDirFind` en `devLangLoad` worden vanuit de standaard-entry geëxporteerd:

- Voer `stylCheck` uit vóór de transformatie van `.styl`
- Bij het converteren van `.js`-modules met `$i18n` wordt omhoog gezocht naar de dichtstbijzijnde `i18n/<from_lang>/_.nt` (en automatisch afgebroken bij de grens van de `demo/`-map, om te voorkomen dat demobestanden per ongeluk termen uit de component zelf gebruiken)
- In productiemodus worden termen uit het hoofdpackage via `manifest` gecompileerd tot `i18nReg`, en termen uit het demopackage via `demo_manifest` tot `i18nComp`; de ontwikkelserver bevat een `/_i18n/<comp_key>/<lang>.js`-interface voor on-demand compilatie en SSE-pushes voor het monitoren van `.nt`-bestanden

### boot en runtimeMapBuild

Importeren vanuit `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Ontleedt de werkelijke paden van `@webc.site/i18n` en de ingebouwde CSS-injector, en retourneert synchroon de Rsbuild `alias` en de `dl_map` voor de `dl`-build
- `i18nBootCode(opts)`: genereert gedeelde `langConf` en bootstrapcode voor de ontwikkelmonitoring van `/_i18n_watch`

### stylCheck en stylCompile

Geïmporteerd uit `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: controleert of bestanden die eindigen op `/_.styl` `@import`-regels bevatten; bij cross-component referenties wordt een gestructureerde fout gegooid met de aanwijzing om in `_.js` te importeren
- `stylCompile(code, file_path, compress = false)`: voert eerst `stylCheck` uit en compileert daarna met [Stylus](https://stylus-lang.com/) naar een pure CSS-reeks
