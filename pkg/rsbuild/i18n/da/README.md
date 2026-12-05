# @webc.site/rsbuild

Et plugin-sæt og udviklingsserver-middleware til [Rsbuild](https://rsbuild.dev/), der standardiserer bygning for både Web og [Lynx](https://lynxjs.org/).

Ansvarlig for at montere Stylus-kompilering og kontrol af tværkomponent-stilbegrænsninger, dynamisk omskrivning af `$i18n`-makroer, tilvejebringelse af en API til anmodning af sprogpakker under udvikling samt hot-reload ved filændringer og en API til ressourceindeksering for komponentpræsentationsstedet.

## Brug

Eksemplet stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Opret en Rsbuild-konfiguration for Web med middleware til præsentationsstedets udvikling
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Opret en Rsbuild-konfiguration for Lynx med SSE-overbelastningskanal
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valider komponentstilregler (forhindrer @import mellem komponenter i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` opretter et komplet Rsbuild-konfigurationsobjekt:

- Generelle indstillinger: `cwd`, `target` (`'web'` eller `'lynx'`), `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specifikke indstillinger: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Når `target: 'lynx'` vælges, indlæses [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), som automatisk omdirigerer `@webc.site/web`, `clip.js` og `scroll.js` til de tilsvarende implementeringer i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) og konfigurerer en `all-in-one`-pakningsstrategi

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` og den permanente eventstrømssti `I18N_WATCH_PATH`（`'/_i18n_watch'`）eksporteres fra standardindgangen：

- Kør `stylCheck` før konvertering af `.styl`
- Når `.js`-moduler med `$i18n` konverteres, lokaliseres komponentens `i18n/<from_lang>/_.nt` opad i filtræet, og `i18nTransform` kaldes
- Udviklingsserveren har indbygget en `/i18n/<comp_key>/<lang>.js`-API til on-demand-kompilering samt SSE-push til overvågning af `.nt`-filer

### stylCheck og stylCompile

Importér fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：Kontrollerer, om alle filer, der slutter med `/_.styl`, indeholder `@import`-regler. Hvis tværkomponent-referencer opdages, kastes en struktureret fejl med et forslag om at importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: Kører først `stylCheck` og kompilerer derefter til en ren CSS-streng med [Stylus](https://stylus-lang.com/)

### pluginLynxReload og lanIpFind

Importér fra `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`：Registrerer SSE-endepunktet `RELOAD_PATH`（`'/_webc_reload'`）, som efter hver inkrementel og fejlfri Lynx-kompilering sender `data: reload` til værtsklienten
- `lanIpFind()`: Returnerer den første ikke-loopback IPv4-adresse på det lokale netværk, så mobile enheder kan scanne en QR-kode eller indtaste fejlfindingadressen

### Værktøjer og plugins til præsentationsstedet

Importér fra `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: I udviklingstilstand for præsentationsstedet fanger den `/ls/<lang>.json` og `/doc/<Comp>/<lang>.md` og returnerer dynamisk komponentoversigter og dokumentation
- Hjælpefunktioner eksporteres: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
