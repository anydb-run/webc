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

To-trinns bygging av uavhengige komponenter uten npm-avhengigheter, lastes ned til målmappe:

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

### `site`

Bygg et publiserbart statisk komponentvisningsnettsted, med utdata av flerspråklige HTML-filer, `/ls/<lang>.json`, selvstendige demospråkpakker for komponenter i `/i18n/demo/<Comp>/<lang>.js` og nettbaserte komponentpubliseringspakker i `/c/`.

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Presentasjonsnettstedets kildekode-mappe, standard `site`
- `--conf, -c`: Stien til nettstedets konfigurasjonsfil, standardverdien er `<site-dir>/site.nt`
- `--from`: Kilespråkkode, standard `zh`
- `--ext`: Utvidelsen for rutelenker (for eksempel `.html` eller en tom streng)
- `--out`: Utgivelsesmappe, standard `dist/site`
- `--suffix`: Filnavnesuffiks for innholds-hasjbaserte språkpakker, standard `.js`
- `--s3`: Last opp produksjonsspråkpakken for hovednettstedet til objektlagring via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), standardverdien er `false`
- `--tran`: Utfør først en inkrementell oversettelse med `tran` før byggingen (hvis det finnes en `i18n.nt`-fil i rotmappen, utføres en full oversettelse i henhold til reglene der), standardverdien er `false`
- `--preview`: Start en lokal HTTP-forhåndsvisningstjeneste etter byggingen (inkludert 404-fallback), standardverdien er `false`
- `--port`: Lokal forhåndsvisningsport, standard `4173`
- `--host`: Lokal forhåndsvisningsvertadresse, standard `127.0.0.1`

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

Når `--s3` er aktivert, lastes språkpakker opp via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) basert på innholds-hasj, der `--suffix` avgjør om objektet skrives med eller uten filtypeekstensjon.
