# @webc.site/cli

Kommandolinjeverktøyet `webc`, som håndterer generering av komponent-skjeletter, feilsøking med varm oppdatering, totrinnets bygg av uavhengige webkomponenter, komponentsynkronisering via Git og relative symlenker, flerspråklig oversettelseskompilering og bygging av statiske visningssider.

Byggeskriptet bruker nettstedsgrensesnittet via `@webc.site/site`. Prosjektets konfigurasjon for sjekk hentes fra `@webc.site/cli/knip.js`.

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

Totrinnets bygg av uavhengige webkomponenter, eller synkronisering av symlinkede komponenter fra foreldrekatalogens `webc`-lager.

```sh
# Første steg: Kompiler ui/ til nedlastbare komponenter som er lesbare, bruker relative stier og beholder nødvendige eksterne avhengigheter (dist/dl)
webc dl

# Trinn 2: Genererer komprimerte og online URL-import-egnet produkter fra dist/dl for CDN/npm-utgivelse (dist/pub)
webc pub

# Klon eller oppdater ../webc i foreldrekatalogen, skann prosjektreferanser og knytt komponenter og deres transitive avhengigheter som symlenker til ext/webc
webc add

# Knytt angitte komponenter eksplisitt som symlenker, eller hopp over git pull og gjenbruk det lokale lageret
webc add Copy --no-pull
```

Oversett og bygg visningsnettsted eller språkpakke:

```sh
# Validerer .nt-syntaks og utfører inkrementell oversettelse via @i18n.site/sdk
webc tran

# Kompilerer bare språkpakker til dist/i18n
webc i18n

# Bygg og forhåndsvis det statiske nettstedet
webc site --preview
```

## Kommandolinjeargumenter

### Opprett nettstedet

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Knytt til det lokale verktøysettet med `--local /path/to/webc`. Komponentene myklinks fra den samme kildekoden. Når du arbeider frakoblet, kjør `bun run add --no-pull`. Hvis du trenger komponentliste og detaljsider, legger du til `ui` i `--pages`. Nye komponenter er utkast som standard, og du kan feilsøke dem med `webc dev Alert`.

### `new <name>`

Den første bokstaven bestemmer skjeletttypen. Eksisterende mapper overskrives ikke.

- `webc new motionCurve` bruker lowerCamelCase-navngiving og genererer en ren skriptinngang `_.js` samt `i18n/<from>/README.md`, som midlertidig holdes tilbake fra utgivelse.
- `webc new Alert` bruker UpperCamelCase-navngiving og genererer komponentinngang, stiler, dokumentasjon, komponentleksikonoppføring og en separat demo.

- `<name>`: Påkrevd posisjonsparameter, komponentnavn
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kildespråk, standard følger nettstedets `from`, hvis ikke konfigurert brukes `zh`
- `--cat`: Skriver kategorinavnet i `site/compGroup.js`. Som standard plasseres lowerCamelCase-verktøy i `cat_js`, mens UpperCamelCase-komponenter plasseres i `cat_ui`. `.api`-adaptere følger komponenter med samme navn.

### `check`

`webc check` og innsendingskroker deler kontroller for stilenheter, kodekonvensjoner, komponentavhengigheter, symboliske lenker og Knip. Komponentdemonstrasjonssiden kontrollerer om offentlige komponenter og demonstrasjonene deres er avhengige av utkast. Både ved opprettelse og kontroll av komponenter leses `GROUP_LI`-arrayen i `site/compGroup.js`; navn i kommentarer regnes ikke som registrerte.

- `import-cycle` viser lukkede kretser dannet av statiske import- og re-eksporteringer. Dynamiske importeringer, `require`-kall og ressurser som leses som rå tekst eller via adresse inngår ikke i vurderingen.
- `import-layer` påpeker referanser på tvers av lag. Komponenter kan ikke referere til nettstedet, backenden eller byggverktøyene; nettstedet kan ikke direkte referere til backenden; verktøybiblioteker kan ikke referere til nettstedprosjektet eller backenden. Dynamiske importeringer følger også disse grensene.

