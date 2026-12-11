# @webc.site/rsbuild

Kompileringstilføjelse, stilkontrollant og fælles boot-codegenerator til webc med [Rsbuild](https://rsbuild.dev/).

Ansvarlig for at montere Stylus-kompilering og kontrol af stilbegrænsninger på tværs af komponenter, omskrive `$i18n`-makroer efter komponent-/demo-grænser, levere sprogpakker efter behov under udvikling samt SSE-grænseflader til hot refresh, og generere runtime-sti-mapping og boot-kode.

## Brug

Eksemplet stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer konfiguration med WebC Stylus- og $i18n-kompileringstilføjelser
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valider komponentstilregler (forhindrer @import mellem komponenter i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts)` genererer et komplet Rsbuild-konfigurationsobjekt:

- Generelle muligheder: `cwd`, `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Output- og side-muligheder: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` samt eventstrømsstien `I18N_WATCH_PATH` (`'/_i18n_watch'`) og hjælpefunktionerne `compDirFind` og `devLangLoad` eksporteres fra standardindgangen:

- Kør `stylCheck` før konvertering af `.styl`
- Når `.js`-moduler med `$i18n` konverteres, lokaliseres den nærmeste `i18n/<from_lang>/_.nt` opad (og afbrydes automatisk ved `demo/`-kataloggrænsen for at forhindre, at demo-filer utilsigtet bruger termer fra selve komponenten på tværs af grænser)
- I produktionsmodus kompileres termer i hovedpakken via `manifest` til `i18nReg`, mens termer i demopakken kompileres via `demo_manifest` til `i18nComp`; udviklingsserveren har indbyggede grænseflader til kompilering efter behov under `/_i18n/<comp_key>/<lang>.js` samt SSE-push til overvågning af `.nt`-filer

### boot og runtimeMapBuild

Importér fra `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：parser `@webc.site/i18n` og den indbyggede CSS-injektors faktiske sti, og returnerer synkront Rsbuilds `alias` samt `dl_map` til `dl`-bygning
- `i18nBootCode(opts)`: Genererer fælles `langConf` samt boot-kode til udviklingsovervågning under `/_i18n_watch`

### stylCheck og stylCompile

Importér fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：Kontrollerer, om alle filer, der slutter med `/_.styl`, indeholder `@import`-regler. Hvis tværkomponent-referencer opdages, kastes en struktureret fejl med et forslag om at importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: Kører først `stylCheck` og kompilerer derefter til en ren CSS-streng med [Stylus](https://stylus-lang.com/)
