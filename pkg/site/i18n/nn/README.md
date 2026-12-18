# Grensesnitt for å byggje nettstader

Bygg nettstadkonfigurasjonar, Markdown-dokumentasjon, komponentdemonstrasjonar og offentlege ressursar til ein distribuerbar statisk nettstad. Samstundes blir interaktive øyar, språkpakkar, nettstadkart og ikon levert ved behov. Støttar dei tre modusane `page`, `app` og `s3`.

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
- `setUiDir(dir)` angir komponentkatalogen. Dersom du utelèt parametaren, nyttar han `ui_dir` eller `ui` frå konfigurasjonen.
- `setFromLang(lang)` angir kjeldespråket. Dersom du utelèt parametaren, nyttar han `from` eller `zh` frå konfigurasjonen.
- `setMode(mode)` vel `page`, `app` eller `s3`. Standard er `page`.
- `setOut(dir)` angir rotkatalogen for utdata. Dersom du utelèt parametaren, nyttar han `out` frå konfigurasjonen. Dei faktiske utdataa ligg i `<out>/<mode>`, og for `s3` ligg dei dessutan i `www` under denne. Byggjinga ryddar utdatamappa for den gjeldande modusen.
- `setCacheDir(dir)` angir rotkatalogen for hurtigbufring. Standard er `.cache/webc-site`.
- `setExt(ext)` angir utvidinga for sidesøgleier. Standard er ei tom streng. I `app`-modus blir det aldri lagt til noka utviding.
- `setImportmap(enable = true)` styrer om importkartet i konfigurasjonen skal nyttast. Som standard er det aktivert.
- `setExtensionless(enable)` styrer om utvidingane for statiske ressursar skal utelattast. Dersom du utelèt parametaren, nyttar han verdien frå konfigurasjonen. For `s3` er dette aktivert som standard.
- `setTran(enable)` styrer om omsetjingstilbakemeldinga skal kallast før byggjing. Dersom du utelèt parametaren, nyttar han `tran` frå konfigurasjonen.
- `setWriteHistory(enable = true)` styrer om sideshistorikken skal skrivast. Når denne er deaktivert, blir berre den eksisterande historikken lese.

### Statiske ressursar