Prosjektets rotmappe: `knip.config.js` importerer delt konfigurasjon fra `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registrerer faktisk eksisterende byggeinnganger og ruten aktiverede visninger. Knip identifiserer tester via `bun test` i `package.json`. Komponenter og demo-innganger listes som uavhengige moduler først når komponentvisning er aktivert. Verktøyfunksjoner må fortsatt ha faktiske kaller.

### `dev [comp]`

Start en isolert feilsøkingsserver for én komponent eller utviklingsserveren for komponentvisningsnettstedet. Hvis `--from` ikke oppgis, brukes nettstedets kildekspråk. Et uavhengig komponentbibliotek bruker `zh` som standard.

- `[comp]`: Valgfritt komponentnavn, hvis utelatt starteres helnettsteds-presentationstjenesten
- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--site-dir`: Presentasjonsnettstedets kildekode-mappe, standard `site`
- `--conf, -c`: Stien til nettstedets konfigurasjonsfil, standardverdien er `<site-dir>/site.nt`
- `--from`: Kildespråk, standard følger nettstedets `from`, hvis ikke konfigurert brukes `zh`
- `--port`: Web-feilsøkningsport, standard `3000`
- `--host`: Lyttevertadresse, standard `127.0.0.1`

### `dl`

Publiseringsstatusen avgjøres ut fra `i18n/<from>/README.md` i kildekspråket. Komponenter med `publish: false` inkluderes ikke i nedlastningspakken. Hvis en offentlig komponent direkte eller indirekte er avhengig av et utkast, gir kommandoen en feilmelding før utdatakatalogen ryddes, og avhengighetskjeden vises.

Kompiler publiserbare komponenter til lesbare, uavhengige ESM-kataloger som beholder nødvendige eksterne avhengigheter (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, delte kjøreridder `_/` og `manifest.json`).

- `--ui-dir`: Rotmappe for komponentbiblioteket, standard `ui`
- `--from`: Kildespråk, standard følger nettstedets `from`, hvis ikke konfigurert brukes `zh`
- `--out`: Utgivelsesmappe, standard `dist/dl`
- `--tran`: Utfører `tran`-inkrementell oversettelse før bygging, standard `false`

### `pub`

Les nedlastningspakken ut fra filnavn og sammendrag i `dl/manifest.json`, og ignorer filer som ikke står i listen. Hvis en fil mangler, stien er ugyldig, eller sammendraget samsvarer ikke, avbrytes prosessen. Generer en tolags publiseringspakke med rotkatalog som inneholder komprimerte `<Comp>.js`-filer (innebygd CSS, deduplisert og oppdelt `svg/<hash>.js`, komponentkatalog `i18n/<Comp>/<lang>.js`) og underkatalogen `dl/`.

- `--dl`: Trinn 1-byggevannsmappe, standard `dist/dl`
- `--out`: Utgivelsespakke-utmappe, standard `dist/pub`
- `--name`: Pakkenavn for generert `package.json`, standard `@webc.site/ui`
- `--ver`: Spesifiser pakkeversjon, hvis utelatt leser fra gjeldende arbeidsmappes `package.json` eller faller tilbake til `0.1.0`

### `add [comp..]`

I vertsprosjektets overmappe kloner eller fast-forwarder automatisk `webc`-lageret (standard `../webc`), skanner prosjektets kildekode, konfigurerte stiler og aktiverte innebygde visninger, og oppretter symboliske lenker med relative stier for de nødvendige komponentene og deres transitive avhengigheter til `ext`-mappen i `site.nt`. Rydding av symboliske lenker bruker samme inngangspunkter. Hvis arbeidsområdet har ucommittede endringer, hoppes pull over. Feil ved pull rapporteres, og `--no-pull` kan brukes for å uttrykkelig velge lokal kopi.

