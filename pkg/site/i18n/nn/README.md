# Grensesnitt for å byggje nettstader

Bygg Markdown-dokumentasjon og komponentdemonstrasjonar til ein fleirspråkleg statisk nettstad eller ein frakopla applikasjon. Nettstaden tilbyr førehandsrenderte sider, interaktive komponentar som lastast ved behov, ein dokumentasjonsindeks som er lesbar for modellar, og ein komprimert sidemappe.

Importer `init` frå `@webc.site/site` og send med rotkatalogen til prosjektet. Kvar kall av `init(cwd)` opprettar ein eigen oppgåve. Kall `setXxx` etter behov og utfør deretter `await job.build()`. Som standard les han `site/site.nt` og nyttar byggjemodusen `page`. Alle innstillingsmetodane returnerer den gjeldande oppgåva, slik at dei kan kallast i kjede.

## Bruk

Demonstrasjonen kjem frå [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Bygg utdata for statiske sider utan å utføre omsetjing eller skrive historikk
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Oppgavemetodar

### Inndata og byggjemodus

- `init(cwd = process.cwd())` opprettar ein eigen byggjeoppgåve.
- `setConf(path)` angir nettstadkonfigurasjonsfila. Dersom du utelèt parametaren, les han `site/site.nt`.
- `setSiteDir(dir)` angir nettstadkatalogen. Standard er `site`.
- `setUiDir(dir)` fastset komponentkatalogen. Standard er `ui`.
- `setFromLang(lang)` angir kjeldespråket. Dersom du utelèt parametaren, nyttar han `from` eller `zh` frå konfigurasjonen.
- `setMode(mode)` vel `page`, `app` eller `s3`. Standard er `page`.
- `setOut(dir)` stiller inn rotkatalogen for utdata til `page` og `app`. Under bygging blir det skrive til ein mellombels katalog på same nivå, og `<out>/<mode>` blir erstatta først når sider, ressursar og komponentpakkar er ferdige. Uavhengige ressurskatalogar blir bytte samstundes, og ved feil blir endringane rulla tilbake. S3-modusen opprettar eller ryddar ikkje utdatakatalogen.
- `setCacheDir(dir)` angir rotkatalogen for hurtigbufring. Standard er `.cache/webc-site`.
- `setImportmap(enable = true)` styrer om importkartet i konfigurasjonen skal nyttast. Som standard er det aktivert.
- `setExtensionless(enable)` styrer om utvidingane for statiske ressursar skal utelattast. Dersom du utelèt parametaren, nyttar han verdien frå konfigurasjonen. For `s3` er dette aktivert som standard.
- `setTran(enable)` styrer om omsetjingstilbakekallet skal kallast før bygging. S3-modusen hoppar som standard over omsetjinga, medan andre modusar les `tran` frå konfigurasjonen.
- `setWriteHistory(enable = true)` styrer om sidehistorikk skal skrivast. S3-modusen les alltid berre historikken.

### Statiske ressursar

- `setCdnOut(dir)` stiller inn katalogen for utdata til ressursar frå den lokale bygginga.
- `setCdnPrefix(prefix)` angir prefikset for ressursadressar og legg til eit skråstrek på slutten dersom det manglar.
- `setSuffix(suffix)` angir ein felles suffiks. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriv dette for kvar sin ressurstype.
- `setEmit(emit)` tilpassar skrivinga av statiske ressursar. Tilbakekallet tek imot `(buf, kind, ext, hash)` og returnerer ressursnøkkelen. Markdown-nøklar må behalde endinga `.md`.
- `setS3Hooks(false)` lèt ein ekstern publiserar ta over kontrollen over dei to objekta og hoppe over publiseringsreturkallet i konfigurasjonen.
- `setConcurrency(n = 16)` avgrensar talet på samtidige tilpassa returkall for skriving av ressursar. Innbygde skriveoperasjonar for minne og disk blir utførte direkte.

### Førehandsvising og tilbakemeldingar

- `setPreview(enable)` startar ein lokal førehandsvisingsteneste etter byggjinga.
- `setHost(host)` og `setPort(port)` angir adressa og porten som førehandsvisinga skal lytte på. Dersom du utelèt parametrane, nyttar han `preview.host` og `preview.port` frå konfigurasjonen.
- `setTranslate(translate)` registrerer ein omsetjingsfunksjon. Når omsetjing er aktivert, blir `translate(conf)` kalla før byggjinga.
- `setPublish(publish)` registrerer ein publiseringsfunksjon for komponentar. Berre når `page` har komponentvising aktivert og det finst offisielle komponentar, blir `publish(conf, comp_li, version, dict_map)` kalla. Skriv inn `conf.out_dir` for denne oppgåva. `dict_map` leverer den tolka ordboka per komponentkatalog.

## Ekstern publisering

Importer `release` frå `@webc.site/site`. Les nettstadadressa med `const [url, compile] = release(cwd)`, og kall `await compile(cdn_prefix, progress)` etter at ressursdomenet er matcha. Den valfrie `progress`-funksjonen tek imot stegnamn og tal.

Dei to stega deler den same lesinga av `site.nt`. Byggaren returnerer `[assets, pages, lang_li]`, og kallaren er ansvarleg for opplastinga, medan publiseringskallet for nettstaden blir hoppa over.

## Byggjeresultat

Ruting, demonstrasjon og ordbok deler same publiseringsområde. Visingsnettstaden skannar formelle komponentar og inngangspunkt til nettstaden, medan forretningsnettstaden berre samlar inn komponentar via referansar til nettstaden. Direkte eller indirekte referansar til utkast vil gje ei avhengnadskjede. Server-side rendering og komponentdistribusjon gjenbrukar same sett med ordbøker. Produksjonsbyggjinga gir inngangskoden direkte til pakkeleggjaren og les skript og stil frå avhengnadsgrafen til inngangspunktet. Berre utviklingstenesta og `webc gen` skriv til `site/.gen`.

`page` og `s3` deler same genereringsprosess for ikon, statiske filar og tenestetrådsskript. Statiske filar blir kontrollerte saman med stilane i konfigurasjonen, og symbolske lenkjer til ressursar i utkast vil stoppe byggjinga. Diskbyggjing kopierer vanlege statiske filar direkte, medan genererte ikon berre blir skrivne til utdatamappa. Komponentpakka til `page` nyttar nedlastingslista og filane direkte frå minnet. Vanlege forretningsnettstader genererer korkje komponentmapper eller demonstrasjonsinngangar. `app` serialiserer sidesdata språk for språk og skriv dataene som parameterar til frakopleingsskriptet etter at pakkinga er ferdig, slik at pakkeleggjaren ikkje treng å analysere sidesdata for heile nettstaden.

`await job.build()` returnerer ei oversikt over byggjinga:

- `mode`: den gjeldande byggjemodusen.
- `page` og `app` returnerer `out_dir` og `cdn_out_dir`.
- S3-modusen returnerer `s3: [assets, pages]`. Dei to svarar høvesvis til eit eige ressursdomene og hovudnettstaden, og blir lagra med objekt-nøklar som `[Buffer, MIME-type, fullstendig samletrekk?]`. Den innebygde ressursinnskrivaren leverer fullstendige samletrekk som publiseraren kan gjenbruke, medan publiseraren sjølv reknar ut samletrekk for sider og resultat frå tilpassa innskrivingar. Nøkkelen for startsida er `index.html`, medan nøklar for språkstartsider og dokumentasjon har forma `zh`, `zh/doc/dev` med typen `text/html; charset=utf-8`.
- `comp_li`: ei liste over namna på komponentane som inngår i byggjinga.
- `lang_li`: Lista over nettsidens språk, rekka i same rekkjefølgje som språkmenyen.
- `route_li`: ei liste over utdatastienar for sidene, utan språkprefiks.
- `lang_hash_li`: ei liste over ressurs-hashar for kvart språk, i forma `[i18n_hash, data_hash]`.
- `cdn_prefix` er felles prefiks for ressursadressene til skript, data, ordbøker og skrifttypar.
- `font_math_key`: adressa til matematikkfonten som blir brukt på sider med formlar. Dersom ingen sider inneheld formlar, er verdien ei tom streng.
- `emit_cnt` og `dedup_cnt`: talet på ressursar som vart skrivne, høvesvis etter duplisering.
- `page_count`: talet på standardiserte sider, utan språkduplikatar og omdirigeringssider.
- `any_math`: om det finst sider som krev at matematikkfonten blir lasta inn.
- `favicon_generated`: om nettstadsikonet vart generert på nytt denne gongen.
- Når førehandsvising er aktivert, blir dessutan `url` og `server` returnerte. Steng tenesta med `server.stop()`.

## Nettstadkonfigurasjon

Standardkonfigurasjonen kjem frå `site/site.nt`. Dei grunnleggjande felta er:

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

- `url` er rotadressa til nettstaden, medan `name` og `author` blir brukte i metadataa for sidene.
- `from` fastset kjeldespråket. Byggaren finn sider i katalogen for dette språket, les publiseringsstatusen og registrerer endringstidspunktet for originalteksten.
- `lang.default` oppgjev språket som blir brukt når ein vitjande ikkje har noko samsvarande språk, standard er `en`, og det må stå i lista over nettstadsspråk. Når ein vitjar sider utan språkprefiks, blir lagra val matcha først, deretter nettlesarspråket, og til slutt blir `lang.default` brukt.
- `lang.order` fastset språka som skal liggje øvst, i rekkjefølgja i lista. Dømet over set engelsk og forenkla kinesisk øvst; same språk kan berre oppgjevast éin gong, og språk som ikkje er aktiverte, blir hoppa over.
- Dei andre språka blir ordna etter innebygd rekkjefølgje, og tilpassa språk blir sette sist etter kode. Når `lang.order` er utelaten, følgjer alle språka den innebygde rekkjefølgja. Byggjaren genererer direkte den sorterte `LANG_LI`; sorteringa endrar ikkje `lang.default`.
- `out` fastset rotkatalogen for utdata.
- `li` Konfigurer eksterne lenkjer i toppfeltet i skriveorden. Nøkkelnamna byrjar med eit lite bokstav og kan innehalde små bokstavar, siffer, bindestrekar og understrekar, og svarar til ikonklassenamna i [LinkMenu](https://webc.site/zh/ui/LinkMenu). Verdien skal vere ei fullstendig HTTP- eller HTTPS-adresse. Dersom feltet er tomt, blir inngangen skjult. Dersom det berre finst éin post, blir lenkja opna direkte.
- Mal, ordbøker, inngangspunkt og historikk ligg høvesvis i `pug/`, `i18n/`, `entry/` og `history.csv` i nettstadkatalogen.
- `doc_comp` angir komponentane som skal brukast for Markdown-dokumentasjon. Standard er `Code`, `H1`, `Md` og `O`.
- `css` er ei liste over globale stilark og blir ignorert i `app`-modus.
- `math.font` er skriftbladet som blir lasta inn på sider med formlar, medan `md` styrer grunnadressa for lenkjer i dokumentet, innhaldsforteljing og bilete, samt om eksterne lenkjer skal opnast i nytt vindauge.
- `favicon` styrer kjeldefila, bakgrunnsfargen, marginane, namnet og temafargen til nettstedsikonet. I `app`-modus blir det ikkje generert noko ikon.
- `preview.host` og `preview.port` er standardverdane for førehandsvisingstenesta.
- Som standard blir innebygde `pug/404.pug` og `view/http404.js` brukte til å rendre 404-sida. Dei kan overstyrast lokalt i `site/pug/404.pug` eller `site/view/http404.js`, eller slåast av med `not_found: false` i `site.nt`.

### Målkonfigurasjon og publisering

`page`, `app` og `s3`-delene dekkjer konfigurasjonen for høvesvis modus. `publish.js` i stasjonskatalogen eksporterer som standard `{ page, app, s3 }`-objektet, som slårast saman med målkonfigurasjonen.

- `prefix` set prefikset for adressene til statiske ressursar. Standardverdien for `page` er `/a/`, medan `s3` må setjast til ein adresse på ein annan opphavsdomeine enn nettstaden.
- `cdn_out` stiller inn katalogen for lokale ressursar og blir berre brukt ved lokal utdata. `suffix` stiller inn ressursendinga. Markdown beheld alltid `.md`.
- `extensionless` styrer om ressursuffiksen skal utelatast.
- `importmap` set kartlegginga av eksterne avhengnader. Både namn og adressar må anten ende med `/` eller alle ikkje ende med `/`. I `app`-modus må alle avhengnader pakkerast på førehand, og importkartlegging kan ikkje haldast att.
- Konfigurer `s3.publish(assets, pages)` i `publish.js`. Byggaren samlar inn ei fullstendig liste i minnet og ventar på at publiseringsreturkallet blir fullført. Begge objekta bruker sti som nøkkel og `[Buffer, MIME-type]` som verdi. Når det ikkje er konfigurert noko returkall, blir det berre bygd.
- S3 genererer og komprimerer HTML for kvart språk. Lenkjer til fleire språk blir skrivne inn i nettstedskartet.
- Grafikken på inngangssida vedlikeheldast i [wait.svg](../../src/svg/wait.svg). Ved bygging inlinerast berre éin SVG, og `.W:before` og `.W:after` deler den same `data:`-adressa, slik at det ikkje krevst ekstra biletforsøkingar. To sirkelringslag roterer med ulike fartar, noko som gjev innkanten ei flytande karakter. Endringar i grafikken påverkar all HTML der ho er i bruk.
- Det faste inngangspunktet `/B.js` registrerer først import-mapping og lastar deretter stilar og modulskript samstundes. Etter at alle forespurnader er fullførte, fjernast `W`-klassen frå `body`. Når systemet er innstilt på reduserte bevegelige effektar, står grafikken still. Når skript er deaktivert, visast statisk brødtekst direkte.
- Ved publisering, sett `Content-Type` etter objekttype. Last først opp hashressursar. Ved første tilkopling skriv du først `B.js`, deretter vanlege sider og startsida. Ved seinare publisering byter du `B.js` etter startsida. Sett `Cache-Control: no-store` for `/B.js`, og sørg for at CDN-et og arbeidstrådene til tenesta hoppar over hurtigbufringa.
- `webc site s3 --preview` leverer sider og statiske ressursar direkte frå minnet og hoppar over publiseringsreturkallet. Med unntak av rotstien blir adresser som endar med skråstrek omdirigerte med 301 til adresser utan skråstrek, medan spørringsparametrane blir haldne att.

### Navigasjon og ruting

Navigasjon innanfor nettstaden fastset den nødvendige sidepanelet ut frå rutinga, og hovudteksten og sidepanelet blir lest parallelt. Sidepanelet og søket for same adresse deler pågåande førespurnader, og førespurnaden blir først avslutta når den siste lesaren forlar sida. Fråkopla appar les direkte frå innbygde data.

`nav` definerer navigasjonspunkt. Kvart punkt inneheld `key`, `href` og valfri `match`. `key` svarar til ein omsetjingsnøkkel, `href` er utdatapaden til målsida, og `match` blir brukt til å avgjera om det gjeldande punktet skal markerast.

`route` definerer kjelde og utdata for kvar side. Felta i kvart punkt er:

- `src`: Mal for kildefila, med støtte for `{lang}`, `{name}` og `{path}`. Dersom dette utelatast, blir sida rekna som ei side med berre utdata.
- `out`: Mal for utdatapaden. Dei same plasshaldarane som i `src` kan brukast.
- `view`: Namnet på visninga som skal renderast. Standard er `doc`.
- `ignore`: Liste over filnamn eller relative stiar som skal ignorast.
- `rss`: Set til `true` for å leggje til standard RSS. Ein kan òg oppgje namnet på kanalen.
- `back`: Mål for tilbakeknappen. Innheld `out`, omsetjingsnøkkel `label` og `mode` (`all` eller `mob`).
- `href_base`, `dir_base` og `img_base`: Overskriv grunnadressene for lenkjer i dokumentet, innhaldsforteljing og bilete.
- `ext_blank`: Overskriv om eksterne lenkjer skal opnast i nytt vindauge.

Sider blir stabilt sorterte etter utdatapass. For same utdata blir berre den fyrste samsvarande kjelda bevart.

- Ved publisering fører `publish: false` i hovudet til kjeldeteksten til at den aktuelle ruta, komponenten, ordboka og den fleirspråklege indeksen blir utelatne. Dersom ein offentleg komponent eller demonstrasjonen hans direkte eller indirekte viser til eit utkast, listar bygginga opp avhengigheitskjeda og stansar.
- Dersom omsetjinga til ei publisert side manglar, er tom eller er merkt som utkast for seg, samlar bygginga opp feil og held den tidlegare publiserte katalogen. Manglande ord i ordboka hindrar òg publisering.
- Utviklingsmodus (`webc dev`): Sider og komponentar markert som `publish: false` viser likevel introduksjon, brødtekst og demo, og får eit «Ikkje publisert»-merke på kort og overskrift, men kjem ikkje inn i `llms.txt`, `sitemap.xml` eller RSS. Manglande omsetjingar påverkar ikkje vising av eksisterande språk; ved besøk på uoversette dokument- eller bloggspråksvegar returnerast 404.

## Fleirspråkleg indeks

I `site.nt` skal `url` setjast til den fullstendige adressa til det offisielle nettstedet, til dømes `https://webc.site`. Både `page` og `s3` publiserer språkindeks og nettkart på hovudnettstaden. Utviklingstenaren nyttar stiane til `page`. Ein frakopla applikasjon skriv berre ut `index.html` og `app.js`.

- `/llms.txt` listar indeksinngangar etter språk, med standardbesøkarspråket øvst.
- `/zh/llms.txt` grupperer innhaldet etter dokumentasjon, blogg og komponentar, og listar tittel, kort omtale og Markdown-adresse. For andre språk byttar ein ut `zh` med den tilhøyrande språkkoden.
- `/sitemap.xml` er hovudindeksen som blir send inn til søkemotorar. For kvart språk byrjar ein med filar som `/zh/sitemap.xml.gz`. Når talet på nettadressar overstig 50 000, eller den utpakka fila overstig 50 MiB, genererast ytterlegare delar som `sitemap-2.xml.gz`. Ved distribusjon skal gzip-filane leverast uendra for å unngå ny komprimering.
- Kvar oppføring i nettstadskartet tek berre med den kanoniske nettadressa og listar tilgjengelege omsetjingar og `x-default` som peikar på `lang.default`. Når kjeldeteksten har historikk, blir `lastmod` skriven inn. Omsetjingar har ikkje eiga endringshistorikk, så feltet blir utelate.

### Markdown-hovudinnhald

Bert sider med kildefil blir eksporterte med hovudinnhald. Under bygginga blir metadataen i hovudet fjerna, og arkivfilene og bileta nyttar grunnadressa til `md`.

- `page` tilhandlar direkte filer som `/zh/index.md`, `/zh/doc/dev.md` og liknande. Hovudinnhaldet kan lenkje til kvarandre via desse stiane.
- I S3-modusen blir hovudteksten lagd i ressurskolleksjonen med nøkkelnamnet `<hash>.md` og typen `text/markdown; charset=utf-8`. Byggaren fastset først adressa til hovudteksten og genererer deretter sider og indeksar som viser til denne adressa.
- I `s3`-modus peikar innbyrdes lenkjer mellom dokument i hovudinnhaldet til nettsidene på det aktuelle språket, slik at filnamna til to dokument ikkje blir avhengige av kvarandre. Nettsidene gjev adressa til Markdown-versjonen som er gjeldande.

Førstesida og seinare navigasjonar delar modullastingsoppgåvene etter visningsnummer. Ved skifte av artikkel rebrukast allereie lasta visingskode, medan sideinnhaldet og monteringstilstanden framleis blir handtekt av den gjeldande sida. Ved lastefeil blir modulen ber om på nytt ved neste navigasjon.

Nettsider peikar via `rel="describedby"` til språkindeksen og via `rel="alternate" type="text/markdown"` til hovudteksten. Når ein byter side eller språk, blir standardadresse, innbyrdes språklenkjer, delingssamandrag og strukturerte data oppdaterte samstundes. 404-sida blir merkt som `noindex`.

For format, sjå [llms.txt-forslaget](https://llmstxt.org/), [sidemappeprotokollen](https://www.sitemaps.org/protocol.html) og [Google sine retningslinjer for fleirspråklege nettsider](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Opne filer

`public/` i rotkatalogen til prosjektet svarar til rotstien på nettstaden. Under utvikling blir filene leverte av Rsbuild, `page` kopierer dei til utdatakatalogen, og S3-modusen les dei inn i objektmengda for hovudnettstaden. Fråkopla applikasjonar inneheld ikkje desse filene.

- Nettstedsikonet blir lese frå `logo.svg` i nettstedsdirektoriet. Ved lokal bygging blir kildefila kopiert som `public/favicon.svg`. S3-modusen genererer eit objekt med same namn i minnet. Begge modusane genererer òg `favicon.ico`, PNG og applikasjonslista. Nettlesaren les fanegikonet frå `/favicon.ico`.
- Når utviklingstenaren skannar rutinga, les han berre kjeldeteksten. Omsetjinga for det aktuelle språket blir først lese når ein opnar ei side, katalog eller indeks. Både omsetjingar og manglande omsetjingar blir lagde i hurtigminnet fram til neste skanning. Før publisering blir omsetjingane på alle sidene likevel kontrollerte.
- Utviklingsserveren slår saman fleire lagringar på kort tid i katalogane for nettstaden, komponentar og utvidingar til éin skanning. Skanninga blir utført i rekkjefølgja, og ved suksess skiftar routen. Vid konfigurasjonsfeil vert den gjeldande sida bevart; rett konfigurasjonen og lagre for å prøve på nytt.
- Utviklingstenesten overvakar kjeldefila til ikonet. Når ho blir lagra, blir ikonet automatisk generert på nytt, og sida får beskjed om å oppdaterast. Dersom SVG-en midlertidig ikkje kan tolkast, blir den førre versjonen av ikonet halden att, og oppdateringa blir fortsett når feilen er retta.
- Applikasjonslista tilbyr gjennomsiktige ikon og ikon som kan beskjærast, på høvesvis 192 og 512 pikslar. Ikon som kan beskjærast og Apple-ikon for peikefingerar brukar `favicon.bg` som bakgrunnsfarge. `favicon.pad` angir marginen på éi side i eit 64-einingars lerret, standardverdi 12. Ikon som kan beskjærast, må ha minst 14 i margin slik at alle fire hjørna av det firkanta motivet ligg innanfor det [runde tryggleiksområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Send inn kjeldefila til ikonet, nettstedskonfigurasjonen og dei opne filene som blir vedlikehaldne manuelt. Ikon og applikasjonsliste som blir genererte automatisk under `public/`, treng ikkje sendast inn. Filnamna står i `.gitignore` i rotmappa til prosjektet.
- Ved fyrste oppstart blir ei manglande `robots.txt` oppretta, men seinare blir manuelle endringar haldne att. Dersom domeinet blir endra, må sidesitemap-adressa i fila oppdaterast til same tid.
- Domeineverifiseringsfilen kan leggjast i `public/`. Sidesitemap og RSS blir genererte ut frå rutinga og treng ikkje vedlikehaldast manuelt.

## Hjelpande eksportar

Ved import etter sti blir òg desse hjelpande byggjeinterfata tilgjengelege:

- `confLoad(options)` i `@webc.site/site/conf.js`: Parameterane omfattar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Funksjonen returnerer ei normalisert nettstadskonfigurasjon.
- `@webc.site/site/dev.js` eksporterer som standard ein startfunksjon for utviklingstenaren. Parameterane omfattar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: returnerer `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Sider med ei kjedefil les hovudteksten via `page.source.text(lang)`. Stader der ein tidlegare kalla `text.get(lang)`, skal no kalle denne funksjonen, og ved kontroll for om det finst omsetjing samanliknast med `undefined`.
- [Kommandolinjeverktøyet](https://www.npmjs.com/package/@webc.site/cli) er konfigurert med tilbakekall for omsetjing og komponentpublisering.
