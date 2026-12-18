# Grensesnitt for å bygge nettsteder

Bygg nettstedsinnstillinger, Markdown-dokumenter, komponentdemonstrasjoner og offentlige ressurser til et distribuerbart statisk nettsted, og generer samtidig interaktive øyer, språkpakker, nettstedskart og ikoner som lastes ved behov. Støtter de tre modusene `page`, `app` og `s3`.

Importer `init` fra `@webc.site/site` og send inn prosjektets rotkatalog. Hvert kall til `init(cwd)` oppretter en uavhengig oppgave. Kall `setXxx` ved behov, utfør deretter `await job.build()`. Som standard leses `site/site.nt`, og byggemodusen er `page`. Alle innstillingsmetodene returnerer den aktuelle oppgaven og kan kalles i kjede.

## Bruk

Demonstrasjonen er hentet fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bygg utdata for statiske sider uten oversettelse eller historikk-skriving
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Oppgavemetoder

### Inndata og byggemodus

- `init(cwd = process.cwd())` oppretter en uavhengig byggoppgave.
- `setConf(path)` angir nettstedsinnstillingsfilen. Hvis argumentet utelates, leses `site/site.nt`.
- `setSiteDir(dir)` angir nettstedskatalogen. Standardverdien er `site`.
- `setUiDir(dir)` angir komponentkatalogen. Hvis argumentet utelates, brukes `ui_dir` eller `ui` fra innstillingene.
- `setFromLang(lang)` angir kildespråket. Hvis argumentet utelates, brukes `from` eller `zh` fra innstillingene.
- `setMode(mode)` velger `page`, `app` eller `s3`. Standardverdien er `page`.
- `setOut(dir)` angir rotkatalogen for utdata. Hvis argumentet utelates, brukes `out` fra innstillingene. Faktiske utdata ligger i `<out>/<mode>`, og i `s3` ytterligere i `www` under denne. Byggingen rydder utdatamappen for den aktuelle modusen.
- `setCacheDir(dir)` angir rotkatalogen for hurtigbufferen. Standardverdien er `.cache/webc-site`.
- `setExt(ext)` angir filtypen for sideruter. Standardverdien er en tom streng. I `app`-modus legges det aldri til en filtype.
- `setImportmap(enable = true)` styrer om importkartet i innstillingene skal brukes. Standardverdien er aktivert.
- `setExtensionless(enable)` styrer om filtyper for statiske ressurser skal utelates. Hvis argumentet utelates, brukes verdien fra innstillingene. I `s3`-modus er dette aktivert som standard.
- `setTran(enable)` styrer om oversettelsescallbacken skal kalles før bygging. Hvis argumentet utelates, brukes `tran` fra innstillingene.
- `setWriteHistory(enable = true)` styrer om sidehistorikk skal skrives. Når funksjonen er deaktivert, leses bare den eksisterende historikken.

### Statiske ressurser

- `setCdnOut(dir)` angir utdatamappen for ressurser.
- `setCdnPrefix(prefix)` angir prefikset for ressursadresser. Et avsluttende skråstrek legges til hvis det mangler.
- `setSuffix(suffix)` angir en felles filtype. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriver filtypen for den respektive ressurstypen.
- `setEmit(emit)` lar deg tilpasse hvordan ressurser skrives. `emit(buf, kind, ext, hash)` mottar ressursinnhold, ressurstype, filtype og innholdshash, og returnerer ressursnøkkelen. Hvis argumentet utelates, skrives ressursen til ressurskatalogen. I `s3`-modus kalles dessuten `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` angir antall samtidige skriveoperasjoner for ressurser.

### Forhåndsvisning og callbacks

- `setPreview(enable)` starter en lokal forhåndsvisningstjeneste etter byggingen.
- `setHost(host)` og `setPort(port)` angir verten og porten forhåndsvisningen skal lytte på. Hvis argumentene utelates, brukes `preview.host` og `preview.port` fra innstillingene.
- `setTranslate(translate)` registrerer en oversettelsesfunksjon. Når oversettelse er aktivert, kalles `translate(conf)` før byggingen.
- `setPublish(publish)` registrerer en publiseringsfunksjon for komponenter. I `page`-modus kalles `publish(conf, cacheDir, version)`.

## Byggingsresultater