- `[comp..]`: valgfri posisjonsparameter; ved utelattelse skannes prosjektreferanser automatisk, ved angivelse etableres symlenker basert på angitte komponenter og deres transitive avhengigheter
- `--ext, --out`: Målmappe, overstyrer nettstedets `ext`, hvis ikke konfigurert brukes `ext/webc`
- `--from`: Angi lokal `ui`-katalog direkte, hopp over `git clone` og `git pull`
- `--repo`: Git-lagersadresse brukt ved kloning av `webc`, standard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Sidekonfigurasjon og inngangskatalog for skanning av aktiverte innebygde visninger, standard `site`
- `--pull` / `--no-pull`: Om `git pull` skal utføres når `webc`-lageret allerede finnes i foreldrekatalogen, standard `true`
- `--list`: Vis liste over symlinkede komponenter og status
- `--check`: Verifiser om det finnes døde, feilaktige eller konflikterende symlenker, avslutt med ikke-null status ved unntak
- `--prune`: Rydd bort symlenker som ikke lenger refereres av prosjektkildekode eller transitive avhengigheter

Flerspråklige komponenter bruker relativ import for avhengighet av `$i18n/_.js`. `webc dl` kompilerer komponentens inngangspunkt, hjelpe-JS-moduler referert av inngangspunktet og `$i18n`-makroen i `default.js`. `webc add` knytter automatisk modulen og dens transitive avhengigheter; ved separat knytting brukes `webc add '$i18n'`; etter publisering til CDN samsvarer den med `$i18n.js`.

### `site [mode]`

Velg byggemodus med `webc site app`, `webc site page` eller `webc site s3`. Hvis du utelater modusen, bygges `page`. I et repositt kan du bruke `bun site` i stedet for `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` egner seg for WebView på mobil. Inngangspunktet bruker ruter på formen `#/zh/doc/dev`. Sidedata, demonstrasjoner, oppføringer og kodeavhengigheter pakkes alle inn i én JS-fil. Stilen er innebygd i pakken, og systemskrifttyper brukes. Forretningsgrensesnittene leveres fortsatt av applikasjonen.
- `page` distribuerer hele `page/` til nettstedets rotkatalog. Serveren må koble `/zh/doc/dev` til `/zh/doc/dev.html`. Nettstedinterne lenker laster JSON ved behov. 404-siden, RSS, nettstedskartet og ikonene beholdes. En komponentpakke i `/c/` genereres bare når komponentvisningen er aktivert og det finnes publiserbare komponenter.
- `s3` konstrueres kun i minnet. Ressursdomenet leverer hasjerte ressurser og `<hash>.md`-innhold, mens hovednettsiden leverer nettsider, indekser og sitemaps. Ressursdomenet må tillate kryssnettlesing fra hovednettsiden. Forsiden bruker `index.html`, mens de andre sidene bruker objektnøkler som `zh`, `zh/doc/dev` osv. direkte. Gamle lenker `/zh/` videresendes med 301 til `/zh`, med bevaring av spørringsparametere.

