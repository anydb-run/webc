# Grænseflade til opbygning af websteder

Byg webstedsindstillinger, Markdown-dokumenter, komponentdemonstrationer og offentlige ressourcer til et udrulningsklart statisk websted, og udgiv samtidig interaktive øer, sprogpakker, webstedskort og ikoner, der indlæses efter behov. Understøtter de tre tilstande `page`, `app` og `s3`.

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
- `setUiDir(dir)` angiver komponentmappen; hvis den udelades, bruges `ui_dir` eller `ui` fra indstillingerne.
- `setFromLang(lang)` angiver kildesproget; hvis det udelades, bruges `from` eller `zh` fra indstillingerne.
- `setMode(mode)` vælger `page`, `app` eller `s3`; standardværdien er `page`.
- `setOut(dir)` angiver outputrodmappen; hvis den udelades, bruges `out` fra indstillingerne. Det faktiske output ligger i `<out>/<mode>`, og i `s3`-tilstanden yderligere i `www` under denne. Bygningen rydder outputmappen for den aktuelle tilstand.
- `setCacheDir(dir)` angiver cachens rodmappe; standardværdien er `.cache/webc-site`.
- `setExt(ext)` angiver filtypenavnet for sideruter; standardværdien er en tom streng. I `app`-tilstanden tilføjes der aldrig et filtypenavn.
- `setImportmap(enable = true)` styrer, om importkortet fra indstillingerne bruges; standardværdien er aktiveret.
- `setExtensionless(enable)` styrer, om filtypenavne for statiske ressourcer udelades; hvis det udelades, bruges værdien fra indstillingerne. I `s3`-tilstanden udelades det som standard.
- `setTran(enable)` styrer, om oversættelses-callbacken kaldes før bygningen; hvis det udelades, bruges `tran` fra indstillingerne.
- `setWriteHistory(enable = true)` styrer, om sidehistorikken skrives; når den er deaktiveret, læses kun eksisterende historik.

### Statiske ressourcer

- `setCdnOut(dir)` angiver outputmappen for ressourcer.
- `setCdnPrefix(prefix)` angiver præfikset for ressourceadresser og tilføjer automatisk en afsluttende skråstreg.
- `setSuffix(suffix)` angiver et fælles suffiks. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriver hver især suffikset for den tilhørende ressource type.
- `setEmit(emit)` tilpasser skrivningen af ressourcer. `emit(buf, kind, ext, hash)` modtager ressourceindhold, typenummer, filtypenavn og indholdshash og returnerer en ressourcenøgle. Hvis den udelades, skrives ressourcen til ressourcemappen, og i `s3`-tilstanden kaldes desuden `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` angiver antallet af samtidige ressourceopslag.

### Forhåndsvisning og callbacks

- `setPreview(enable)` starter en lokal forhåndsvisningstjeneste efter bygningen.
- `setHost(host)` og `setPort(port)` angiver adressen og porten, som forhåndsvisningen lytter på; hvis de udelades, bruges `preview.host` og `preview.port` fra indstillingerne.
- `setTranslate(translate)` registrerer en oversættelsesfunktion. Når oversættelse er aktiveret, kaldes `translate(conf)` før bygningen.
- `setPublish(publish)` registrerer en funktion til publicering af komponenter. I `page`-tilstanden kaldes `publish(conf, cacheDir, version)`.

## Byggeresultat

`await job.build()` returnerer et sammendrag af denne bygning:

- `mode`: den aktuelle byggetilstand.
- `out_dir` og `cdn_out_dir`: de absolutte stier til webstedsroden og mappen med statiske ressourcer.
- `comp_li`: en liste over navnene på de komponenter, der deltager i bygningen.
- `lang_li`: en liste over de sprog, der bygges for.
- `route_li`: en liste over sideoutputstier uden sprogpræfiks.
- `lang_hash_li`: en liste over ressourcehashes for hvert sprog som `[i18n_hash, data_hash]`.
- `pfx_li`: præfikser for de fire ressourcekategorier `[asset, data, i18n, font]`.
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

- `url` er webstedets rodadresse, og `name` og `author` bruges til sidens metadata.
- `from`, `out`, `ui_dir` og `ext` angiver standardværdier for bygningen, som kan overskrives af opgavemetoderne.
- `pug`, `view`, `i18n`, `entry`, `history` og `public` er placeringer relativt til webstedsmappen eller projektets rodmappe.
- `doc_comp` angiver de komponenter, der bruges til Markdown-dokumenter; standardværdierne er `Code`, `H1`, `Md` og `O`.
- `css` er en liste over globale stylesheets, som ignoreres i `app`-tilstanden.
- `math.font` er skrifttypets stylesheet, der indlæses på sider med formler, mens `md` styrer basisadressen for dokumentlinks, indholdsfortegnelsen og billeder samt adfærden for eksterne links i nyt vindue.
- `favicon` styrer kildefilen til sitets ikon, baggrundsfarve, hvide mellemrum, navn og temafarve. I `app`-tilstand genereres der ikke ikon.
- `preview.host` og `preview.port` er previewtjenestens standardværdier.
- `not_found.view` angiver visningen til 404-siden. Hvis den udelades, kontrolleres det, om `pug/404.pug` findes.

### Målkonfiguration og publicering

Afsnittene `page`, `app` og `s3` overskriver henholdsvis konfigurationen for de tilsvarende tilstande. JS-modulet angivet af `publish` eksporterer som standard objektet `{ page, app, s3 }`, som slås sammen med den tilsvarende målkonfiguration.

