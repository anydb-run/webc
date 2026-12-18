# Vietnes uzbūves saskarne

Uzbūvē vietnes konfigurāciju, Markdown dokumentus, komponentu demonstrācijas un publiskos resursus par ievietojamu statisko vietni, vienlaikus izveidojot pēc pieprasījuma ielādējamus interaktīvos salus, valodu pakotnes, vietnes kartes un ikonas. Atbalstīti trīs režīmi: `page`, `app` un `s3`.

Importējiet `init` no `@webc.site/site` un nodojiet tam projekta saknes direktoriju. Katra `init(cwd)` izsaukšana izveido neatkarīgu uzdevumu. Pēc nepieciešamības izsauciet `setXxx` un pēc tam izpildiet `await job.build()`. Noklusējuma kārtā tiek lasīts `site/site.nt`, un uzbūves režīms ir `page`. Visas iestatīšanas metodes atgriež pašreizējo uzdevumu, tāpēc tās var izsaukt ķēdē.

## Lietošana

Demonstrācija ir pieejama failā [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Uzbūvē statisko lapu izvadi, neveicot tulkošanu un vēstures ierakstīšanu
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Uzdevuma metodes

### Ievade un uzbūves režīmi

- `init(cwd = process.cwd())` izveido neatkarīgu uzbūves uzdevumu.
- `setConf(path)` norāda vietnes konfigurācijas failu; ja tas netiek norādīts, tiek lasīts `site/site.nt`.
- `setSiteDir(dir)` norāda vietnes direktoriju; noklusējuma vērtība ir `site`.
- `setUiDir(dir)` norāda komponentu direktoriju; ja tas netiek norādīts, tiek izmantota konfigurācijā norādītā `ui_dir` vai `ui`.
- `setFromLang(lang)` norāda avota valodu; ja tā netiek norādīta, tiek izmantota konfigurācijā norādītā `from` vai `zh`.
- `setMode(mode)` izvēlas `page`, `app` vai `s3`; noklusējuma vērtība ir `page`.
- `setOut(dir)` norāda izvades saknes direktoriju; ja tas netiek norādīts, tiek izmantota konfigurācijā norādītā `out`. Faktiskā izvade atrodas `<out>/<mode>`, bet `s3` režīmā — arī zem tā esošajā `www` direktorijā. Uzbūvējot pašreizējā režīmā esošais izvades direktorijs tiek iztīrīts.
- `setCacheDir(dir)` norāda kešatmiņas saknes direktoriju; noklusējuma vērtība ir `.cache/webc-site`.
- `setExt(ext)` iestata lapu maršrutu paplašinājumu; noklusējuma vērtība ir tukša virkne, bet `app` režīmā paplašinājums nekad netiek pievienots.
- `setImportmap(enable = true)` nosaka, vai izmantot konfigurācijā norādīto importēšanas kartējumu; noklusējuma vērtība ir `true`.
- `setExtensionless(enable)` nosaka, vai izlaist statisko resursu paplašinājumus; ja tas netiek norādīts, tiek izmantota konfigurācijā norādītā vērtība, bet `s3` režīmā paplašinājumi noklusējuma kārtā tiek izlaisti.
- `setTran(enable)` nosaka, vai pirms uzbūves izsaukt tulkošanas atgriezenisko saiti; ja tas netiek norādīts, tiek izmantota konfigurācijā norādītā `tran`.
- `setWriteHistory(enable = true)` nosaka, vai ierakstīt lapu vēsturi; izslēdzot šo funkciju, tiek lasīta tikai jau esošā vēsture.

### Statiskie resursi

- `setCdnOut(dir)` iestata resursu izvades direktoriju.
- `setCdnPrefix(prefix)` iestata resursu adreses prefiksu un automātiski pievieno slīpsvītru beigās.
- `setSuffix(suffix)` norāda vienotu paplašinājumu; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` un `setBinSuffix` atsevišķi pārraksta attiecīgo resursu veidu paplašinājumus.
- `setEmit(emit)` ļauj pielāgot resursu ierakstīšanu. `emit(buf, kind, ext, hash)` saņem resursa saturu, veida numuru, paplašinājumu un satura hašu un atgriež resursa atslēgu. Ja šī metode netiek norādīta, resursi tiek ierakstīti resursu direktorijā; `s3` režīmā tiek izsaukts arī `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` iestata resursu paralēlās ierakstīšanas skaitu.

### Priekšskatījums un atgriezeniskās saites

- `setPreview(enable)` pēc uzbūves sāk lokālu priekšskatījuma serveri.
- `setHost(host)` un `setPort(port)` norāda priekšskatījuma servera klausīšanās adresi un ostu; ja tie netiek norādīti, tiek izmantotas konfigurācijā norādītās `preview.host` un `preview.port` vērtības.
- `setTranslate(translate)` reģistrē tulkošanas funkciju. Kad tulkošana ir ieslēgta, pirms uzbūves tiek izsaukta `translate(conf)`.
- `setPublish(publish)` reģistrē komponentu publicēšanas funkciju. `page` režīmā tiek izsaukta `publish(conf, cacheDir, version)`.

## Uzbūves rezultāti

`await job.build()` atgriež šīs uzbūves kopsavilkumu:

- `mode`: pašreizējais uzbūves režīms.
- `out_dir` un `cdn_out_dir`: vietnes saknes direktorija un statisko resursu direktorija absolūtās ceļas.
- `comp_li`: uzbūvē iesaistīto komponentu nosaukumu saraksts.
- `lang_li`: uzbūvē izmantoto valodu saraksts.
- `route_li`: lapu izvades ceļu saraksts bez valodu prefiksiem.
- `lang_hash_li`: katras valodas resursu hašu saraksts formātā `[i18n_hash, data_hash]`.
- `pfx_li`: četru resursu veidu — `asset`, `data`, `i18n` un `font` — prefiksi.
- `font_math_key`: matemātisko fontu adrese, kas nepieciešama lapām ar formulām; ja tādu nav, tiek atgriezta tukša virkne.
- `emit_cnt` un `dedup_cnt`: ierakstīto un pēc deduplikācijas atstāto resursu skaits.
- `page_count`: standartizēto lapu skaits, neiekļaujot valodu kopijas un pāradresācijas lapas.
- `any_math`: norāda, vai pastāv lapas, kurām nepieciešams ielādēt matemātiskos fontus.
- `favicon_generated`: norāda, vai šīs uzbūves laikā tika no jauna izveidota vietnes ikona.
- Ieslēdzot priekšskatīšanu, tiek papildus atgriezti `url` un `server`; serveri var apturēt, izmantojot `server.stop()`.

## Vietnes konfigurācija

Noklusējuma konfigurācija ir pieejama failā `site/site.nt`. Pamatlauki:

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

- `url` ir vietnes saknes adrese, bet `name` un `author` tiek izmantoti lapu metainformācijai.
- `from`, `out`, `ui_dir` un `ext` nodrošina uzbūves noklusējuma vērtības, kuras var pārrakstīt ar uzdevuma metodēm.
- `pug`, `view`, `i18n`, `entry`, `history` un `public` norāda vietas attiecībā pret vietnes direktoriju vai projekta sakni.
- `doc_comp` norāda Markdown dokumentiem izmantojamos komponentus; noklusējuma vērtības ir `Code`, `H1`, `Md` un `O`.
- `css` ir globālo stilu saraksts; `app` režīmā tas tiek ignorēts.
- `math.font` ir fontu stila lapa, kas tiek ielādēta lapās ar formulām, savukārt `md` nosaka dokumentu saites, satura rādījuma un attēlu bāzes adresi, kā arī ārējo saišu atvēršanu jaunā logā.
- `favicon` nosaka vietnes ikonas avotfailu, fona krāsu, atstarpi, nosaukumu un tēmas krāsu; režīmā `app` ikona netiek ģenerēta.
- `preview.host` un `preview.port` ir priekšskatījuma pakalpojuma noklusējuma vērtības.
- `not_found.view` norāda 404 lapas skatu; ja tas nav norādīts, tiek pārbaudīts, vai pastāv `pug/404.pug`.

### Mērķa konfigurācija un publicēšana

`page`, `app` un `s3` bloki attiecīgi pārraksta atbilstošā režīma konfigurāciju; JS modulis, uz kuru norāda `publish`, pēc noklusējuma eksportē objektu `{ page, app, s3 }`, kas tiek apvienots ar attiecīgā mērķa konfigurāciju.

- `prefix` nosaka statisko resursu adreses prefiksu; `page` noklusējuma vērtība ir `/a/`, savukārt `s3` tas obligāti jāiestata uz adresi, kuras izcelsme atšķiras no vietnes izcelsmes.
- `cdn_out` nosaka statisko resursu izvades direktoriju, `suffix` — resursu paplašinājumu, bet `ext` — lapu maršrutu paplašinājumu.
- `extensionless` nosaka, vai resursu paplašinājums tiek izlaists.
- `importmap` nosaka ārējo atkarību kartējumu. Gan nosaukumam, gan adresei jābeidzas ar `/`, vai arī nevienam no tiem tas nav jādara. Režīmā `app` visas atkarības iepriekš jāiepako; importēšanas kartējums nav pieļaujams.
- `s3.upload` pieņem resursa atslēgu, saturu un MIME tipu, lai augšupielādētu statiskos resursus; ja tas nav norādīts, resursi tiek tikai ierakstīti lokālajā direktorijā.

### Navigācija un maršruti

`nav` definē navigācijas vienumus; katram vienumam ir `key`, `href` un opcionāls `match`. `key` atbilst tulkojuma atslēgai, `href` ir mērķa lapas izvades ceļš, bet `match` nosaka, vai pašreizējais vienums ir izcelts.

`route` definē lapu avotus un izvadi; katra vienuma lauki ir šādi:

- `src`: avota faila veidne, kurā atbalstīti `{lang}`, `{name}` un `{path}`. Ja tas nav norādīts, tiek pieņemts, ka ir tikai izveduma lapa.
- `out`: izvades ceļa veidne, kurā var izmantot tādus pašus vietrāžus kā `src`.
- `view`: renderējamā skata nosaukums; noklusējuma vērtība ir `doc`.
- `ignore`: ignorēto failu nosaukumu vai relatīvo ceļu saraksts.
- `rss`: ja iestatīts uz `true`, tiek pievienots noklusējuma RSS; var norādīt arī kanāla nosaukumu.
- `back`: atgriešanās mērķis, kas ietver `out`, tulkojuma atslēgu `label` un `mode` (`all` vai `mob`).
- `href_base`, `dir_base`, `img_base`: pārraksta dokumentu saišu, satura rādījuma un attēlu bāzes adreses.
- `ext_blank`: pārraksta, vai ārējās saites tiek atvērtas jaunā logā.

Frontmatter ar `publish: false` norādītas Markdown lapas tiek izlaistas. Lapas tiek stabilā secībā sakārtotas pēc izvades ceļa, un vienam izvades ceļam tiek saglabāts tikai pirmais atbilstošais avots.

## Publiskie faili

Projekta saknes direktorijā `public/` atbilst vietnes saknes ceļam. Izstrādes laikā failus tieši nodrošina Rsbuild, bet, veidojot `page` un `s3`, tie tiek kopēti uz vietnes saknes direktoriju. Bezsaistes režīma `app` versija šos failus neietver.

- Vietnes ikona pēc noklusējuma tiek lasīta no `site/logo.svg`; ar `favicon.src` var norādīt relatīvu ceļu attiecībā pret vietnes konfigurācijas failu. Veidošanas laikā avotfails tiek kopēts nemainīts uz `public/favicon.svg`, un tiek ģenerēti arī `favicon.ico`, PNG un lietotņu manifests. Pārlūkprogramma cilnes ikonu lasa no `/favicon.ico`.
- Izstrādes serveris seko ikonas avotfailam. Pēc saglabāšanas ikona tiek automātiski pārģenerēta un lapa tiek atjaunināta. Ja SVG pagaidām nevar tikt parskatīts, tiek saglabāta iepriekšējā ikonas versija, un pēc kļūdas novēršanas atjaunināšana tiek turpināta.
- Lietotņu manifests nodrošina caurspīdīgas un apgriežamas ikonas 192 un 512 pikseļu izmērā. Apgriežamai ikonai un Apple skārienekrāna ikonai par fona krāsu tiek izmantots `favicon.bg`. `favicon.pad` norāda vienas puses atstarpi 64 vienību platā platībā; noklusējuma vērtība ir 12. Apgriežamai ikonai jāatstāj vismaz 14 vienību atstarpe, lai kvadrātveida attēla visi četri stūri paliktu [apaļajā drošības zonā](https://www.w3.org/TR/appmanifest/#icon-masks).
- Iesniedziet ikonas avotfailus, vietnes konfigurāciju un manuāli uzturētos publiskos failus. `public/` direktorijā automātiski ģenerētās ikonas un lietotņu manifests nav jāiesniedz; to failu nosaukumi ir norādīti projekta saknes failā `.gitignore`.
- Pirmajā palaišanā tiks izveidots trūkstošais `robots.txt`, bet pēc tam saglabātas manuālās izmaiņas. Mainot domēnu, tajā vienlaikus jāatjaunina vietnes kartes adrese.
- Domēna pārbaudes failu var ievietot `public/`. Vietnes karte un RSS tiek ģenerēti, pamatojoties uz maršrutiem, tāpēc tie nav jāuztur manuāli.

## Palīgfunkciju eksportēšana

Ievedot failus pēc ceļa, tiek pieejami arī šādi veidošanas palīgrādījumi:

- `@webc.site/site/conf.js` funkcija `confLoad(options)`: parametri ietver `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` un `importmap`; tā atgriež normalizētu vietnes konfigurāciju.
- `@webc.site/site/dev.js` pēc noklusējuma eksportē izstrādes servera palaišanas funkciju; parametri ietver `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` un `host`.
- `@webc.site/site/route.js` funkcija `routeScan(conf)` atgriež `{ comp_li, lang_li, page_li }`.
- `@webc.site/site/public.js` funkcija `publicCopy({ public_dir, out_dir, worker_file })` kopē publiskos failus un izveido Service Worker, bet `faviconWatch(conf, cache_dir, reload)` seko ikonas avotfailam.
- `@webc.site/site/history.js` funkcija `historyRead(csv_path)` lasa lapu vēsturi, bet `historySync(csv_path, item_li, cwd, now_iso?)` apvieno un ieraksta vēsturi.
- [Komandrindas rīks](https://www.npmjs.com/package/@webc.site/cli) jau ir konfigurēts tulkojumu un komponentu publicēšanas atgriezeniskajiem izsaukumiem.
