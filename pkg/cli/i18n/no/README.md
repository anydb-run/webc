# @webc.site/cli

Kommandolinjeverktøyet `webc`, som genererer komponentskjeletter, varm oppdatering og feilsøking, totrinnets bygg av selvstendige Web-komponenter, installasjon og nedlasting av komponenter uten npm, flerspråklig oversettelseskompilering og bygging av statiske visningsnettsteder.

Hver delkommando eksporteres også som modul via filsti og kan kalles programmet i Node- eller Bun-skripter.

## Installasjon

Installer den globale kommandolinjeverktøyet (krever at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

## Bruk

Opprett og forhåndsvis en enkelt komponent eller et komplett presentasjonsnettsted:

```sh
# Generer komponent, stil, oppføringer og demomaler under ui/Alert
webc new Alert

# Start utviklingsserveren for hele komponentbiblioteket
webc dev

# Starter en feilsøkingsserver for én komponent
webc dev Copy
```

Kjør `webc add api` for å installere standardkonfigurasjonen for nettstedets forespørsler, verifiseringskoder og innloggingsvinduer. Hver modul som deltar i initialiseringen beholder sin egen `default.js`, og ved gjentatt installasjon etter lokale endringer bevares disse endringene. Bruk av `--force` overskriver lokale endringer. Se [Initialisering av hele nettstedet](https://webc.site/zh/ui/api) for mer.

Bygg en uavhengig komponent i to trinn, og last den ned til målmappen.

```sh
# Trinn 1: Kompilerer ui/ til lesbare, relativsti-baserte, nedlastbare komponenter uten npm-avhengigheter (dist/dl)
webc dl

# Trinn 2: Genererer komprimerte og online URL-import-egnet produkter fra dist/dl for CDN/npm-utgivelse (dist/pub)
webc pub

# Last ned Copy og avhengige komponenter fra standard npm-CDN til src/ui (endrer ikke package.json)
webc add Copy

# Last ned kun spesifiserte språk etter behov og tilpass kilde eller utgivelsesmappe
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Oversett og bygg visningsnettsted eller språkpakke:

```sh
# Validerer .nt-syntaks og utfører inkrementell oversettelse via @i18n.site/sdk
webc tran

# Kompilerer bare språkpakker til dist/i18n
webc i18n

# Bygg et selvstendig visningsnettsted (eksporter samtidig /c/-pakken med nettbaserte komponenter og språkpakker for latenslastet komponentdemonstrasjon); kan starte lokal forhåndsvisning
webc site --preview
```

## Kommandolinjeargumenter

### `new <name>`

Generer et rent funksjonelt komponentskjelett i den angitte komponentmappen, og opprett samtidig `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` og `demo/i18n/<from>/_.nt`.

- `<name>`: Påkrevd posisjonsparameter, komponentnavn
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kilespråkkode, standard `zh`

### `dev [comp]`

Start en isolert feilsøkingsserver for én komponent eller en utviklingsserver for visningsnettstedet.

- `[comp]`: Valgfritt komponentnavn, hvis utelatt starteres helnettsteds-presentationstjenesten
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Presentasjonsnettstedets kildekode-mappe, standard `site`
- `--conf, -c`: Stien til nettstedets konfigurasjonsfil, standardverdien er `<site-dir>/site.nt`
- `--from`: Kilespråkkode, standard `zh`
- `--ext`: Overskriv utvidelsen for nettstedets ruter
- `--port`: Web-feilsøkningsport, standard `3000`
- `--host`: Lyttevertadresse, standard `127.0.0.1`

### `dl`

Trinn 1-bygging: Kompilerer komponentmappen til et lesbart, uavhengig ESM-miljø uten npm-avhengigheter (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, felles kjøreramme `_/` og `manifest.json`).

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kilespråkkode, standard `zh`
- `--out`: Utgivelsesmappe, standard `dist/dl`
- `--tran`: Utfører `tran`-inkrementell oversettelse før bygging, standard `false`

### `pub`

Trinn 2-bygging: Leser kun `dl`-utgivelsesmappen og genererer en tolags utgivelsespakke med komprimert `<Comp>.js` i rot (inlinet CSS, deduplisert delt `svg/<hash>.js`, enkeltkomponent-mappe `i18n/<Comp>/<lang>.js`) samt `dl/`-undertmappe.

- `--dl`: Trinn 1-byggevannsmappe, standard `dist/dl`
- `--out`: Utgivelsespakke-utmappe, standard `dist/pub`
- `--name`: Pakkenavn for generert `package.json`, standard `@webc.site/ui`
- `--ver`: Spesifiser pakkeversjon, hvis utelatt leser fra gjeldende arbeidsmappes `package.json` eller faller tilbake til `0.1.0`

### `add <comp..>`

Last ned npm-frie komponenter og transitive avhengigheter fra trinn 1 `dl`-produkt til målmappe, endrer ikke vertens `package.json`, og vedlikeholder `cache.csv` i utmappen for å beskytte manuelt endrede lokale filer (hopper over standard ved lokale endringer, overskriver ikke).

- `<comp..>`: Påkrevd posisjonsparameter, støtter komponentnavn (`Copy`), pakke-kvalifisert navn (`@scope/pkg@ver/Comp`) eller online URL
- `--from, --src`: Komponentkilden, støtter npm-pakkenavn, lokale mapper eller eksterne HTTP-adresser, standardverdien er `@webc.site/ui`
- `-o, --out`: Mål skrive-mappe, standard `src/ui`
- `--lang`: Spesifisert liste over språkkoder for nedlasting (tilbakeslått kilespråk beholdes alltid; hvis utelatt lastes alle tilgjengelige språk ned)
- `--force`: Tvinger overskriving når lokale manuelt endrede filer finnes, standard `false`

Komponenter som bruker flere språk avhenger av `$i18n/_.js` gjennom relativ import. `webc dl` kompilerer komponentinngangen, hjelpe-JS-modulene som inngangen refererer til, og `$i18n`-makroene i `default.js`. `webc add` installerer modulen automatisk. Ved separat installering bruker du `webc add '$i18n'`. Etter publisering til en CDN tilsvarer den `$i18n.js`.

### `site [mode]`

Velg byggemodus med `webc site app`, `webc site page` eller `webc site s3`. Hvis du utelater modusen, bygges `page`. I et repositt kan du bruke `bun site` i stedet for `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` egner seg for WebView på mobil. Inngangspunktet bruker ruter på formen `#/zh/doc/dev`. Sidedata, demonstrasjoner, oppføringer og kodeavhengigheter pakkes alle inn i én JS-fil. Stilen er innebygd i pakken, og systemskrifttyper brukes. Forretningsgrensesnittene leveres fortsatt av applikasjonen.
- `page` distribuerer hele `page/` til nettstedets rotkatalog. Hver rute genererer som standard en `index.html` i den tilhørende mappen. Besøker du `/zh/doc/dev`, kan du lese det forhåndsrenderede dokumentet. Lenker innenfor nettstedet laster JSON ved behov. 404, RSS, nettstedskart, ikoner og komponentpakken i `/c/` bevares.
- `s3` laster først opp objektene i `assets/` til en uavhengig ressursdomene med Content-Type angitt i `mime.json`, og publiserer deretter `www/`. Ressursdomenet må tillate krysstilkallinger fra hovednettstedet, og informasjonskapslenes scope for hovednettstedet skal utelate ressursdomenet. HTML- og SEO-filene blir igjen på hovednettstedet.

Skrev publiseringsinnstillingene i `site/site.nt`. Ved bytte av modus sendes bare modusnavnet.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` er den felles utdatakatalogen for de tre modusene. `ui_dir` angir katalogen for komponentbiblioteket, og `from` angir kildespråket.
- `page.prefix` angir ressursstien, med `/a/` som standard. Endres den til `/static/`, skrives ressursene også til `page/static/`.
- Fyll inn `s3.prefix` med den uavhengige ressursdomenen og stien. Erstatt eksempelområdet før publisering. Sett `s3.extensionless` til `false` for å bevare de opprinnelige filendelsene for ulike filtyper.
- I begge nettsidemodusene kan du angi `ext: .html` for å bevare filendelsen på sidene, og angi `cdn_out` for å velge en separat utdatakatalog for ressurser. Utdatakatalogen tolkes relativt til arbeidskatalogen og ryddes under bygging. Bruk derfor en dedikert katalog.
- Angi `tran: true` på toppnivå for å kjøre inkrementell oversettelse før bygging. Dette er deaktivert som standard.

`publish` peker på en JS-konfigurasjonsfil i samme katalog som `site.nt`, og lastes ved bygging. Eksemplet nedenfor får Page til å pakke med avhengigheter, og får S3 til å laste en bestemt versjon av `icode` fra jsDelivr. Hvis Page også bruker samme kartlegging, legger du til `page: { importmap }` i eksporteringsobjektet.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Nøklene i `importmap` kan matche moduler nøyaktig, eller bruke en pakkeprefiks som slutter med `/` for å matche understier. Verdien for en prefikskartlegging må også slutte med `/`. Hvis kartleggingen utelates, pakkes lokale avhengigheter. App pakker alltid med avhengigheter.
- Som standard skrives filene bare til disk. For å laste dem opp under bygging legger du til `async upload(key, buf, mime)` i `s3`-delen av JS-konfigurasjonen. Skriv `buf` uendret til objektet som svarer til `prefix + key`, og sett Content-Type til `mime`. Byggeren venter på at opplastingen fullføres, og en feil skal utløse en unntaksfeil. Tilbakeverdien brukes ikke ved navngivning.
- Ressursnavnet baseres på hashen av det endelige innholdet. Byggeren behandler først refererte filer, overskriver deretter referansene og beregner hashen for filene på høyere nivå. Hvis blokkene danner en syklus, mislykkes byggingen, og referansekjeden listes opp.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` angir nettstedets konfigurasjonsfil. Som standard leses `site/site.nt`.
- `--preview` starter en forhåndsvisningstjeneste etter bygging. Adressen den lytter på bestemmes av `preview.host` og `preview.port`.

### `i18n`

Skanner alle komponentordposter i mappen, kompilerer og genererer utviklingsmodus-språkpakker per komponentmodul eller produksjonsmodus-språkpakker samlet per innholds-hasj.

- `--dir`: Skanningsmappeliste, standard `['ui']`
- `--from`: Tilbakeslått kilespråkkode, standard `zh`
- `--mode`: Kompileringsmodus, støtter `prod` og `dev`, standard `prod`
- `--suffix`: Filnavnesuffiks for produksjonspakker, tom streng gir utdata med bare hasjnavn, standard `.js`
- `--out`: Lokal utgivelsesmappe, standard `dist/i18n`
- `--s3`: Laster opp produksjonsspråkpakker til objektlagring og skriver tilbakelink i `lang_map`, standard `false`
- `--tran`: Kaller `tran` for oversettelse av ordposter før kompilering, standard `false`
- `--include-demo`: Om ordposter under `demo`-mappe skal inkluderes, standard `false`

### `tran`

Validerer først enkel-lags `.nt`-syntaks og interpolasjonsvariabler via [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), deretter kaller [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) for å oversette ordposter og dokumenter.

- `--dir`: Liste over mapper som skal oversettes, hvis tom og `i18n.nt` finnes utføres etter konfigurationsfilens regler
- `-c, --conf`: Spesifiser oppgavekonfigurationsfilsti
- `--from`: Kilespråkkode, standard `zh`
- `-t, --to`: Spesifisert liste over målspråkkoder, støtter kommaseparert eller gjentatt parameter
- `--api-conf`: Stifil for modell-API-konfigurasjon (standard leser `I18N_API_CONF` eller systemkonfigurationsmappens `i18n.site/api.nt`)
- `-j, --jobs`: Global oversettelseskonkurrensgrrense
- `--theirs`: Prioriterer innsamlingsiden ved Git-konfliktmarkører, standard `false`
- `--purge`: Rydder oversettelsesbuffer i målmappe og avslutter uten å forespørre oversettelses-API, standard `false`
- `--check`: Utfører `.nt`-strukturyerelse før oversettelse, kan skippes med `--no-check`, standard `true`
- `--plain`：Tvinger linjevis utskrift av oversettelsesfremskritt, standard: fremdriftsbjørnen oppdateres automatisk i terminalen, standardverdi `false`
- `--quiet`：Slår av sanntidsutskrift av oversettelsesfremskritt, standardverdi `false`
- `--retry`: Antall automatiske gjenforsøk for nyoversettelse ved feil i enkelte filer, standardverdi `3`

## Programmeringsgrensesnitt

Underkommando-modulene ligger i `@webc.site/cli/cmd/`. Standardeksportfunksjonen mottar et alternativobjekt eller posisjonelle parametre, og parameternavn er i snake_case-form tilsvarende de kommandolinjealternativene.

- `cmd/new.js`：`new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` oppretter en komponentkatalog og returnerer den absolutte banen.
- `cmd/dev.js`：`dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, standard er `comp` tom, `port` er `3000`, `host` er `127.0.0.1`. Returnerer `{ web, url }`. I hele-nettstedmodus inneholder den også en normalisert `conf`.
- `cmd/dl.js`：`dl({ ui_dir, cwd, from_lang, out, tran })`, standardutdata er `dist/dl`, returnerer `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`：`pub({ dl_dir, cwd, out, name, version })`, leser standard fra `dist/dl`, skriver ut til `dist/pub`, pakkenavn er `@webc.site/ui`, returnerer `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`：`add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, standardkilde er `@webc.site/ui`, utdata er `src/ui`. `fetchFn` kan erstatte nettforespørsler, `cdn_li` angir liste over CDN-verter. Returnerer `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`：`i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, skanner standard `['ui']`, modus `prod`, utdata `dist/i18n`, returnerer `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`：`tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Når `clear` er sant, returneres `{ cleared }`, ellers returneres SDK-oversettelsesresultatene. `on_progress(ev)` mottar fremdriftshendelser. Hendelsesfeltene inkluderer `kind`, `done`, `total`, `hit`, `fail`, `out` og `msg`. Modulen eksporterer også `progressRender(plain, out)`, som returnerer en fremdriftsrendering-kallback.
- `cmd/site.js`：`site(cwd)` returnerer en nettstedsbyggeteknisk oppgave med konfigurerte oversettelses- og komponentpubliseringskallbacker. Du kan fortsette å kjettingkonfigurere og deretter kalle `build()`.

Standardverdier for alternativer er samlet i `@webc.site/cli/const.js`, inkludert `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` og `DEFAULT_RETRY`.

## Konfigurationsfiler

### Oversettelsesoppgavekonfigurasjon `i18n.nt`

Når `webc tran` kjører uten angitt `--dir`, søkes i arbeidsmappen etter `i18n.nt`:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Sti til `i18n`-mappen som skal skannes, eller jokertegn-mønster
- `from`: Kilespråkkode
- `to`: Liste over målspråkkoder, hvis utelatt oversettes til alle støttede språk

Modell-API-konfigurasjon `api.nt`, terminologi `i18n.term.nt` og oversettelsesbuffermekanismen håndteres samlet av [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objektlagringsopplasting miljøvariabler

Når du kjører `webc i18n --s3`, lastes språkpakkene opp basert på innholdshash ved hjelp av [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Bruk `--suffix` for å velge om de skal skrives som objekter med filendelse eller uten.
