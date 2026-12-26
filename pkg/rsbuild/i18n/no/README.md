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

`rsbuildConf(opts = {})` genererer et komplett Rsbuild-konfigurasjonsobjekt:

- `cwd`: Prosjektets rotkatalog, standard `process.cwd()`.
- `entry`: Rsbuild-inngangsobjekt, for eksempel `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: Utdatakatalog, relativt til `cwd`, standard `'dist'`.
- `html_template`: Sti til sideskjema, gjelder bare når HTML-pluginet ikke er deaktivert.
- `asset_prefix`: Prefiks for ressursadresser; hvis utelatt, brukes Rsbuilds standardverdi.
- `clean_dist`: Om utdatakatalogen skal ryddes før bygging, standard aktivert i produksjonsmodus.
- `flat_hash`: Når satt til `true`, flater ressursene ut i rotkatalogen for utdata og bruker en 12-sifret innholdshasj og suffikset angitt med `flat_ext_li`. Demonstrasjonsforhåndsvisning og nettsidebygging bruker denne modusen.
- `single_bundle`: Når satt til `true`, skrus asynkrone kodeblokker og innebygde stilregler av, og bilder og andre ressurser konverteres til Data URL, slik at en enkelt offline-pakke genereres.
- `imports`: Kartlegging av eksterne avhengigheter. Nøkkelen er modulnavn eller et prefiks med avsluttende `/`. Matchende importer beholdes som native ESM-eksterne importer.
- `flat_ext_li`: Liste over suffikser `[js, css, font, svg, png]` i `flat_hash`-modus. Standardverdi er `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: Kildespråket. Standardverdi er `zh`.
- `is_prod`: Angir om produksjonsmodus skal aktiveres. Standardverdi er `false`. Når aktivert, settes `mode: 'production'` og sendes til pluginen.
- `manifest` og `demo_manifest`: Språkpakkelister for produksjonsmodus, brukt til å generere `i18nReg` og `i18nDemo`.
- `define`: Tabell for erstatning av konstanter ved kompilering.
- `disable_html`: Når satt til `true`, skrus HTML-pluginen av.
- `emit_manifest`: Når satt til `true`, genereres en Rsbuild-manifestfil.
- `onI18n`: Tilbakekall for ordbokoppdatering `onI18n(comp_key)`. Når utelatt, utføres oppdatering ved SSE-broadcast.
- `extra_plugins`: Liste over Rsbuild-plugins som legges til etter WebC-pluginen.
- `extra_alias`: Sti-aliaser som legges til etter runtime-aliasene og kan overskrive innebygde kartlegginger.

Konfigurasjonen bruker alltid `web`-miljøet. Under overvåking ignoreres `.git`, `node_modules` og `i18n`-kataloger på alle nivåer.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` eksporteres fra standardinngangen. Alle felt kan utelates. `cwd` har standardverdien `process.cwd()`, `from_lang` har standardverdien `zh`, `is_prod` har standardverdien `false`, og manifest er som standard et tomt objekt.

Utviklingsforespørselsprefikset `DEV_I18N_PREFIX` og hendelsesstrømsstien `I18N_WATCH_PATH` eksporteres fra `@webc.site/rsbuild/const.js` og er henholdsvis `/_i18n/` og `/_i18n_watch`. Pluginens atferd omfatter:

- Før `.styl` konverteres, kjøres `stylCheck`, deretter kompileres det med `@1-/stylus`.
- `.pug`-malene kompileres til moduler for DOM-oppdatering i nettleseren.
- Moduler som importerer makroen `$i18n` konverteres med `i18nFile` fra `@webc.site/compile`. Systemet søker oppover etter den nærmeste `i18n/<from_lang>/_.nt` og avbryter automatisk ved kanten av `demo/`-katalogen for å forhindre at demo-filer utilsiktet bruker komponentenes egne termer.
- I produksjonsmodus kompileres termer i hovedpakken via `manifest` til `i18nReg`, mens termer i demo-pakken kompileres via `demo_manifest` til `i18nDemo`.
- Utviklingsserveren tilbyr et on-demand-kompileringsgrensesnitt ved `/_i18n/<comp_key>/<lang>.js` og SSE-push ved `/_i18n_watch`. Ved endringer i `.nt`-filer kalles `onI18n(comp_key)`. Ved utelatelse sendes det ut broadcast til SSE-klientene.

### boot og runtimeMapBuild

Importeres fra `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Løser opp de faktiske stiene til `@webc.site/rsbuild/css.js` og `@webc.site/pugc/rt.js` og returnerer `{ alias, dl_map }`. `alias` brukes av Rsbuild til å løse opp runtime-importer, og `dl_map` mapper modulnavn til `[nedlastingsfilnavn, absolutt sti]`.
- `i18nBootCode(opts)`: Genererer en streng med språkbootkode. `opts` støtter følgende felt:
  - `ui_root`: Komponentkatalogen, brukt til å lokalisere `ui/$i18n/_.js`.
  - `lang_li`: Liste over tilgjengelige språk.
  - `from_lang`: Kildespråket, som standard en tom streng.
  - `lang_expr`: En uttrykkstreng som brukes som utgangsspråk. Ved utelatelse oppdages språket av runtime-miljøet.
  - `lang_hash_li`: Liste over hash-verdier for språkpakker på tvers av hele nettstedet. Når den overleveres, genereres `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: Prefiks for språkpakker, som standard `'/'`.
  - `dev_watch`: Når satt til `true`, importeres `devWatch` fra `$i18n/dev.js` og kobles til hendelsesstrømmen for varm oppdatering.

### stylCheck og stylCompile

Importer fra `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Sjekker om filer som slutter på `/_.styl` inneholder `@import`-regler. Ved oppdagede kryssreferanser mellom komponenter kastes en strukturert feil `[10, message]` som viser til at importen skal gjøres i `_.js`.
- `stylCompile(code, file_path)`: Kjører først `stylCheck`, deretter kompilerer med `@1-/stylus` til en CSS-streng med opprinnelig nøsting bevart. Utviklingsforhåndsvisning, nettstedskompilering og komponentdistribusjon deler denne inngangen.

### Stilinjeksjon og hendelsesstrøm

- `css(txt, root = globalThis.document)`: Importeres fra `@webc.site/rsbuild/css.js`. Injiserer stilteksten i det angitte dokumentet eller Shadow Root, fjerner duplikater basert på beholderen, og returnerer den injiserte `CSSStyleSheet`-instansen eller `<style>`-elementet. Returnerer `null` ved duplisering eller ugyldig input.
- `cssLoad(url, doc = globalThis.document)`: Injiserer en lenke til stilarket som peker på `url` i dokumentet, fjerner duplikater basert på adresse, og returnerer `<link>`-elementet eller `null`.
- `sseHub()`: Importeres fra `@webc.site/rsbuild/sse.js` og returnerer `{ serve, broadcast, close }`. `serve(req, res)` overtar SSE-responsen, `broadcast(data = 'reload')` kringkaster en melding, og `close()` avslutter og rydder alle klienter.
