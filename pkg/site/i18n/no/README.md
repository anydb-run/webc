# Grensesnitt for å bygge nettsteder

Bygg Markdown-dokumenter og komponentdemonstrasjoner til en flerspråklig statisk nettside eller en frakoblet app. Nettstedet tilbyr forhåndsrenderede sider, interaktive komponenter som lastes ved behov, et dokumentasjonsindeks som er lesbart for modeller, samt komprimerte nettstedkart.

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
- `setUiDir(dir)` angir komponentkatalogen. Standardverdien er `ui`.
- `setFromLang(lang)` angir kildespråket. Hvis argumentet utelates, brukes `from` eller `zh` fra innstillingene.
- `setMode(mode)` velger `page`, `app` eller `s3`. Standardverdien er `page`.
- `setOut(dir)` angir rotkatalogen for utdata for `page` og `app`. Ved bygging skrives det til en midlertidig katalog på samme nivå, og først når sider, ressurser og komponentpakker er ferdige, erstattes `<out>/<mode>`. Uavhengige ressursekataloger byttes samtidig, og ved feil rulles endringen tilbake. S3-modusen oppretter eller rydder ikke utdatakatalogen.
- `setCacheDir(dir)` angir rotkatalogen for hurtigbufferen. Standardverdien er `.cache/webc-site`.
- `setImportmap(enable = true)` styrer om importkartet i innstillingene skal brukes. Standardverdien er aktivert.
- `setExtensionless(enable)` styrer om filtyper for statiske ressurser skal utelates. Hvis argumentet utelates, brukes verdien fra innstillingene. I `s3`-modus er dette aktivert som standard.
- `setTran(enable)` Styrer om omsetjingstilbakemeldinga skal kallast før bygging. S3-modusen hoppar som standard over omsetjing, medan andre modusar les `tran` frå konfigurasjonen.
- `setWriteHistory(enable = true)` Styrer om historikk for sida skal skrivast. S3-modusen les alltid berre historikken.

### Statiske ressurser

- `setCdnOut(dir)` Angir utdatakatalogen for ressursar frå den lokale bygginga.
- `setCdnPrefix(prefix)` angir prefikset for ressursadresser. Et avsluttende skråstrek legges til hvis det mangler.
- `setSuffix(suffix)` angir en felles filtype. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriver filtypen for den respektive ressurstypen.
- `setEmit(emit)` Tilpassar skrivinga av statiske ressursar. Tilbakemeldinga tek imot `(buf, kind, ext, hash)` og returnerer ressursnøkkelen. Markdown-nøklar må behalde endinga `.md`.
- `setS3Hooks(false)` lar eksterne publiserere overta to objektgrupper og hoppe over publiseringscallbackene i konfigurasjonen.
- `setConcurrency(n = 16)` begrenser antallet samtidige tilbakemeldinger for skriving av tilpassede ressurser. Innbygde minne- og diskskrivinger utføres direkte.

### Forhåndsvisning og callbacks

- `setPreview(enable)` starter en lokal forhåndsvisningstjeneste etter byggingen.
- `setHost(host)` og `setPort(port)` angir verten og porten forhåndsvisningen skal lytte på. Hvis argumentene utelates, brukes `preview.host` og `preview.port` fra innstillingene.
- `setTranslate(translate)` registrerer en oversettelsesfunksjon. Når oversettelse er aktivert, kalles `translate(conf)` før byggingen.
- `setPublish(publish)` registrerer en funksjon for publisering av komponenter. `publish(conf, comp_li, version, dict_map)` kalles bare når `page` har komponentvisning aktivert og det finnes offisielle komponenter. Skriv til `conf.out_dir` for denne oppgaven. `dict_map` leverer den analyserte ordboken per komponentkatalog.

## Ekstern publisering

Importer `release` fra `@webc.site/site`. Bruk `const [url, compile] = release(cwd)` for å lese nettstedets adresse, og kall `await compile(cdn_prefix, progress)` etter at ressursdomenet er matchet. Den valgfrie `progress`-funksjonen tar imot fasenavn og antall.