`await job.build()` returnerer en oppsummering av den aktuelle byggingen:

- `mode`: Den aktuelle byggemodusen.
- `out_dir` og `cdn_out_dir`: De absolutte stiene til nettstedets rotkatalog og katalogen for statiske ressurser.
- `comp_li`: En liste over komponentnavnene som inngikk i byggingen.
- `lang_li`: En liste over språkene som ble bygget for.
- `route_li`: En liste over utdatastiene for sidene uten språkprefiks.
- `lang_hash_li`: En liste over ressurs-hasser for hvert språk i formatet `[i18n_hash, data_hash]`.
- `pfx_li`: Prefikser for de fire ressurstypene `[asset, data, i18n, font]`.
- `font_math_key`: Adressen til matematikkfonten som brukes på sider med formler. Hvis ingen formler finnes, er verdien en tom streng.
- `emit_cnt` og `dedup_cnt`: Antallet ressurser som ble skrevet henholdsvis etter duplikatfjerning.
- `page_count`: Antallet standardiserte sider, uten språkduplikater og omdirigeringssider.
- `any_math`: Om det finnes sider som krever at matematikkfonten lastes.
- `favicon_generated`: Om nettstedets ikon ble generert på nytt under denne byggingen.
- Når forhåndsvisning er aktivert, returneres dessuten `url` og `server`. Tjenesten stenges med `server.stop()`.

## Nettstedsinnstillinger

