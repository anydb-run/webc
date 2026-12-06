# @webc.site/rsbuild

Et pluginsett for Rsbuild og middleware for utviklingsserveren som forener bygging for både Web og [Lynx](https://lynxjs.org/) i [Rsbuild](https://rsbuild.dev/).

Ansvarlig for å montere Stylus-kompilering og kontroll av stilbegrensninger mellom komponenter, dynamisk omskriving av `$i18n`-makroer, tilgang til språkpakker under utvikling, oppdatering ved filendringer samt et ressursindeksgrensesnitt for komponentvisningsstedet.

## Bruk

Eksempelet er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer en Rsbuild-konfigurasjon for Web med utviklingsmiddleware for visningsstedet
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generer en Rsbuild-konfigurasjon for Lynx med SSE-kanal for gjeninnlasting
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Valider regler for komponentstiler (forby @import på tvers av komponenter i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Grensesnitt

### rsbuildConf

`await rsbuildConf(opts)` genererer et komplett Rsbuild-konfigurasjonsobjekt:

- Generelle alternativer: `cwd`, `target` (`'web'` eller `'lynx'`), `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-spesifikke alternativer: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Når `target: 'lynx'` velges, lastes [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin). `@webc.site/web`, `clip.js` og `scroll.js` omdirigeres automatisk til tilsvarende implementasjoner i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx), og `all-in-one`-pakkestrategien konfigureres

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` og den permanente hendelsesstrømbanen `I18N_WATCH_PATH` (`'/_i18n_watch'`) eksporteres fra standardinngangen:

- `stylCheck` kjøres før `.styl` konverteres
- Når `.js`-moduler som inneholder `$i18n` konverteres, lokaliseres komponentens `i18n/<from_lang>/_.nt` oppover i mappestrukturen, og `i18nTransform` kalles
- Utviklingsserveren har innebygd et grensesnitt for behovsstyrt kompilering på `/_i18n/<comp_key>/<lang>.js` og SSE-varsler ved overvåking av `.nt`-filer

### stylCheck og stylCompile

Importer fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kontrollerer om alle filer som slutter på `/_.styl`, inneholder `@import`-regler; ved tverrkomponentreferanser kastes en strukturert feil med hint om å importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: kjører først `stylCheck` og kompilerer deretter til en ren CSS-streng med [Stylus](https://stylus-lang.com/)

### pluginLynxReload og lanIpFind

Importer fra `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: registrerer SSE-endepunktet `RELOAD_PATH` (`'/_webc_reload'`); etter hver feilfri inkrementelle Lynx-kompilering sendes `data: reload` til vertsklienten
- `lanIpFind()`: returnerer maskinens første ikke-loopback IPv4-lanadresse, for skanning med mobilenheter eller manuell inntasting av feilsøkingsadresse

### Verktøy og pluginer for visningsstedet

Importer fra `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: i utviklingsmodus for visningsstedet fanger den opp `/ls/<lang>.json` og `/doc/<Comp>/<lang>.md` og returnerer dynamisk komponentliste og dokumentasjon
- Hjelpeeksporter: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