Begge stegene bruker den samme lesingen av `site.nt`. Byggetjenesten returnerer `[assets, pages, lang_li]`, og kallerparten er ansvarlig for opplasting. Publikeringstilkallet for nettstedet hoppes over.

## Byggingsresultater

Ruting, demonstrasjon og ordbok deler samme publiseringsomfang. Visningsnettsteder skannes fra formelle komponenter og nettstedets inngangspunkt, mens forretningsnettsteder bare samler inn komponenter via nettstedreferanser. Direkte eller indirekte referanser til utkast rapporteres som avhengighetskjede. Server-side rendering og komponentdistribusjon gjenbruker samme ordbok. Produksjonsbygget leverer inngangskilden direkte til pakkeleggeren og leser skript og stil fra inngangens avhengighetsdiagram. Bare utviklingstjenesten og `webc gen` skriver til `site/.gen`.

`page` og `s3` deler prosessen for generering av ikoner, statiske filer og serviceworker-skript. Statiske filer kontrolleres sammen med stilene i konfigurasjonen, og symbolske lenker som peker på utkastressurser avbryter byggingen. Diskbygget kopierer vanlige statiske filer direkte, og genererte ikoner skrives bare til utdatamappen. Komponentpakken for `page` bruker nedlastingslisten og filene i minnet direkte. Vanlige forretningsnettsteder genererer verken komponentmapper eller demonstrasjonsinnganger. `app` serialiserer sidesdata språk for språk og skriver dataene som parametere til frakoblingsskriptet etter at pakkingen er fullført, slik at pakkeleggeren unngår å analysere sidesdataene for hele nettstedet.

`await job.build()` returnerer en oppsummering av den aktuelle byggingen:

- `mode`: Den aktuelle byggemodusen.
- `page` og `app` returnerer `out_dir` og `cdn_out_dir`.
- S3-modusen returnerer `s3: [assets, pages]`. De to svarer henholdsvis til et separat ressursdomene og hovednettstedet, og lagres etter objektnøkkel som `[Buffer, MIME-type, fullstendig hash?]`. Den innebygde ressursskriveren leverer en fullstendig hash for gjenbruk i publisereren, mens publisereren beregner hash for sider og tilpassede skriveresultater. Nøkkelnavnet for startsiden er `index.html`, og nøkkelnavnene for språksider og dokumentasjon har form som `zh` og `zh/doc/dev`, med typen `text/html; charset=utf-8`.
- `comp_li`: En liste over komponentnavnene som inngikk i byggingen.
- `lang_li`: Liste over nettsidens språk, rangert i samsvar med språkmenyens rekkefølge.
- `route_li`: En liste over utdatastiene for sidene uten språkprefiks.
- `lang_hash_li`: En liste over ressurs-hasser for hvert språk i formatet `[i18n_hash, data_hash]`.
- `cdn_prefix` er ressursadresseprefikset som skript, data, ordbøker og skrifttyper deler.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` er nettstedets rotadresse, mens `name` og `author` brukes til metadata for sidene.
- `from` angir kildespråket. Byggemotoren oppdager sider i katalogen for dette språket, leser publiseringsstatusen og registrerer endringstidspunktet for originalteksten.
- `lang.default` angir hvilket språk som brukes når en besøkende ikke har et matchende språk. Standardverdien er `en`, og språket må inngå i stasjonens språkliste. Når en side uten språkprefiks åpnes, sjekkes først det lagrede valget, deretter browserspråket, og til slutt brukes `lang.default`.
- `lang.order` angir de fremhevde språkene i angitt rekkefølge. I eksemplet ovenfor er engelsk og forenklet kinesisk fremhevet. Samme språk kan kun angis én gang, og deaktiverte språk hoppes over.
- De øvrige språkene vises i innebygd rekkefølge, mens tilpassede språk plasseres sist, sortert etter språkkode. Når `lang.order` utelates, brukes den innebygde rekkefølgen for alle språk. Byggeren genererer direkte den sorterte `LANG_LI`, og sorteringen endrer ikke `lang.default`.
- `out` angir rotkatalogen for utdataene.
- `li` Konfigurer eksterne lenker i toppmenyen i skriveorden. Nøkkelnavn begynner med et lite bokstav og kan inneholde små bokstaver, sifre, bindestreker og understreker. De svarer til ikonklassenavnet i [LinkMenu](https://webc.site/zh/ui/LinkMenu). Verdien skal være en fullstendig HTTP- eller HTTPS-adresse. Hvis feltet er tomt, skjules lenken. Hvis det bare finnes én lenke, åpnes den direkte.
- Maler, ordbøker, inngangspunkter og historikk ligger henholdsvis i `pug/`, `i18n/`, `entry/` og `history.csv` i nettstedskatalogen.
- `doc_comp` angir komponentene som brukes for Markdown-dokumenter. Standardverdiene er `Code`, `H1`, `Md` og `O`.
- `css` er en liste over globale stilark. Den ignoreres i `app`-modus.
- `math.font` er et stilark for skrifttyper som lastes inn på sider med formler, mens `md` styrer lenker til dokumenter, innholdsfortegnelsen, standardadresser for bilder og at eksterne lenker åpnes i et nytt vindu.
- `favicon` styrer kildefilen for nettstedets ikon, bakgrunnsfarge, marginer, navn og temafarge. I `app`-modus genereres det ikke noe ikon.
- `preview.host` og `preview.port` er standardverdiene for forhåndsvisningstjenesten.
- Som standard brukes de innebygde `pug/404.pug` og `view/http404.js` for å render 404-sider. Disse kan overskrives lokalt med `site/pug/404.pug` eller `site/view/http404.js`, eller deaktiveres ved å sette `not_found: false` i `site.nt`.

### Målkonfigurasjon og publisering

`page`, `app`, `s3`-segmentene dekker konfigurasjonen for henholdsvis de tilsvarende modusene. `publish.js` i sitemappen eksporterer som standard `{ page, app, s3 }`-objektet, som slås sammen med den tilsvarende målkonfigurasjonen.

- `prefix` angir prefikset for adressene til statiske ressurser. Standardverdien for `page` er `/a/`, mens `s3` må angis som en adresse på en annen opphavstjeneste enn nettstedet.
- `cdn_out` angir katalogen for lokale ressursar og blir berre brukt ved lokal utskrift. `suffix` angir ressursendinga. Markdown beheld alltid `.md`.
- `extensionless` avgjør om ressursenes suffiks skal utelates.
- `importmap` angir kartleggingen av eksterne avhengigheter. Både navn og adresser må enten ende med `/` eller ikke ende med `/`. I `app`-modus må alle avhengigheter pakkes på forhånd; importkartlegging kan ikke beholdes.
- Konfigurer `s3.publish(assets, pages)` i `publish.js`. Byggemaskinen samler en komplett liste i minnet og venter på at publiseringscallbackene fullføres. Begge objektgruppene bruker stier som nøkler og `[Buffer, MIME-type]` som verdier. Hvis ingen callback er konfigurert, bygges det bare.
- S3 genererer og komprimerer HTML for hvert språk. Flerspråklige lenker skrives inn i nettstedskartet.
- Grafikken på startskjermen vedlikeholdes i [wait.svg](../../src/svg/wait.svg). Ved bygging innelegges kun én SVG, og `.W:before` og `.W:after` deler den samme `data:`-adressen, slik at ingen ekstra bildeforespørsler trengs. To sirkellag roterer med ulike hastigheter og gir en flytende effekt langs den indre kanten. Endringer i grafikken vil påvirke all HTML som bruker den.
- Fast inngangspunkt `/B.js` registrerer først importkartet, laster deretter stiler og moduler parallelt. Når alle forespørsler er fullført, fjernes `W`-klassen fra `body`. Når systemet er satt til reduserte bevegelser, står grafikken stille; når skript er deaktivert, vises statisk innhold direkte.
- Ved publisering settes `Content-Type` basert på objekttypen. Last først opp hashede ressurser. Ved første tilkobling skrives `B.js` først, deretter vanlige sider og startsiden. Ved senere publisering byttes `B.js` etter startsiden. Sett `Cache-Control: no-store` for `/B.js`, og sørg for at CDN og arbeidstråder på serveren hopper over hurtigbufferen.
- `webc site s3 --preview` leverer sider og statiske ressurser direkte fra minnet og hopper over publiseringscallbackene. Med unntak av rotstien omdirigerer adresser som slutter med skråstrek med 301 til adresser uten avsluttende skråstrek, samtidig som spørringsparametrene beholdes.

### Navigasjon og ruting

Interne hopp bestemmer det nødvendige sidepanelet ut fra ruten, og hovedinnholdet og sidepanelet leses parallelt. Sidepanel og søk for samme adresse deler den pågående forespørselen, som avbrytes først når den siste leseren forlater siden. Offline-applikasjoner leser direkte fra innebygd data.

Både `nav` og `route` bruker utdatastien `out` som nøkkel; oppføringene i `nav` vises i toppmenyen i den rekkefølgen de er skrevet, og for heving brukes det statiske prefikset til `out` (f.eks. `doc/{path}` matcher `doc` og `doc/*`). `nav`-oppføringer med plassholdere må uttrykkelig angi `href` (f.eks. `href: doc`).

Følgende felt støttes for hver oppføring:

- `i18n`: Brukes bare i `nav`, tilsvarende oversettelsesnøkkel, standardverdien er `out`.
- `href`: Brukes bare i `nav`, utdatastien som navigeringslenkens mål, standardverdien er `out`.
- `src`: Mal for kildefilen, støtter `{lang}`, `{name}` og `{path}`. Hvis utelatt, behandles som en virtuell side med bare utdata.
- `view`: Navnet på visningen som skal renderes. Standard er `doc`.
- `ignore`: Liste over filnavn eller relative stier som skal ignoreres.
- `rss`: Angis som `true` for å legge til standard-RSS. Du kan også angi et kanalnavn.
- `back`: Returmål, inkluderer `out`, oversettelsesnøkkelen `i18n` og `mode` (`all` eller `mob`).
- `href_base`, `dir_base` og `img_base`: Overskriv standardadressene for lenker til dokumenter, innholdsfortegnelsen og bilder.
- `ext_blank`: Overskriv om eksterne lenker skal åpnes i et nytt vindu.

Dokumentruting bruker konsekvent `doc/{path}` og `href: doc`:

- `README.md` slås sammen med katalogrutingen (rotkatalogens `README.md` utdataes som `doc`, underkatalogens `<dir>/README.md` utdataes som `doc/<dir>`).
- Dersom nettstedet definerer en `doc/*`-ruting som inneholder `{lang}`, må en ikke-tom rekkefølge for sidemenyen deklareres i `<doc_root>/index.nt` (både flate lister og nestede kart støttes; oppføringer kan utelate `.md`-suffikset). Mangler den eller er tom, avbrytes byggingen umiddelbart.
- Når `index.nt` utelater `README`, ligger dokumentforsiden `doc` fortsatt fast øverst; sider som ikke er oppført, legges til sist i alfabetisk rekkefølge etter sti.
- Hvis en `name.md` i en underkatalog etter fjerning av frontmatter bare inneholder én overskrift på nivå 1 (`# Tittel`), brukes den som gruppeetikett for katalogen og genererer ikke en egen side. Mangler oversettelsen, faller den tilbake til tittelen i kilespråket. `name.md`-filer med brødtekst behandles fortsatt som vanlige sider.

Sider sorteres stabilt etter utdatasti. For samme utdata beholdes kun den første matchende kilden.

- Ved publisering utelater `publish: false` i kildeoverskriften den tilhørende ruten, komponenten, ordboken og den flerspråklige indeksen. Når en offentlig komponent eller demonstrasjonen av den direkte eller indirekte refererer til et utkast, lister byggingen opp avhengighetskjeden og stopper.
- Når oversettelsen for en publisert side mangler, er tom eller er merket som utkast for seg selv, samler byggingen feilene og beholder den opprinnelige publiseringskatalogen. Manglende ord i ordboken forhindrer også publisering.
- Utviklermodus (`webc dev`): Sider og komponenter merket med `publish: false` vises fortsatt med kort beskrivelse, brødtekst og demonstrasjon, og et «Ikke publisert»-merke legges på kort og tittel, men de inngår ikke i `llms.txt`, `sitemap.xml` eller RSS. Manglende oversettelser hindrer ikke vising av tilgjengelige språk. Ved å aksesse dokument- eller bloggspråkstier som ikke er oversatt, returneres 404.

## Flerspråklig indeks

I `site.nt` settes `url` til den fullstendige adressen til det offisielle nettstedet, for eksempel `https://webc.site`. Både `page` og `s3` publiserer språkindekser og nettstedkart på hovednettstedet. Utviklingstjeneren bruker banene til `page`. Frakoblede apper genererer bare `index.html` og `app.js`.

- `/llms.txt` viser indeksinngangene oppført etter språk, der språket som er valgt som standard, står øverst.
- `/zh/llms.txt` grupperer innholdet etter dokumenter, blogg og komponenter, og viser tittel, innledning og Markdown-adresse. I andre språk erstattes `zh` med den tilsvarende språkkoden.
- `/sitemap.xml` er hovedindeksen som sendes til søkemotorer. For hvert språk begynner man med en fil som `/zh/sitemap.xml.gz`. Når antallet nettadresser overstiger 50 000, eller filen etter dekompresjon overstiger 50 MiB, fortsetter man med deler som `sitemap-2.xml.gz`. Ved distribusjon leveres gzip-filene uendret for å unngå ny komprimering.
- Hver sitemapp-post oppfører kun den kanoniske webadressen, de tilgjengelige oversettelsene og `x-default` som peker på `lang.default`. Når den originale teksten har endringshistorikk, skrives `lastmod`. Oversettelser har ingen uavhengig endringshistorikk, og feltet utelates.

### Markdown-hovedinnhold

Bare sider med tilhørende kildefiler eksporterer hovedinnhold. Under byggingen fjernes metadataen i toppen, og arkivfiler og bilder gjenbruker baseadressen til `md`.

- `page` tilgjengeliggjør filer som `/zh/index.md` og `/zh/doc/dev.md` direkte. Hovedinnholdet kan lenke til hverandre ved hjelp av disse banene.
- I S3-modusen plasseres hovedteksten i ressurssamlingen med nøkkelnavnet `<hash>.md` og typen `text/markdown; charset=utf-8`. Byggemaskinen fastslår først adressen til hovedteksten og genererer deretter sider og indeksfiler som refererer til denne adressen.
- I `s3`-modus peker innbyrdes lenker mellom dokumenter i hovedinnholdet til nettsidene for det aktuelle språket, slik at filnavnene til to dokumenter ikke blir avhengige av hverandre. Nettsiden tilbyr adressen til Markdown-versjonen for den aktuelle versjonen.

Startvisningen og påfølgende navigasjon deler modullastingsoppgaver etter visningsnummer. Ved bytte av artikkel gjenbrukes den allerede lastede visningskoden, mens sideinnhold og monteringsstatus fremdeles håndteres av gjeldende side. Etter en lastefeil hentes modulen på nytt ved neste navigasjon.

Nettsider peker via `rel="describedby"` til språkindeksen og via `rel="alternate" type="text/markdown"` til hovedteksten. Når side eller språk skiftes, oppdateres standardadressen, de gjensidige språklenkene, delingssammendraget og strukturerte data synkront. 404-siden merkes som `noindex`.

Se [llms.txt-forslaget](https://llmstxt.org/), [nettstedkartprotokollen](https://www.sitemaps.org/protocol.html) og [Googles veiledning for flerspråklige nettsider](https://developers.google.com/search/docs/specialty/international/localized-versions) for formatreferanse.

## Offentlige filer

`public/` i prosjektets rotkatalog svarar til rotstien på nettstaden. Under utvikling blir filene leverte av Rsbuild, og `page` kopierer dei til utdatakatalogen. S3-modusen les dei inn i objektmengda for hovuddomenet. Fråkopla applikasjonar inneheld ikkje desse filene.

- Nettstedsikonet blir lese frå `logo.svg` i nettstedskatalogen. Ved lokal bygging blir kildefila kopiert som `public/favicon.svg`. S3-modusen genererer eit objekt med same namn i minnet. Begge modusane genererer òg `favicon.ico`, PNG og applikasjonslista. Nettlesaren hentar faneikonet frå `/favicon.ico`.
- Når utviklingstjeneren skanner ruter, leses kun kildeteksten. Først ved tilgang til en side, katalog eller indeks leses oversettelsen på det aktuelle språket. Både oversettelser og resultater for manglende oversettelser buffres frem til neste skanning. Før publisering kontrolleres likevel oversettelsene for alle sider.
- Utviklingsserveren samler lagringer i katalogene for nettsted, komponenter og utvidelser innenfor en kort tidsperiode til én skanning. Skanningen utføres sekvensielt, og ved suksess skiftes ruten. Ved feil i konfigurasjonen beholdes gjeldende side. Rett feilen og lagre på nytt for å prøve igjen.
- Utviklingstjenesten overvåker kildefilen for ikonet. Når den lagres, genereres ikonet automatisk på nytt, og siden varsles om å oppdateres. Hvis SVG-filen midlertidig ikke kan analyseres, beholdes den forrige versjonen av ikonet, og oppdateringen fortsetter når feilen er rettet.
- App-manifesten tilbyr gjennomsiktige ikoner og ikoner som kan beskjæres i størrelsene 192 og 512 piksler. For ikoner som kan beskjæres og Apple-ikonet for berøringsskjerm brukes `favicon.bg` som bakgrunnsfarge. `favicon.pad` angir marginen på én side i et 64-enheters lerret, med standardverdien 12. Ikonet som kan beskjæres, må ha minst 14 enheters margin, slik at alle fire hjørnene i det firkantede motivet befinner seg innenfor det [runde sikkerhetsområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Committ kildefilen for ikonet, nettstedskonfigurasjonen og de offentliggjorte filene som vedlikeholdes manuelt. Ikonene og app-manifesten som genereres automatisk i `public/`, trenger ikke committes. Filnavnene fremgår av `.gitignore` i prosjektets rotmappe.
- Ved første oppstart opprettes en manglende `robots.txt`. Deretter beholdes eventuelle manuelle endringer. Hvis domenet endres, må nettadressen til nettstedskartet oppdateres tilsvarende.
- Verifikasjonsfilen for domenet kan plasseres i `public/`. Nettstedskartet og RSS genereres ut fra rutingen og trenger ikke vedlikeholdes manuelt.

## Hjelpende uteksportering

Ved import etter sti eksponeres også følgende hjelpende grensesnitt for bygging:

- `@webc.site/site/conf.js` sin `confLoad(options)`: Parametrene inkluderer `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Funktionen returnerer en normalisert nettstedskonfigurasjon.
- `@webc.site/site/dev.js` eksporterer som standard en funksjon for å starte utviklingstjeneren. Parametrene inkluderer `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` og `host`.
- I `@webc.site/site/route.js` returnerer `routeScan(conf)` `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Sider med kildefiler leser hovedinnholdet via `page.source.text(lang)`. Steder som tidligere kalte `text.get(lang)` skal nå kalle denne funksjonen, og ved sjekk for om en oversettelse finnes sammenlignes verdien med `undefined`.
- [Kommandolinjeverktøyet](https://www.npmjs.com/package/@webc.site/cli) er konfigurert med tilbakekall for oversettelse og komponentpublisering.