Standardinnstillingene kommer fra `site/site.nt`. Grunnleggende felt:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` er nettstedets rotadresse, mens `name` og `author` brukes til metadata for sidene.
- `from`, `out`, `ui_dir` og `ext` angir standardverdier for byggingen, men kan overskrives av oppgavemetodene.
- `pug`, `view`, `i18n`, `entry`, `history` og `public` angir plasseringer relativt til nettstedskatalogen eller prosjektets rotkatalog.
- `doc_comp` angir komponentene som brukes for Markdown-dokumenter. Standardverdiene er `Code`, `H1`, `Md` og `O`.
- `css` er en liste over globale stilark. Den ignoreres i `app`-modus.
- `math.font` er et stilark for skrifttyper som lastes inn på sider med formler, mens `md` styrer lenker til dokumenter, innholdsfortegnelsen, standardadresser for bilder og at eksterne lenker åpnes i et nytt vindu.
- `favicon` styrer kildefilen for nettstedets ikon, bakgrunnsfarge, marginer, navn og temafarge. I `app`-modus genereres det ikke noe ikon.
- `preview.host` og `preview.port` er standardverdiene for forhåndsvisningstjenesten.
- `not_found.view` angir visningen for 404-siden. Hvis dette utelates, kontrolleres det om `pug/404.pug` finnes.

### Målkonfigurasjon og publisering

Delene `page`, `app` og `s3` overskrider konfigurasjonen for henholdsvis disse modusene. JS-modulen som pekes til av `publish` eksporterer som standard objektet `{ page, app, s3 }`, som slås sammen med målkonfigurasjonen for den aktuelle modusen.

- `prefix` angir prefikset for adressene til statiske ressurser. Standardverdien for `page` er `/a/`, mens `s3` må angis som en adresse på en annen opphavstjeneste enn nettstedet.
- `cdn_out` angir utdatamappen for statiske ressurser, `suffix` angir ressursenes suffiks, og `ext` angir utvidelsen for sidesøkeruter.
- `extensionless` avgjør om ressursenes suffiks skal utelates.
- `importmap` angir kartleggingen av eksterne avhengigheter. Både navn og adresser må enten ende med `/` eller ikke ende med `/`. I `app`-modus må alle avhengigheter pakkes på forhånd; importkartlegging kan ikke beholdes.
- `s3.upload` tar imot ressursnøkler, innhold og MIME-typer for å laste opp statiske ressurser. Hvis dette utelates, skrives ressursene bare til den lokale mappen.

### Navigasjon og ruting

`nav` definerer navigasjonspostene. Hver post inneholder `key`, `href` og et valgfritt `match`. `key` svarer til en oversettelsesnøkkel, `href` er utdataposten til målsiden, og `match` brukes til å avgjøre om den aktuelle posten skal fremheves.

`route` definerer sidenes kilde og utdata. Hver post har følgende felter:

- `src`: Mal for kildefilen, med støtte for `{lang}`, `{name}` og `{path}`. Hvis dette utelates, regnes siden som en side med bare utdata.
- `out`: Mal for utdataposten. De samme plassholderne som i `src` kan brukes.
- `view`: Navnet på visningen som skal renderes. Standard er `doc`.
- `ignore`: Liste over filnavn eller relative stier som skal ignoreres.
- `rss`: Angis som `true` for å legge til standard-RSS. Du kan også angi et kanalnavn.
- `back`: Målet for tilbakeknappen, inkludert `out`, oversettelsesnøkkelen `label` og `mode` (`all` eller `mob`).
- `href_base`, `dir_base` og `img_base`: Overskriv standardadressene for lenker til dokumenter, innholdsfortegnelsen og bilder.
- `ext_blank`: Overskriv om eksterne lenker skal åpnes i et nytt vindu.

Markdown-sider med `publish: false` i frontmatteren blir hoppet over. Sidene sorteres stabilt etter utdatapost, og for den samme utdataposten beholdes bare den første matchende kilden.

## Offentlige filer

Mappen `public/` i prosjektets rotmappe svarer til nettstedets rotsti. Under utvikling leveres filene direkte av Rsbuild. Ved bygging av `page` og `s3` kopieres de til nettstedets rotmappe. I frakoblet `app`-modus inngår ikke disse filene.

- Nettstedets ikon leses som standard fra `site/logo.svg`. Du kan angi en relativ sti fra konfigurasjonsfilen for nettstedet ved hjelp av `favicon.src`. Ved bygging kopieres kildefilen uendret til `public/favicon.svg`, og det genereres `favicon.ico`, PNG og en app-manifest. Nettleseren henter fanegikonet fra `/favicon.ico`.
- Utviklingstjenesten overvåker kildefilen for ikonet. Når den lagres, genereres ikonet automatisk på nytt, og siden varsles om å oppdateres. Hvis SVG-filen midlertidig ikke kan analyseres, beholdes den forrige versjonen av ikonet, og oppdateringen fortsetter når feilen er rettet.
- App-manifesten tilbyr gjennomsiktige ikoner og ikoner som kan beskjæres i størrelsene 192 og 512 piksler. For ikoner som kan beskjæres og Apple-ikonet for berøringsskjerm brukes `favicon.bg` som bakgrunnsfarge. `favicon.pad` angir marginen på én side i et 64-enheters lerret, med standardverdien 12. Ikonet som kan beskjæres, må ha minst 14 enheters margin, slik at alle fire hjørnene i det firkantede motivet befinner seg innenfor det [runde sikkerhetsområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Committ kildefilen for ikonet, nettstedskonfigurasjonen og de offentliggjorte filene som vedlikeholdes manuelt. Ikonene og app-manifesten som genereres automatisk i `public/`, trenger ikke committes. Filnavnene fremgår av `.gitignore` i prosjektets rotmappe.
- Ved første oppstart opprettes en manglende `robots.txt`. Deretter beholdes eventuelle manuelle endringer. Hvis domenet endres, må nettadressen til nettstedskartet oppdateres tilsvarende.
- Verifikasjonsfilen for domenet kan plasseres i `public/`. Nettstedskartet og RSS genereres ut fra rutingen og trenger ikke vedlikeholdes manuelt.

## Hjelpende uteksportering

Ved import etter sti eksponeres også følgende hjelpende grensesnitt for bygging:

- `confLoad(options)` i `@webc.site/site/conf.js`: Parametrene inkluderer `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Returnerer en normalisert nettstedskonfigurasjon.
- Standarduteksporteringen fra `@webc.site/site/dev.js` er en funksjon for å starte utviklingstjenesten. Parametrene inkluderer `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: Returnerer `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` i `@webc.site/site/public.js` kopierer offentlige filer og bygger en Service Worker. `faviconWatch(conf, cache_dir, reload)` overvåker kildefilen for ikonet.
- `historyRead(csv_path)` i `@webc.site/site/history.js` leser sidehistorikken. `historySync(csv_path, item_li, cwd, now_iso?)` slår sammen og skriver historikken.
- [Kommandolinjeverktøyet](https://www.npmjs.com/package/@webc.site/cli) er konfigurert med tilbakekall for oversettelse og komponentpublisering.
