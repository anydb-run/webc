# @webc.site/rsbuild

Eit pluginsett og middleware for utviklingstenaren i [Rsbuild](https://rsbuild.dev/), som standardiserer bygging for både Web og [Lynx](https://lynxjs.org/).

Står for montering av Stylus-kompilering og kontroll av stilreglar på tvers av komponentar, dynamisk omskriving av `$i18n`-makroar, tilgang til språkpakkar under utvikling, varm oppdatering ved filendringar og ein indeks-API for ressursar i komponentvisingsstasjonen.

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Lag ein Rsbuild-konfigurasjon for Web med middleware for visingsstasjonen under utvikling
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Lag ein Rsbuild-konfigurasjon for Lynx med SSE-kanal for omlasting
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Kontroller komponentstilreglar (forbod mot @import på tvers av komponentar i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` lagar eit komplett Rsbuild-konfigurasjonsobjekt:

- Generelle alternativ: `cwd`, `target` (`'web'` eller `'lynx'`), `entry`, `out_dir` (standard `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-spesifikke alternativ: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Når `target: 'lynx'` er valt, lastar ein inn [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), omdirigerer automatisk `@webc.site/web`, `clip.js` og `scroll.js` til dei tilsvarande implementasjonane i [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) og konfigurerer ein «all-in-one»-pakkestrategi

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` og den vedvarande eventstrømbana `I18N_WATCH_PATH` (`'/_i18n_watch'`) blir eksporterte frå standardinngangen:

- `stylCheck` blir køyrt før `.styl`-filar blir konverterte
- Når ein konverterer `.js`-modular som inneheld `$i18n`, lokaliserer ein komponentfilen `i18n/<from_lang>/_.nt` oppover i filstrukturen og kallar `i18nTransform`
- Utviklingstenaren har innebygd ein kompilerings-API for `/_i18n/<comp_key>/<lang>.js` på førespurnad og SSE-utsendingar som lytter etter endringar i `.nt`-filar

### stylCheck og stylCompile

Importer frå `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Kontrollerer om alle filar som sluttar på `/_.styl`, inneheld `@import`-reglar. Dersom det blir funne referansar på tvers av komponentar, kastar ein ein strukturert feil og viser kor ein skal importere i `_.js`
- `stylCompile(code, file_path, compress = false)`: Køyrr først `stylCheck` og kompiler deretter til ei rein CSS-streng med [Stylus](https://stylus-lang.com/)

### pluginLynxReload og lanIpFind

Importer frå `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registrerer SSE-endepunktet `RELOAD_PATH` (`'/_webc_reload'`), som sender `data: reload` til vertsklienten kvar gong Lynx fullfører ein inkrementell kompilering utan feil
- `lanIpFind()`: Returnerer den første ikkje-lokale IPv4-adressa på maskina, slik at ein kan skanne ein QR-kode eller skrive inn feilsøkjingsadressa frå ein mobil eining

### Verktøy og pluginar for visingsstasjonen

Importer frå `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: I visingsstasjonsmodus under utvikling fangar han opp `/ls/<lang>.json` og `/doc/<Comp>/<lang>.md` og returnerer dynamisk komponentoversikter og dokumentasjon
- Hjelpemiddel som blir eksporterte: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