Begge online-modusene publiserer [llms.txt](https://llmstxt.org/) og `sitemap.xml` i nettstedets rotkatalog. Modellen velger språk fra `/llms.txt` og finner deretter tilsvarende Markdown-innhold via `/zh/llms.txt`. Søkemotorer trenger bare å innsende `/sitemap.xml`, som lister gzip-deler for hvert språk. Innholdets adresse for `page` har form som `/zh/doc/dev.md`, mens adressen for `s3` består av `s3.prefix` og filnavnet. Sørg for at innholdet er offentlig tilgjengelig.

Skriv publiseringsinnstillingene i `site/site.nt`. `url` brukes til å generere kanoniske adresser og absolute lenker i indeksen.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` angir rotkatalogen for utdata for `page` og `app`. `from` angir kilde-språket som brukes ved scanning av sider og oversettelse.
- `lang.default` er språket som brukes når besøkende språk ikke samsvarer, standard er `en`, og det må være et språk som støttes av nettstedet; `lang.order` angir prioritetsrekkefølgen i språkmennyen.
- Når oversettelsen for publiserte sider mangler, er tom eller er merket som utkast, lister byggeprosessen alle manglende elementer på én gang og beholder forrige publiseringsmappe.
- `page.prefix` angir ressursstien, med `/a/` som standard. Endres den til `/static/`, skrives ressursene også til `page/static/`.
- Fyll inn `s3.prefix` med den uavhengige ressursdomenen og stien. Erstatt eksempelområdet før publisering. Sett `s3.extensionless` til `false` for å bevare de opprinnelige filendelsene for ulike filtyper.
- `page` kan angi `cdn_out` for å spesifisere en separat ressursutdatakatalog. Utdatakatalogen tolkes relativt til arbeidskatalogen. Bruk en dedikert katalog, siden den erstattes i sin helhet etter vellykket bygging.
- Å sette `tran: true` i toppnivået kjører inkrementell oversettelse før lokal bygging. S3-modusen leser bare eksisterende oversettelser.

`publish.js` og `site.nt` ligger i samme katalog og lastes inn under bygging. Eksemplet nedenfor lar Page pakke inn avhengigheter, mens S3 laster inn en spesifikk versjon av `lang` fra jsDelivr. Hvis Page også bruker den samme mappingen, legg til `page: { importmap }` i eksportobjektet.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Nøklene i `importmap` kan matche moduler nøyaktig, eller bruke en pakkeprefiks som slutter med `/` for å matche understier. Verdien for en prefikskartlegging må også slutte med `/`. Hvis kartleggingen utelates, pakkes lokale avhengigheter. App pakker alltid med avhengigheter.
- Konfigurer `s3.publish(assets, pages)` i `publish.js`. Byggeren samler et fullstendig manifest i minnet og venter på at publiseringscallback-en er fullført. Begge objektgruppene bruker stier som nøkler og `[Buffer, MIME-type]` som verdier. Hvis ingen callback er konfigurert, utføres kun bygging.
- S3 genererer og komprimerer HTML per språk. Sidene laster stiler, importmap og forretnings-skript via den faste `/B.js`. Flerspråkslenker skrives inn i nettstedskartet.
- Ved publisering settes `Content-Type` etter objekttype. Hash-ressurser lastes opp først. Ved første tilkobling skrives `B.js` først, deretter vanlige sider og forsiden. Ved senere publiseringer byttes `B.js` ut etter forsiden. Sett `Cache-Control: no-store` for `/B.js` og la CDN og serviceworkers omgå caching.
- `webc site s3 --preview` leverer sider og statiske ressurser direkte fra minnet og slipper publiseringscallback-en. Unntatt rotstien, omdirigeres adresser med sluttstående skråstrek med 301 til adresser uten sluttstående skråstrek, og spørsparameter beholdes.
- Ressursnavnet baseres på hashen av det endelige innholdet. Byggeren behandler først refererte filer, overskriver deretter referansene og beregner hashen for filene på høyere nivå. Hvis blokkene danner en syklus, mislykkes byggingen, og referansekjeden listes opp.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` eller `-c` angir nettstedets konfigurasjonsfil. Som standard leses `site/site.nt`.
- `--preview` starter en forhåndsvisningstjeneste etter bygging. Adressen den lytter på bestemmes av `preview.host` og `preview.port`.

### `i18n`

Produksjonsbygget siler lokale og eksterne komponenter etter kildespråksespesifikasjon; skanning av prosjektoppmappen utelater også utkast. Uttrykkelig angivelse av utkastmappe gir feil. Utviklingsordboken kan inneholde utkast, men kan ikke lastes opp. Kommandoen utskriver kartlegging mellom språk og filnavn.

- `--dir`: Skanningsmappeliste, standard `['ui']`
- `--from`: Kildespråk, standard følger nettstedets `from`, hvis ikke konfigurert brukes `zh`
- `--mode`: Kompileringsmodus. Støtter `prod`, `comp` og `dev`. Standardverdi er `prod`
- `--suffix`: Filnavnesuffiks for produksjonspakker, tom streng gir utdata med bare hasjnavn, standard `.js`
- `--out`: Lokal utdatakatalog. Standard er `.cache/i18n` i utviklingsmodus og `dist/i18n` i andre moduser.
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

Når du kjører `webc i18n --s3`, lastes språkpakkene opp basert på innholdshash ved hjelp av [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Bruk `--suffix` for å velge om de skal skrives som objekter med filendelse eller uten.