- `setCdnOut(dir)` angir utdatamappa for ressursar.
- `setCdnPrefix(prefix)` angir prefikset for ressursadressar og legg til eit skråstrek på slutten dersom det manglar.
- `setSuffix(suffix)` angir ein felles suffiks. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` og `setBinSuffix` overskriv dette for kvar sin ressurstype.
- `setEmit(emit)` tilpassar korleis ressursar blir skrivne. `emit(buf, kind, ext, hash)` tek imot ressursinnhald, ressurstype, utviding og innhaldshash og returnerer ressursnøkkelen. Dersom du utelèt denne metoden, blir ressursane skrivne til ressurskatalogen. I `s3`-modus blir dessutan `upload(key, buf, mime)` kalla.
- `setConcurrency(n = 16)` angir kor mange ressursar som kan skrivast samstundes.

### Førehandsvising og tilbakemeldingar

- `setPreview(enable)` startar ein lokal førehandsvisingsteneste etter byggjinga.
- `setHost(host)` og `setPort(port)` angir adressa og porten som førehandsvisinga skal lytte på. Dersom du utelèt parametrane, nyttar han `preview.host` og `preview.port` frå konfigurasjonen.
- `setTranslate(translate)` registrerer ein omsetjingsfunksjon. Når omsetjing er aktivert, blir `translate(conf)` kalla før byggjinga.
- `setPublish(publish)` registrerer ein publiseringsfunksjon for komponentar. I `page`-modus blir `publish(conf, cacheDir, version)` kalla.

## Byggjeresultat

`await job.build()` returnerer ei oversikt over byggjinga:

- `mode`: den gjeldande byggjemodusen.
- `out_dir` og `cdn_out_dir`: dei absolutte stigane til nettstadrotkatalogen og katalogen for statiske ressursar.
- `comp_li`: ei liste over namna på komponentane som inngår i byggjinga.
- `lang_li`: ei liste over språka som blir bygd for.
- `route_li`: ei liste over utdatastienar for sidene, utan språkprefiks.
- `lang_hash_li`: ei liste over ressurs-hashar for kvart språk, i forma `[i18n_hash, data_hash]`.
- `pfx_li`: prefikser for dei fire ressurstypene `[asset, data, i18n, font]`.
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

- `url` er rotadressa til nettstaden, medan `name` og `author` blir brukte i metadataa for sidene.
- `from`, `out`, `ui_dir` og `ext` oppgjev standardverdiar for byggjinga, men kan overskrivast av oppgavemetodane.
- `pug`, `view`, `i18n`, `entry`, `history` og `public` er plasseringar relative til nettstadkatalogen eller rotkatalogen til prosjektet.
- `doc_comp` angir komponentane som skal brukast for Markdown-dokumentasjon. Standard er `Code`, `H1`, `Md` og `O`.
- `css` er ei liste over globale stilark og blir ignorert i `app`-modus.
- `math.font` er skriftbladet som blir lasta inn på sider med formlar, medan `md` styrer grunnadressa for lenkjer i dokumentet, innhaldsforteljing og bilete, samt om eksterne lenkjer skal opnast i nytt vindauge.
- `favicon` styrer kjeldefila, bakgrunnsfargen, marginane, namnet og temafargen til nettstedsikonet. I `app`-modus blir det ikkje generert noko ikon.
- `preview.host` og `preview.port` er standardverdane for førehandsvisingstenesta.
- `not_found.view` spesifiserer visninga for 404-sida. Dersom denne utelatast, blir det sjekka om `pug/404.pug` finst.

### Målkonfigurasjon og publisering

Delane `page`, `app` og `s3` overskriv konfigurasjonen for kvar sin modus. JS-modulen som `publish` peikar på, har standardeksport av objektet `{ page, app, s3 }`, som blir slått saman med målkonfigurasjonen for den aktuelle modusen.

- `prefix` set prefikset for adressene til statiske ressursar. Standardverdien for `page` er `/a/`, medan `s3` må setjast til ein adresse på ein annan opphavsdomeine enn nettstaden.
- `cdn_out` set utdatamappa for statiske ressursar, `suffix` set ressursuffiksen, og `ext` set utvidinga for sidesøkjevegane.
- `extensionless` styrer om ressursuffiksen skal utelatast.
- `importmap` set kartlegginga av eksterne avhengnader. Både namn og adressar må anten ende med `/` eller alle ikkje ende med `/`. I `app`-modus må alle avhengnader pakkerast på førehand, og importkartlegging kan ikkje haldast att.
- `s3.upload` tek imot ressursnøkkel, innhald og MIME-type, og blir brukt til å laste opp statiske ressursar. Dersom dette utelatast, blir ressursane berre skrivne til den lokale mappaa.

### Navigasjon og ruting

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

Markdown-sider med `publish: false` i frontmatter blir hoppa over. Sidene blir sorterte stabilt etter utdatapaden, og for same utdata blir berre den fyrste treffande kjelda halden att.

## Opne filer

`public/` i rotmappa til prosjektet svarar til rotstien på nettstaden. Under utvikling blir filene leverte direkte av Rsbuild, medan dei ved bygging av `page` og `s3` blir kopierte til rotmappa på nettstaden. I frakopla `app`-modus er desse filene ikkje med.

- Nettstedsikonet blir som standard lese frå `site/logo.svg`. Ein kan bruke `favicon.src` til å angi ein relativ sti frå konfigurasjonsfila for nettstaden. Ved bygging blir kjeldefila kopiert ordrett til `public/favicon.svg`, og det blir generert `favicon.ico`, PNG og ein applikasjonsliste. Nettlesaren hentar ikonet for fana frå `/favicon.ico`.
- Utviklingstenesten overvakar kjeldefila til ikonet. Når ho blir lagra, blir ikonet automatisk generert på nytt, og sida får beskjed om å oppdaterast. Dersom SVG-en midlertidig ikkje kan tolkast, blir den førre versjonen av ikonet halden att, og oppdateringa blir fortsett når feilen er retta.
- Applikasjonslista tilbyr gjennomsiktige ikon og ikon som kan beskjærast, på høvesvis 192 og 512 pikslar. Ikon som kan beskjærast og Apple-ikon for peikefingerar brukar `favicon.bg` som bakgrunnsfarge. `favicon.pad` angir marginen på éi side i eit 64-einingars lerret, standardverdi 12. Ikon som kan beskjærast, må ha minst 14 i margin slik at alle fire hjørna av det firkanta motivet ligg innanfor det [runde tryggleiksområdet](https://www.w3.org/TR/appmanifest/#icon-masks).
- Send inn kjeldefila til ikonet, nettstedskonfigurasjonen og dei opne filene som blir vedlikehaldne manuelt. Ikon og applikasjonsliste som blir genererte automatisk under `public/`, treng ikkje sendast inn. Filnamna står i `.gitignore` i rotmappa til prosjektet.
- Ved fyrste oppstart blir ei manglande `robots.txt` oppretta, men seinare blir manuelle endringar haldne att. Dersom domeinet blir endra, må sidesitemap-adressa i fila oppdaterast til same tid.
- Domeineverifiseringsfilen kan leggjast i `public/`. Sidesitemap og RSS blir genererte ut frå rutinga og treng ikkje vedlikehaldast manuelt.

## Hjelpande eksportar

Ved import etter sti blir òg desse hjelpande byggjeinterfata tilgjengelege:

- `confLoad(options)` i `@webc.site/site/conf.js`: Parameterne omfattar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` og `importmap`. Funksjonen returnerer ein normalisert nettstedskonfigurasjon.
- Standardeksporten frå `@webc.site/site/dev.js` er ein funksjon for å starte utviklingstenesten. Parameterne omfattar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` og `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: Returnerer `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` i `@webc.site/site/public.js` kopierer opne filer og byggjer ein Service Worker. `faviconWatch(conf, cache_dir, reload)` overvakar kjeldefila til ikonet.
- `historyRead(csv_path)` i `@webc.site/site/history.js` les sidehistorikken. `historySync(csv_path, item_li, cwd, now_iso?)` slår saman og skriv historikken.
- [Kommandolinjeverktøyet](https://www.npmjs.com/package/@webc.site/cli) er konfigurert med tilbakekall for omsetjing og komponentpublisering.
