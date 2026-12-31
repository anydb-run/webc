# Grænseflade til opbygning af websteder

Byg Markdown-dokumenter og komponentdemonstrationer til et flersproget statisk websted eller en offline-app. Det online websted tilbyder forudrenderede sider, interaktive komponenter, der indlæses efter behov, et dokumentationsindeks, som modeller kan læse, samt et komprimeret sitemap.

Importer `init` fra `@webc.site/site`, og overfør projektets rodmappe. Hvert kald af `init(cwd)` opretter en uafhængig opgave. Kald `setXxx` efter behov, og udfør derefter `await job.build()`. Som standard læses `site/site.nt`, og byggetilstanden er `page`. Alle indstillingsmetoder returnerer den aktuelle opgave, så de kan kædes sammen.

## Brug

Demonstrationen stammer fra [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Byg statisk sideoutput uden at udføre oversættelse eller historikskrivning
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Opgavemetoder

### Input og byggetilstand

- `init(cwd = process.cwd())` opretter en uafhængig byggeopgave.
- `setConf(path)` angiver webstedsindstillingsfilen; hvis den udelades, læses `site/site.nt`.
- `setSiteDir(dir)` angiver webstedsmappen; standardværdien er `site`.
- `setUiDir(dir)` angiver komponentkataloget. Standardværdien er `ui`.
- `setFromLang(lang)` angiver kildesproget; hvis det udelades, bruges `from` eller `zh` fra indstillingerne.
- `setMode(mode)` vælger `page`, `app` eller `s3`; standardværdien er `page`.
- `setOut(dir)` angiver outputroddirektorerne for `page` og `app`. Ved bygning skrives der til et midlertidigt katalog på samme niveau; erstætning af `<out>/<mode>` sker først, når sider, ressourcer og komponentpakker alle er færdige. Uafhængige ressourcekataloger skiftes samlet, og ved fejl i skiftet foretages en tilbagerulning. S3-tilstand opretter eller rydder ikke outputkataloget.
- `setCacheDir(dir)` angiver cachens rodmappe; standardværdien er `.cache/webc-site`.
- `setImportmap(enable = true)` styrer, om importkortet fra indstillingerne bruges; standardværdien er aktiveret.
- `setExtensionless(enable)` styrer, om filtypenavne for statiske ressourcer udelades; hvis det udelades, bruges værdien fra indstillingerne. I `s3`-tilstanden udelades det som standard.
- `setTran(enable)` kontrollerer, om oversættelsescallback kaldes før byg. I S3-tilstand overskues oversættelse som standard; andre tilstande læser `tran` fra konfigurationen.
- `setWriteHistory(enable = true)` kontrollerer, om sidehistorik skrives. I S3-tilstand er historik kun read-only.

### Statiske ressourcer

- `setCdnOut(dir)` angiver outputmappen for ressourcer ved lokal byg.
- `setCdnPrefix(prefix)` angiver præfikset for ressourceadresser og tilføjer automatisk en afsluttende skråstreg.
- `setSuffix(suffix)` angiver et fælles suffiks. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriver hver især suffikset for den tilhørende ressource type.
- `setEmit(emit)` tilpasser skrivning af statiske ressourcer. Callback'en modtager `(buf, kind, ext, hash)` og returnerer ressource-nøglen. Markdown-nøgler skal beholde `.md`-suffiks.
- `setS3Hooks(false)` lader den eksterne udgiver overtage to grupper af objekter og springer udgivelsescallbackene i konfigurationen over.
- `setConcurrency(n = 16)` begrænser concurrency for tilpassede ressource-skrivecallbacks. Indbyggede hukommelses- og disk-skrivninger udføres direkte.

### Forhåndsvisning og callbacks

- `setPreview(enable)` starter en lokal forhåndsvisningstjeneste efter bygningen.
- `setHost(host)` og `setPort(port)` angiver adressen og porten, som forhåndsvisningen lytter på; hvis de udelades, bruges `preview.host` og `preview.port` fra indstillingerne.
- `setTranslate(translate)` registrerer en oversættelsesfunktion. Når oversættelse er aktiveret, kaldes `translate(conf)` før bygningen.
- `setPublish(publish)` registrerer en komponentpubliceringsfunktion. `publish(conf, comp_li, version, dict_map)` kaldes kun, når `page` har komponentvisning aktiveret og der findes formelle komponenter. Skriv til denne opgaves `conf.out_dir`. `dict_map` leverer udlæste ordbøger pr. komponentkatalog.

## Ekstern publikation

Importér `release` fra `@webc.site/site`. Brug `const [url, compile] = release(cwd)` til at læse webstedets adresse, og kald `await compile(cdn_prefix, progress)`, når ressource-domænet er matchet. Den valgfrie `progress` modtager et fasanavn og et antal.

Begge trin deler den samme læsning af `site.nt`. Byggeren returnerer `[assets, pages, lang_li]`; kaldende kode har ansvaret for upload, og webstedets publicerings-callback springes over.

## Byggeresultat

Routing, demoer og ordbøger deler samme publiceringsområde. Visningswebsteder scanner fra officielle komponenter og webstedets indgangspunkt, mens forretningswebsteder kun indsamler komponenter via webstedets henvisninger. Direkte eller indirekte henvisninger til udkast medfører rapportering af afhængighedskæden. Server-side rendering og komponentdistribution genbruger samme ordbogspulje. Produktionsbygninger overfører indgangskilden direkte til pakkeren og læser scripts og styles fra indgangens afhængighedsdiagram. Kun udviklingstjenesten og `webc gen` skriver til `site/.gen`.

`page` og `s3` deler samme proces til generering af ikoner, statiske filer og servicethread-scripts. Statiske filer kontrolleres sammen med styles fra konfigurationen, og symboliske links til udkastsressourcer afbryder bygningen. Diskbygninger kopierer almindelige statiske filer direkte, og genererede ikoner skrives kun til outputkataloget. Komponentpakken for `page` bruger downloadlisten og filerne direkte fra hukommelsen. Almindelige forretningswebsteder genererer hverken komponentkatalog eller demoindgang. `app` serialiserer sidesdata sprog for sprog og skriver dataene som parametre til offline-scriptet først efter pakningens afslutning, så pakkeren undgår at analysere hele webstedets sidesdata.

`await job.build()` returnerer et sammendrag af denne bygning:

- `mode`: den aktuelle byggetilstand.
- `page` og `app` returnerer `out_dir` og `cdn_out_dir`.
- S3-tilstanden returnerer `s3: [assets, pages]`. De to svarer henholdsvis til et separat ressource-domæne og hovedwebstedet og gemmes som objektnøgler i formatet `[Buffer, MIME-type, komplet hash?]`. Den indbyggede ressource-skriver leverer en komplet hash til publicereren, mens publicereren beregner hash for sider og brugerdefinerede skriveresultater. Forsidens nøgle er `index.html`, og sprogforsider og dokumenters nøgler har formen `zh`, `zh/doc/dev` med typen `text/html; charset=utf-8`.
- `comp_li`: en liste over navnene på de komponenter, der deltager i bygningen.
- `lang_li`: En liste over webstedets sprog i sprogmenuens rækkefølge.
- `route_li`: en liste over sideoutputstier uden sprogpræfiks.
- `lang_hash_li`: en liste over ressourcehashes for hvert sprog som `[i18n_hash, data_hash]`.
- `cdn_prefix` er det fælles ressourceadressepræfix for skripter, data, ordbøger og skrifttyper.
- `font_math_key`: adressen til den matematikskrifttype, der bruges på sider med formler; hvis der ikke er formler, er den en tom streng.
- `emit_cnt` og `dedup_cnt`: antallet af ressourcer, der er skrevet, henholdsvis efter deduplicering.
- `page_count`: antallet af standardiserede sider uden sprogkopier og omdirigeringssider.
- `any_math`: angiver, om der findes sider, som kræver indlæsning af en matematikskrifttype.
- `favicon_generated`: angiver, om webstedsikonen blev genereret på ny i denne kørsel.
- Når forhåndsvisning er aktiveret, returneres desuden `url` og `server`; brug `server.stop()` til at lukke tjenesten.

## Webstedsindstillinger

Standardindstillingerne kommer fra `site/site.nt`. Grundfelter:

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

- `url` er webstedets rodadresse, og `name` og `author` bruges til sidens metadata.
- `from` angiver kildesproget. Byggeren finder sider i kataloget for dette sprog, læser publiceringsstatussen og registrerer ændringstidspunktet for originalteksten.
- `lang.default` angiver det sprog, der bruges, når en besøgende ikke har et matchende sprog. Standardværdien er `en`, og den skal være med i listen over sitets sprog. Når en side uden sprogpræfix besøges, matcher systemet først den gemte brugervalg, derefter browsersproget, og som sidste udvej bruges `lang.default`.
- `lang.order` angiver de topnæste sprog i listens rækkefølge. Eksemplet ovenfor placerer engelsk og forenklet kinesisk som topnæste. Det samme sprog kan kun angives én gang, og deaktiverede sprog udelades.
- De øvrige sprog arrangeres i den indbyggede rækkefølge, mens brugerdefinerede sprog placeres sidst efter sprogkode. Hvis `lang.order` udelades, følger alle sprog den indbyggede rækkefølge. Byggeren genererer direkte den sorterede `LANG_LI`. Sorteringen påvirker ikke `lang.default`.
- `out` angiver udgangskatalogets rod.
- `li` konfigurerer eksterne links i topbaren i den rækkefølge, de er anført. Nøglenavne skal starte med et lille bogstav og må indeholde små bogstaver, tal, bindestreger og understreger, hvilket svarer til ikonklassenavne i [LinkMenu](https://webc.site/zh/ui/LinkMenu). Værdien skal være en komplet HTTP- eller HTTPS-adresse. Hvis værdien er tomlig, skjues indgangen. Hvis der kun er én post, åbnes linket direkte.
- Skabeloner, ordbøger, indgangspunkter og historik findes henholdsvis i `pug/`, `i18n/`, `entry/` og `history.csv` i webstedets katalog.
- `doc_comp` angiver de komponenter, der bruges til Markdown-dokumenter; standardværdierne er `Code`, `H1`, `Md` og `O`.
- `css` er en liste over globale stylesheets, som ignoreres i `app`-tilstanden.
- `math.font` er skrifttypets stylesheet, der indlæses på sider med formler, mens `md` styrer basisadressen for dokumentlinks, indholdsfortegnelsen og billeder samt adfærden for eksterne links i nyt vindue.
- `favicon` styrer kildefilen til sitets ikon, baggrundsfarve, hvide mellemrum, navn og temafarve. I `app`-tilstand genereres der ikke ikon.
- `preview.host` og `preview.port` er previewtjenestens standardværdier.
- Som standard bruges den indbyggede `pug/404.pug` og `view/http404.js` til at rendere 404-siden. Disse kan overskrives lokalt via `site/pug/404.pug` eller `site/view/http404.js`, eller deaktiveres ved at sætte `not_found: false` i `site.nt`.

### Målkonfiguration og publicering

Sektionerne `page`, `app` og `s3` overskriver konfigurationen for den tilsvarende tilstand hver for sig. `publish.js` i site-kataloget eksporterer standardmæssigt et `{ page, app, s3 }`-objekt, som slås sammen med den tilsvarende målkonfiguration.

- `prefix` angiver præfikset for adresser til statiske ressourcer. `page` bruger som standard `/a/`, mens `s3` skal angives som en adresse på en anden oprindelse end sitet.
- `cdn_out` angiver den lokale ressourcemappe, som kun bruges ved lokal output. `suffix` angiver ressource-suffiks. Markdown beholder altid `.md`.
- `extensionless` styrer, om ressourceendelser udelades.
- `importmap` angiver kortlægning af eksterne afhængigheder. Både navne og adresser skal enten slutte med `/` eller slet ikke slutte med `/`. I `app`-tilstand skal alle afhængigheder pakkes på forhånd; importkortlægning kan ikke bevares.
- Konfigurér `s3.publish(assets, pages)` i `publish.js`. Builderen samler den komplette manifest i hukommelsen og venter på, at udgivelsescallbacken er fuldført. Begge grupper af objekter bruger stier som nøgler og `[Buffer, MIME-type]` som værdier. Er der ikke konfigureret en callback, udføres der kun build.
- S3 genererer og komprimerer HTML pr. sprog. Multisprogs-links skrives til sitetovet.
- Den indledende skærms grafikelement vedligeholdes i [wait.svg](../../src/svg/wait.svg). Ved bygning inlinés der kun én SVG, og `.W:before` og `.W:after` deler samme `data:`-adresse, så der ikke stilles ekstra anmodninger om billeder. De to koncentriske ringe roterer med forskellige hastigheder, hvilket skaber en flydende effekt langs den indre kant. Ændringer af grafikken påvirker al HTML, der bruger den.
- Det faste indgangspunkt `/B.js` registrerer først import-mappinger og loader herefter parallelt stilark og skriptmoduler. Når alle anmodninger er afsluttet, fjernes `W`-klassen fra `body`. Hvis systemet er indstillet til reducerede bevægelseseffekter, forbliver grafikken stille, og hvis skripter er deaktiveret, vises den statiske brødtekst direkte.
- Ved publicering indstilles `Content-Type` efter objekttype. Upload først hashressourcen. Ved første tilslutning skrives `B.js` først, derefter den almindelige side og forsiden. Ved efterfølgende publicering skiftes `B.js` ud efter forsiden. Indstil `Cache-Control: no-store` for `/B.js`, og få CDN'et og servicearbejdstråden til at springe cachen over.
- `webc site s3 --preview` serverer sider og statiske ressource direkte fra hukommelsen og springer udgivelsescallbacken over. Med undtagelse af rod-passen omdirigeres adresser med en sluttende skråstreg 301 til adressen uden skråstreg, og query-parametre bevares.

### Navigation og routing

Intern navigation bestemmer den nødvendige sidebjælke ud fra routing, og hovedindholdet samt sidebjælken læses parallelt. Sidebjælken og søgefunktionen for samme adresse deler en kørende anmodning, som først afbrydes, når den sidste læser har forladt. Offlineapplikationer læser direkte de indlejrede data.

Både `nav` og `route` bruger outputstien `out` som nøgle; posterne i `nav` vises i den øverste bjælke i den rækkefølge, de er skrevet i, og markeringsmatchning sker på `out`s statiske prefix (f.eks. `doc/{path}` matcher både `doc` og `doc/*`). `nav`-poster med pladsholdere skal eksplicit angive `href` (f.eks. `href: doc`).

De understøttede felter for hver post er som følger:

- `i18n`: Bruges kun i `nav` og svarer til oversættelsesnøglen; standardværdien er `out`.
- `href`: Bruges kun i `nav` og angiver den outputsti, som navigeringslinket skal pege på; standardværdien er `out`.
- `src`: Skabelon for kildefilen, som understøtter `{lang}`, `{name}` og `{path}`. Hvis feltet udelades, betragtes det som en virtuel side med kun output.
- `view`: Navnet på den visning, der skal renderes. Standardværdien er `doc`.
- `ignore`: En liste over filnavne eller relative stier, der skal ignoreres.
- `rss`: Angiv `true` for at medtage standard-RSS; du kan også angive et kanalnavn.
- `back`: Angiver målet for tilbage-linket, herunder `out`, oversættelsesnøglen `i18n` og `mode` (`all` eller `mob`).
- `href_base`, `dir_base`, `img_base`: Overskriv basisadresserne for dokumentlinks, indholdsfortegnelsen og billeder.
- `ext_blank`: Overskriv, om eksterne links skal åbnes i et nyt vindue.

Dokumentruter bruger konsekvent `doc/{path}` og `href: doc`:

- `README.md` føjes til katalogruten (en `README.md` i rodkataloget outputtes som `doc`, mens `<dir>/README.md` outputtes som `doc/<dir>`).
- Så snart sitet definerer en `doc/*`-rute med `{lang}`, skal der i `<doc_root>/index.nt` angives en ikke-tom rækkefølge for sidebjælken (både flade lister og indlejrede mapper understøttes, og posterne kan udelade `.md`-endelsen). Hvis den mangler eller er tom, afbrydes bygningen straks.
- Når `README` udelades i `index.nt`, placeres dokumentets startside `doc` stadig fast øverst; sider, der ikke er medtaget, føjes til sidst i alfabetisk rækkefølge efter sti.
- Hvis en `name.md`-fil i et underkatalog efter fjernelse af frontmatter kun indeholder én niveau-1-overskrift (`# Titel`), bruges den som gruppemærke for kataloget, og der genereres ikke en separat side; hvis oversættelsen mangler, falder systemet tilbage på overskriften i kildesproget. `name.md`-filer med indhold behandles fortsat som almindelige sider.

Sider sorteres stabilt efter outputsti; for samme output beholdes kun den første matchende kilde.

- Ved publikation udelukker `publish: false` i kildetekstens header den tilhørende rute, komponent, ordbog og flersprogsindex. Hvis en offentlig komponent eller dens demo direkte eller indirekte refererer et udkast, opremses afhængighedskæden og bygningen stoppes.
- Hvis oversættelsen af en publiceret side mangler, er tom eller er markeret som udkast alene, samler bygningen fejlmeddelelser og bevarer det oprindelige publiceringskatalog. Manglende ordbogsord forhindrer også publikation.
- Udviklingsmode (`webc dev`): Sider og komponenter markeret som `publish: false` viser stadig resumé, brødtekst og demonstrationer, og får et "Ikke udgivet"-mærke på kort og titler, men optages ikke i `llms.txt`, `sitemap.xml` eller RSS. Manglende oversættelser påvirker ikke browsning af eksisterende sprog; adgangen til uoversatte dokument- eller blog-sprogstier returnerer 404.

## Flersproget indeks

I `site.nt` skal `url` indstilles til det officielle websteds fulde adresse, f.eks. `https://webc.site`. Både `page` og `s3` publicerer sprogindeks og sitelinks på hovedwebstedet. Udviklingsserveren bruger stierne fra `page`. Offlineapplikationer udskriver kun `index.html` og `app.js`.

- `/llms.txt` lister indeksindgangene efter sprog, og sproget, der som standard besøges, står øverst.
- `/zh/llms.txt` grupperer efter dokumentation, blog og komponenter og lister titel, introduktion og Markdown-adresse. For andre sprog erstattes `zh` med den tilsvarende sprogkode.
- `/sitemap.xml` er det samlede indeks, der indsendes til søgemaskiner. For hvert sprog begynder man med en fil som `/zh/sitemap.xml.gz`. Når antallet af URL'er overstiger 50.000, eller filen efter udpakning overstiger 50 MiB, fortsættes med opdelte filer som `sitemap-2.xml.gz`. Ved implementering leveres gzip-filerne som de er for at undgå yderligere komprimering.
- Hver sitemap-optegning indeholder kun den kanoniske webadresse, de tilgængelige oversættelser og `x-default`, der peger på `lang.default`. Hvis kilden har en ændringshistorik, angives `lastmod`. Oversættelser uden egen ændringshistorik udelader feltet.

### Markdown-hovedindhold

Kun sider med kildefiler eksporteres som hovedindhold. Under bygningen fjernes metadataen i toppen, og lagerfiler samt billeder genbruger `md`-ressourcens basisadresse.

- `page` leverer direkte filer som `/zh/index.md` og `/zh/doc/dev.md`. Hovedindholdene kan linkes indbyrdes via disse stier.
- I S3-tilstanden placeres indholdet i ressourcesamlingen med nøglen `<hash>.md` og typen `text/markdown; charset=utf-8`. Builderen fastslår først indholdets adresse og genererer derefter sider og indeks, der refererer til denne adresse.
- I `s3`-tilstand henviser indbyrdes dokumentlinks i hovedindholdet til websiderne for det pågældende sprog, så filnavnene på de to dokumenter ikke bliver afhængige af hinanden. Websiden angiver Markdown-adressen for den aktuelle version.

Den indledende visning og efterfølgende navigation deler modulindlæsningstrasker baseret på visningsnummer. Ved skift mellem artikler genbruges den allerede indlæste visningskode, mens sidens indhold og mountingstilstand stadig administreres af den aktuelle side. Fejler indlæsningen, anmodes om modulet på ny ved næste navigation.

Websider henviser til sprogindekset via `rel="describedby"` og til hovedteksten via `rel="alternate" type="text/markdown"`. Når side eller sprog skiftes, opdateres den kanoniske adresse, de indbyrdes sproglinks, delingssammenfatningen og de strukturerede data synkront. 404-siden markeres som `noindex`.

Se [llms.txt-forslaget](https://llmstxt.org/), [sitemap-protokollen](https://www.sitemaps.org/protocol.html) og [Googles vejledning om flersprogede websider](https://developers.google.com/search/docs/specialty/international/localized-versions) som reference for formatet.

## Offentlige filer

`public/` i projektets rodmappe svarer til websitets stibane. I udvikling leverer Rsbuild filerne, `page` kopierer dem til outputmappen, og S3-tilstand læser dem ind i hovedsites objekt-samling. Offline-appen indeholder ikke disse filer.

- Stedsikonet læser `logo.svg` fra site-mappen. Ved lokal byg kopieres kildefilen som `public/favicon.svg`. I S3-tilstand oprettes et objekt med samme navn i hukommelsen. Begge tilstande genererer `favicon.ico`, PNG og app-manifest. Browseren læser faneikonet fra `/favicon.ico`.
- Når udviklingsserveren scanner routing, læses kun kildeteksten. Oversættelsen for det relevante sprog læses først, når en side, et katalog eller et indeks besøges. Både oversættelser og resultater af manglende oversættelser cachelagres til næste scanning. Inden publicering kontrolleres oversættelserne på alle sider stadig.
- Udviklingsserveren samler gemninger foretaget inden for et kort tidsrum i site-, komponent- og udvidelsesmapperne til én fælles scan. Scans udføres sekventielt, og ruten skiftes ved succes. Hvis konfigurationen er forkert, beholdes den eksisterende side – ret fejlen og gem igen for at prøve igen.
- Udviklingsserveren overvåger kildefilen til ikonet. Når den gemmes, regenereres ikonet automatisk, og siden meddeles om at genindlæses. Hvis SVG-filen midlertidigt ikke kan fortolkes, bevares den foregående version af ikonet, og opdateringen fortsætter, når fejlen er rettet.
- Applistefilen indeholder gennemsigtige ikoner og beskærbare ikoner på henholdsvis 192 og 512 pixel. Det beskærbare ikon og Apple-touch-ikonet bruger `favicon.bg` som baggrundsfarve. `favicon.pad` angiver det hvide mellemrum på én side af et lærred på 64 enheder; standardværdien er 12. Det beskærbare ikon skal have mindst 14 mellemrum, så alle fire hjørner af det firkantede motiv befinder sig inden for det [cirkulære sikkerhedsområde](https://www.w3.org/TR/appmanifest/#icon-masks).
- Indsend kildefilen til ikonet, sitets konfiguration og de manuelt vedligeholdte offentlige filer. De ikoner og applistefiler, der genereres automatisk under `public/`, skal ikke indsendes. Se filnavnene i `.gitignore` i projektets rodkatalog.
- Ved første start oprettes den manglende `robots.txt`, hvorefter eventuelle manuelle ændringer bevares. Hvis domænet ændres, skal adressen til sitets sitemap opdateres tilsvarende.
- Du kan placere filer til domænebekræftelse i `public/`. Sitemap og RSS genereres ud fra ruterne og behøver ikke vedligeholdes manuelt.

## Hjælpeeksport

Ved import efter sti eksponeres også følgende hjælpegrænseflader til bygning:

- `@webc.site/site/conf.js`'s `confLoad(options)`: Parametrene omfatter `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Funktionen returnerer en normaliseret webstedskonfiguration.
- `@webc.site/site/dev.js` eksporterer som standard en funktion til at starte udviklingsserveren. Parametrene omfatter `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: returnerer `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Sider med kildefiler læser hovedindholdet via `page.source.text(lang)`. De steder, der tidligere kaldte `text.get(lang)`, ændres til at kalde denne funktion, og ved afgørelse af, om en oversættelse forefindes, sammenlignes med `undefined`.
- [Kommandolinjeværktøjet](https://www.npmjs.com/package/@webc.site/cli) er konfigureret med callbacks til oversættelse og komponentpublicering.