- `prefix` angiver præfikset for adresser til statiske ressourcer. `page` bruger som standard `/a/`, mens `s3` skal angives som en adresse på en anden oprindelse end sitet.
- `cdn_out` angiver outputkataloget for statiske ressourcer, `suffix` angiver ressourceendelsen, og `ext` angiver udvidelsen for sideruter.
- `extensionless` styrer, om ressourceendelser udelades.
- `importmap` angiver kortlægning af eksterne afhængigheder. Både navne og adresser skal enten slutte med `/` eller slet ikke slutte med `/`. I `app`-tilstand skal alle afhængigheder pakkes på forhånd; importkortlægning kan ikke bevares.
- `s3.upload` modtager ressource-nøgler, indhold og MIME-typer til upload af statiske ressourcer. Hvis den udelades, skrives ressourcerne kun til det lokale katalog.

### Navigation og routing

`nav` definerer navigationspunkter, hvor hvert punkt indeholder `key`, `href` og den valgfrie `match`. `key` svarer til en oversættelsesnøgle, `href` er outputstien til målsiden, og `match` bruges til at afgøre, om det aktuelle punkt skal fremhæves.

`route` definerer siders kilder og output. Hvert punkt indeholder følgende felter:

- `src`: Kildemalen for filen, som understøtter `{lang}`, `{name}` og `{path}`. Hvis den udelades, betragtes det som en side uden kilde.
- `out`: Outputstiens mal, som kan bruge de samme pladsholdere som `src`.
- `view`: Navnet på den visning, der skal renderes. Standardværdien er `doc`.
- `ignore`: En liste over filnavne eller relative stier, der skal ignoreres.
- `rss`: Angiv `true` for at medtage standard-RSS; du kan også angive et kanalnavn.
- `back`: Målet for tilbageknappen, som indeholder `out`, oversættelsesnøglen `label` og `mode` (`all` eller `mob`).
- `href_base`, `dir_base`, `img_base`: Overskriv basisadresserne for dokumentlinks, indholdsfortegnelsen og billeder.
- `ext_blank`: Overskriv, om eksterne links skal åbnes i et nyt vindue.

Markdown-sider med `publish: false` i frontmatteren springes over. Sider sorteres stabilt efter outputsti, og for den samme output gemmes kun den første matchende kilde.

## Offentlige filer

`public/` i projektets rodkatalog svarer til webstedets rod. Under udvikling leveres filerne direkte af Rsbuild, mens de ved bygning af `page` og `s3` kopieres til webstedets rodkatalog. Den offlinekørsel af `app` inkluderer ikke disse filer.

- Sitsikonet læses som standard fra `site/logo.svg`. Du kan angive en relativ sti i forhold til sitets konfigurationsfil ved hjælp af `favicon.src`. Under bygning kopieres kildefilen uændret som `public/favicon.svg`, og der genereres desuden `favicon.ico`, PNG-filer og en applistefil. Browseren læser fanikonet fra `/favicon.ico`.
- Udviklingsserveren overvåger kildefilen til ikonet. Når den gemmes, regenereres ikonet automatisk, og siden meddeles om at genindlæses. Hvis SVG-filen midlertidigt ikke kan fortolkes, bevares den foregående version af ikonet, og opdateringen fortsætter, når fejlen er rettet.
- Applistefilen indeholder gennemsigtige ikoner og beskærbare ikoner på henholdsvis 192 og 512 pixel. Det beskærbare ikon og Apple-touch-ikonet bruger `favicon.bg` som baggrundsfarve. `favicon.pad` angiver det hvide mellemrum på én side af et lærred på 64 enheder; standardværdien er 12. Det beskærbare ikon skal have mindst 14 mellemrum, så alle fire hjørner af det firkantede motiv befinder sig inden for det [cirkulære sikkerhedsområde](https://www.w3.org/TR/appmanifest/#icon-masks).
- Indsend kildefilen til ikonet, sitets konfiguration og de manuelt vedligeholdte offentlige filer. De ikoner og applistefiler, der genereres automatisk under `public/`, skal ikke indsendes. Se filnavnene i `.gitignore` i projektets rodkatalog.
- Ved første start oprettes den manglende `robots.txt`, hvorefter eventuelle manuelle ændringer bevares. Hvis domænet ændres, skal adressen til sitets sitemap opdateres tilsvarende.
- Du kan placere filer til domænebekræftelse i `public/`. Sitemap og RSS genereres ud fra ruterne og behøver ikke vedligeholdes manuelt.

## Hjælpeeksport

Ved import efter sti eksponeres også følgende hjælpegrænseflader til bygning:

- `confLoad(options)` i `@webc.site/site/conf.js`: Parametrene omfatter `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Funktionen returnerer en normaliseret sitkonfiguration.
- Standardudførslen fra `@webc.site/site/dev.js` er en funktion til start af udviklingsserveren. Parametrene omfatter `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: Returnerer `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` i `@webc.site/site/public.js` kopierer offentlige filer og bygger en Service Worker, mens `faviconWatch(conf, cache_dir, reload)` overvåger kildefilen til ikonet.
- `historyRead(csv_path)` i `@webc.site/site/history.js` læser sidens historik, mens `historySync(csv_path, item_li, cwd, now_iso?)` sammenføjer og skriver historikken.
- [Kommandolinjeværktøjet](https://www.npmjs.com/package/@webc.site/cli) er konfigureret med callbacks til oversættelse og komponentpublicering.
