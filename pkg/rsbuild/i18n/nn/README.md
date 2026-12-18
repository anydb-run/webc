# @webc.site/rsbuild

Et kompileringstillelegg, stilkontrollør og generer for felles oppstartskode for [Rsbuild](https://rsbuild.dev/) retta mot webc.

Står for montering av Stylus-kompilering og kontroll av stilavgrensingar mellom komponentar, omskriving av `$i18n`-makroar etter komponent- og demogrenser, levering av språkpakkar ved behov under utvikling og SSE-grensesnitt for varmoppdatering, samt generering av køyretidspatarmapping og oppstartskode.

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generer konfigurasjon med WebC Stylus- og $i18n-kompileringstillelegg
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kontroller komponentstilreglar (forbod mot @import på tvers av komponentar i _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts = {})` genererer eit komplett Rsbuild-konfigurasjonsobjekt:

- `cwd`: Prosjektrot, standard `process.cwd()`.
- `entry`: Rsbuild-inngangsobjekt, til dømes `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Utdatakatalog, relativt til `cwd`, standard `'dist'`.
- `html_template`: Sjomalopp for sida, gjeld berre når HTML-pluginen ikkje er deaktivert.
- `asset_prefix`: Prefiks for ressursadresser. Dersom det utelastast, blir standardverdien til Rsbuild brukt.
- `clean_dist`: Om utdatakatalogen skal reinsast før bygging, standard aktivert i produksjonsmodus.
- `flat_hash`: Når det er sett til `true`, blir ressursane flate i rotkatalogen for utdata, med 12-teikns innhaldshash og suffikset oppgjeve i `flat_ext_li`. Denne modusen blir brukt i demonstrasjonsførehandsvising og nettstedsbygging.
- `single_bundle`: Når det er sett til `true`, blir asynkrone kodeblokker og inline-stilar deaktiverte, og bilete og andre ressursar blir konverterte til Data URL-ar, slik at det blir generert éi
- `imports`: Kartlegging av eksterne avhengigheiter. Nøkklar er modulnamn eller prefiks med ende `/`. Importar som treffast blir haldne att som opphavlege ESM-eksterne importar.
- `flat_ext_li`: Liste over suffiks `[js, css, font, svg, png]` i `flat_hash`-modus. Standardverdi: `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Kjeldespråket. Standardverdi: `zh`.
- `is_prod`: Om produksjonsmodus skal aktiverast. Standardverdi: `false`. Når aktivert, blir `mode: 'production'` sett og sendt til pluginen.
- `manifest` og `demo_manifest`: Språkpakkelister for produksjonsmodus, brukte til å generere `i18nReg` og `i18nDemo`.
- `define`: Tabell for erstatning av konstantar ved kompilering.
- `disable_html`: Når verdien er `true`, blir HTML-pluginen deaktivert.
- `emit_manifest`: Når verdien er `true`, blir Rsbuild-listefila generert.
- `onI18n`: Tilbakekalling for ordbokoppdatering `onI18n(comp_key)`. Dersom han er utelaten, blir oppdateringa send via SSE.
- `extra_plugins`: Liste over Rsbuild-pluginar som blir lagt til etter WebC-pluginane.
- `extra_alias`: Banealias som blir lagt til etter aliasa ved køyring og som kan overskrive dei innebygde kartleggingane.

Konfigurasjonen brukar alltid `web`-miljøet, og overvakninga ignorere `.git`, `node_modules` og `i18n`-katalogar på alle nivå.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` blir eksportert frå standardinngangen. Alle felta kan utelatast. `cwd` har standardverdien `process.cwd()`, `from_lang` har standardverdien `zh`, `is_prod` har standardverdien `false`, og lista har standardverdien eit tomt objekt.

Utviklingsprefiksen `DEV_I18N_PREFIX` og hendelsesstraumstien `I18N_WATCH_PATH` blir eksporterte frå `@webc.site/rsbuild/const.js` og har høvesvis verdiane `/_i18n/` og `/_i18n_watch`. Pluginen gjer følgjande:

- `stylCheck` blir køyrd før `.styl`-filar blir konverterte, og deretter blir dei kompilerte med `@1-/stylus`.
- `.pug`-mallar blir kompilerte til modular for DOM-oppdatering på klientsida.
- Med `i18nFile` frå `@webc.site/compile` blir modular som importerer makroen `$i18n` konverterte. Systemet finn den nærmaste `i18n/<from_lang>/_.nt`-fila oppover i katalogstrukturen og blir automatisk avbroten ved grensa til `demo/`-katalogen, for å hindre at demonstrasjonsfilar feilaktig nyttar oppføringar frå sjølve komponenten.
- I produksjonsmodus blir oppføringane i hovudpakka kompilerte frå `manifest` til `i18nReg`, medan oppføringane i demonstrasjonspakka blir kompilerte frå `demo_manifest` til `i18nDemo`.
- Utviklingstenaren tilbyr eit grensesnitt for kompilering på førespurnad under `/_i18n/<comp_key>/<lang>.js` og SSE-utsendingar under `/_i18n_watch`. Når endringar i `.nt`-filar blir overvaka, blir `onI18n(comp_key)` kalla. Dersom han er utelaten, blir oppdateringa sendt til alle SSE-klientar.

### boot og runtimeMapBuild

Importer frå `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Fortolkar dei faktiske banevisingane til `@webc.site/rsbuild/css.js` og `@webc.site/pugc/rt.js` og returnerer `{ alias, dl_map }`. `alias` blir brukt av Rsbuild til å fortolke køyretidsimportar, medan `dl_map` kartlegg modulnamn til `[nedlastingsfilnamn, absolutt bane]`.
- `i18nBootCode(opts)`: Genererer ei streng med startkode for språket. `opts` støttar desse felta:
  - `ui_root`: Komponentkatalogen som blir brukt til å finne `ui/$i18n/_.js`.
  - `lang_li`: Liste over tilgjengelege språk.
  - `from_lang`: Kjeldespråket
  - `lang_expr`: Uttrykkstreng som blir sendt inn som utgangsspråk; ved utelating blir han oppdaga av køyringstida.
  - `lang_hash_li`: Liste over hashar for språkpakkar for heile staden; når han blir sendt inn, blir `setPacks(lang_base, lang_hash_li)` generert.
  - `lang_base`: Prefiks for språkpakkar, standard `'/'`.
  - `dev_watch`: Når han er sett til `true`, blir `devWatch` importert frå `$i18n/dev.js` og kopla til straumen for varme oppdateringar.

### stylCheck og stylCompile

Importer frå `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`：Sjekk om alle filar som sluttar på `/_.styl` inneheld `@import`-reglar. Ved å finne referansar på tvers av komponentar kastast ein strukturert feil `[10, message]`, og det oppfordrast til å importere i `_.js`.
- `stylCompile(code, file_path)`：Først kjør `stylCheck`, deretter kompilere via `@1-/stylus` til ein CSS-streng som beheld den opphavlege nesteinga. Utviklingsførehandsvising, nettstadesbygging og komponentfordeling deler denne inngangen.

### Stileinsprøyting og hendingstraum

- `css(txt, root = globalThis.document)`：Importert frå `@webc.site/rsbuild/css.js`. Injiserer stilteksten i det oppgjevne dokumentet eller Shadow Root, fjernar duplikatar per behaldar, og returnerer den injiserte `CSSStyleSheet` og `<style>`-elementet. Returnerer `null` ved duplikat eller ugyldig verdi.
- `cssLoad(url, doc = globalThis.document)`：Injiserer ei stilmappelenkje som peikar på `url` i dokumentet, fjernar duplikatar per adresse, og returnerer `<link>`-elementet eller `null`.
- `sseHub()`：Importert frå `@webc.site/rsbuild/sse.js`, returnerer `{ serve, broadcast, close }`. `serve(req, res)` tek over SSE-svaret, `broadcast(data = 'reload')` sendar ut ei melding til alle klientar, og `close()` avsluttar og tømmer alle klienttilkoplingar.
