# @webc.site/rsbuild

Kompileringsplugin, stilkontrollør og felles oppstartsgenerator for webc basert på [Rsbuild](https://rsbuild.dev/).

Ansvarlig for å montere Stylus-kompilering og styrestrengkontroll på tvers av komponenter, omskrive `$i18n`-makroer etter komponent/demogrens, tilby språkpakker ved behov under utvikling og SSE-grensesnitt for varmoppdatering, samt generere kjørebanestimapping og oppstartskode.

## Bruk

Eksempelet er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer konfigurasjon med WebC Stylus- og $i18n-kompileringsplugin
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Valider regler for komponentstiler (forby @import på tvers av komponenter i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Grensesnitt

### rsbuildConf

`rsbuildConf(opts)` genererer et komplett Rsbuild-konfigurasjonsobjekt:

- Generelle alternativer: `cwd`, `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Alternativer for utdata og side: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` samt hendelsesstrømsstien `I18N_WATCH_PATH` (`'/_i18n_watch'`) og hjelpefunksjonene `compDirFind` og `devLangLoad` eksporteres fra standardinngangen:

- `stylCheck` kjøres før `.styl` konverteres
- Når `.js`-moduler som inneholder `$i18n` konverteres, oppspores den nærmeste `i18n/<from_lang>/_.nt` oppover (og avbrytes automatisk ved `demo/`-kataloggrensen for å forhindre at demofiler utilsiktet bruker oppføringer fra selve komponenten)
- I produksjonsmodus kompileres hovedpakkenes oppføringer til `i18nReg` via `manifest`, mens demopakkens oppføringer kompileres til `i18nComp` via `demo_manifest`; utviklingsserveren inneholder et grensesnitt for kompilering ved behov under `/_i18n/<comp_key>/<lang>.js` samt SSE-push for overvåking av `.nt`-filer

### boot og runtimeMapBuild

Importeres fra `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Parserer den faktiske banen til `@webc.site/i18n` og den innebygde CSS-injektoren, og returnerer synkront Rsbuilds `alias` samt `dl_map` for `dl`-bygging
- `i18nBootCode(opts)`: Genererer delt `langConf` og oppstartskode for utviklingsovervåking av `/_i18n_watch`

### stylCheck og stylCompile

Importer fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrollerer om alle filer som slutter på `/_.styl`, inneholder `@import`-regler; ved tverrkomponentreferanser kastes en strukturert feil med hint om å importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: kjører først `stylCheck` og kompilerer deretter til en ren CSS-streng med [Stylus](https://stylus-lang.com/)
