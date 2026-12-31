# Vietnes uzbūves saskarne

Markdown dokumentus un komponentu demonstrācijas tiek pārveidoti par daudzvalodu statisku vietni vai bezsaistes lietojumu. Tiešsaistes vietne nodrošina iepriekš renderētas lapas, pēc pieprasījuma ielādējamus interaktīvus komponentus, modeļiem lasāmu dokumentācijas indeksu un sažņautu vietnes karti.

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
- `setUiDir(dir)` norāda komponentu direktoriju; noklusējuma vērtība ir `ui`.
- `setFromLang(lang)` norāda avota valodu; ja tā netiek norādīta, tiek izmantota konfigurācijā norādītā `from` vai `zh`.
- `setMode(mode)` izvēlas `page`, `app` vai `s3`; noklusējuma vērtība ir `page`.
- `setOut(dir)` iestata `page` un `app` izvades pamatkatalogu. Kompilēšanas laikā dati tiek ierakstīti tajā pašā līmenī esošajā pagaidu katalogā, un tikai pēc tam, kad ir pabeigta lapu, resursu un komponentu pakotņu izveide, tiek aizstāts `<out>/<mode>`. Neatkarīgie resursu katalogi tiek pārslēgti vienlaikus; pārslēgšanas neveiksmes gadījumā tiek veikta atgriešana iepriekšējā stāvoklī. S3 režīmā izvades katalogs netiek izveidots vai notīrīts.
- `setCacheDir(dir)` norāda kešatmiņas saknes direktoriju; noklusējuma vērtība ir `.cache/webc-site`.
- `setImportmap(enable = true)` nosaka, vai izmantot konfigurācijā norādīto importēšanas kartējumu; noklusējuma vērtība ir `true`.
- `setExtensionless(enable)` nosaka, vai izlaist statisko resursu paplašinājumus; ja tas netiek norādīts, tiek izmantota konfigurācijā norādītā vērtība, bet `s3` režīmā paplašinājumi noklusējuma kārtā tiek izlaisti.
- `setTran(enable)` nosaka, vai pirms veidošanas izsaukt tulkošanas atgriezenisko saiti. S3 režīmā tulkošana pēc noklusējuma tiek izlaista; pārējos režīmos tiek lasīta konfigurācijas vērtība `tran`.
- `setWriteHistory(enable = true)` nosaka, vai rakstīt lapu vēsturi. S3 režīmā vēsture vienmēr ir tikai lasāma.

### Statiskie resursi

- `setCdnOut(dir)` nosaka lokālās veidošanas resursu izvades katalogu.
- `setCdnPrefix(prefix)` iestata resursu adreses prefiksu un automātiski pievieno slīpsvītru beigās.
- `setSuffix(suffix)` norāda vienotu paplašinājumu; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` un `setBinSuffix` atsevišķi pārraksta attiecīgo resursu veidu paplašinājumus.
- `setEmit(emit)` pielāgo statisko resursu rakstīšanu. Atgriezeniskā saite saņem `(buf, kind, ext, hash)` un atgriež resursa atslēgu. Markdown atslēgai jāpatur paplašinājums `.md`.
- `setS3Hooks(false)` ļauj ārējam publicētājam pārņemt abu objektu grupu un izlaist konfigurācijā norādītos publicēšanas atgriezeniskās saites izsaukumus.
- `setConcurrency(n = 16)` ierobežo pielāgoto resursu ierakstīšanas atgriezeniskās saites izsaukumu paralēlismu. Iebūvētā ierakstīšana atmiņā un diskā tiek izpildīta tieši.

### Priekšskatījums un atgriezeniskās saites

- `setPreview(enable)` pēc uzbūves sāk lokālu priekšskatījuma serveri.
- `setHost(host)` un `setPort(port)` norāda priekšskatījuma servera klausīšanās adresi un ostu; ja tie netiek norādīti, tiek izmantotas konfigurācijā norādītās `preview.host` un `preview.port` vērtības.
- `setTranslate(translate)` reģistrē tulkošanas funkciju. Kad tulkošana ir ieslēgta, pirms uzbūves tiek izsaukta `translate(conf)`.
- `setPublish(publish)` reģistrē komponentu publicēšanas funkciju. Funkcija `publish(conf, comp_li, version, dict_map)` tiek izsaukta tikai tad, ja `page` ir iespējots komponentu skats un ir pieejami oficiāli komponenti. Norādiet šīs uzdevuma `conf.out_dir`. `dict_map` nodrošina izšķirtos vārdnīcu ierakstus atbilstoši komponentu katalogiem.

## Ārējā publicēšana

No `@webc.site/site` importējiet `release`. Izmantojiet `const [url, compile] = release(cwd)`, lai nolasītu vietnes adresi; pēc resursu domēna saskaņošanas izsauciet `await compile(cdn_prefix, progress)`. Opcionālais `progress` pieņem posma nosaukumu un skaitu.

Abos soļos tiek izmantots tas pats `site.nt` nolasījums. Konstruktors atgriež `[assets, pages, lang_li]`; izsaukējs ir atbildīgs par augšupielādi, izlaižot vietnes publicēšanas atgriezenisko saiti.

## Uzbūves rezultāti

Maršrutēšana, demonstrācija un vārdnīca izmanto vienu un to pašu publicēšanas diapazonu. Demonstrācijas vietne skenē gan oficiālos komponentus, gan vietnes ieejas punktus; biznesa vietne komponentus apkopo tikai pa vietnes norādēm. Tieša vai netieša melnraksta norāde izraisīs atkarību ķēdes paziņojumu. Servera puses renderēšana un komponentu sadale izmanto vienu un to pašu vārdnīcu kopu. Ražošanas būvēšana ieejas punkta izkodi piegādā tieši pakotnes veidotājam, bet skriptus un stilus nolasa no ieejas punkta atkarību diagrammas. Tikai izstrādes pakalpojums un `webc gen` raksta uz `site/.gen`.

`page` un `s3` izmanto vienu un to pašu ikonu, statisko failu un servera pavediena skriptu ģenerēšanas plūsmu. Statiskos failus pārbauda kopā ar konfigurācijā norādītajiem stiliem; mīklāta saite uz melnraksta resursu pārtrauks būvēšanu. Būvēšana no diska vienkārši kopē parastos statiskos failus, bet ģenerētās ikonas raksta tikai izvades direktorijā. `page` komponentu pakotne tieši izmanto atmiņā esošo lejupielāžu sarakstu un failus. Parastā biznesa vietnē netiek ģenerēta ne komponentu direktorija, ne demonstrācijas ieejas punkts. `app` secīgi serializē lapas datus katrai valodai un pēc pakotnes izveides pabeigšanas ieraksta datus kā parametrus bezsaistes skriptā, lai pakotnes veidotājs neanalizētu visas vietnes lapas datus.

`await job.build()` atgriež šīs uzbūves kopsavilkumu:

- `mode`: pašreizējais uzbūves režīms.
- `page` un `app` atgriež `out_dir` un `cdn_out_dir`.
- S3 režīms atgriež `s3: [assets, pages]`. Tie attiecīgi atbilst neatkarīgam resursu domēnam un galvenajai vietnei un tiek saglabāti pēc objekta atslēgas kā `[Buffer, MIME veids, pilns kopsavilkums?]`. Iebūvētais resursu rakstītājs nodrošina pilnu kopsavilkumu, ko publicētājs izmanto atkārtoti; lapu un pielāgotu rakstīšanas rezultātu kopsavilkumu aprēķina publicētājs. Sākumlapas atslēga ir `index.html`; valodas sākumlapu un dokumentu atslēgas ir formā `zh`, `zh/doc/dev`, tipa `text/html; charset=utf-8`.
- `comp_li`: uzbūvē iesaistīto komponentu nosaukumu saraksts.
- `lang_li`: Šīs vietnes valodu saraksts, kas izvietots valodu izvēlnes kārtā.
- `route_li`: lapu izvades ceļu saraksts bez valodu prefiksiem.
- `lang_hash_li`: katras valodas resursu hašu saraksts formātā `[i18n_hash, data_hash]`.
- `cdn_prefix` ir kopīgs resursu adreses prefikss skriptiem, datiem, vārdnīcām un fontiem.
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

- `url` ir vietnes saknes adrese, bet `name` un `author` tiek izmantoti lapu metainformācijai.
- `from` norāda avota valodu. Būvētājs attiecīgās valodas direktorijā atrod lapas, nolasī publicēšanas statusu un reģistrē oriģinālteksta modificēšanas laiku.
- `lang.default` norāda valodu, kas tiek izmantota, ja apmeklētājam nav atbilstošas valodas; noklusējuma vērtība ir `en`; tai ir jābūt tīmekļa vietnes valodu sarakstā. Piekļūdot lapai bez valodas prefiksa, vispirms tiek meklēta sakritība ar saglabāto izvēli, pēc tam ar pārlūkprogrammas valodu, un beigās tiek izmantots `lang.default`.
- `lang.order` pēc saraksta secības nosaka valodas, kas tiek norādītas saraksta sākumā. Minētajā piemērā angļu un vienkāršā Ķīniešu valoda ir norādītas saraksta sākumā; viena un tā paša valoda var tikt norādīta tikai vienu reizi, neaktivizētās valodas tiek izlaistas.
- Pārējās valodas tiek uzrādītas iekšējās secībā, pielāgotās valodas pēc koda atrodas saraksta beigās. Ja `lang.order` ir izlaists, visas valodas saglabā iekšējo secību. Būvētājs tieši ģenerē sakārtoto `LANG_LI`; kārtēšana nemaina `lang.default`.
- `out` norāda izvades pamatdirektoriju.
- `li` Konfigurē augšējās joslas ārējās saites rakstības secībā. Atslēgas vārdi sākas ar mazo burtu un var saturēt mazos burtus, ciparus, domuzīmes un apakšsvītras; tie atbilst [LinkMenu](https://webc.site/zh/ui/LinkMenu) ikonu klases nosaukumiem. Vērtība ir pilnīga HTTP vai HTTPS adrese. Ja vērtība ir tukša, ieeja tiek paslēpta; ja ir tikai viena vienuma, saite tiek atvērta tieši.
- Veidnes, vārdnīcas, ieejas faili un vēsture atrodas vietnes direktorijā attiecīgi mapēs `pug/`, `i18n/`, `entry/` un failā `history.csv`.
- `doc_comp` norāda Markdown dokumentiem izmantojamos komponentus; noklusējuma vērtības ir `Code`, `H1`, `Md` un `O`.
- `css` ir globālo stilu saraksts; `app` režīmā tas tiek ignorēts.
- `math.font` ir fontu stila lapa, kas tiek ielādēta lapās ar formulām, savukārt `md` nosaka dokumentu saites, satura rādījuma un attēlu bāzes adresi, kā arī ārējo saišu atvēršanu jaunā logā.
- `favicon` nosaka vietnes ikonas avotfailu, fona krāsu, atstarpi, nosaukumu un tēmas krāsu; režīmā `app` ikona netiek ģenerēta.
- `preview.host` un `preview.port` ir priekšskatījuma pakalpojuma noklusējuma vērtības.
- Noklusējuma veidā 404 lapa tiek renderota ar iekšējo `pug/404.pug` un `view/http404.js`. To var pārrakstīt ar lokālo `site/pug/404.pug` vai `site/view/http404.js`. Tāpat `site.nt` var norādīt `not_found: false`, lai to izslēgtu.

### Mērķa konfigurācija un publicēšana

`page`, `app` un `s3` segmenti nodrošina atbilstošo konfigurāciju sava režīma vajadzībām; tīmekļa vietnes kataloga `publish.js` noklusējuma veidā eksportē `{ page, app, s3 }` objektu, kas tiek apvienots ar atbilstošo mērķkonfigurāciju.

- `prefix` nosaka statisko resursu adreses prefiksu; `page` noklusējuma vērtība ir `/a/`, savukārt `s3` tas obligāti jāiestata uz adresi, kuras izcelsme atšķiras no vietnes izcelsmes.
- `cdn_out` nosaka lokālo resursu katalogu, ko izmanto tikai lokālā izvadē. `suffix` nosaka resursu paplašinājumu. Markdown vienmēr saglabā paplašinājumu `.md`.
- `extensionless` nosaka, vai resursu paplašinājums tiek izlaists.
- `importmap` nosaka ārējo atkarību kartējumu. Gan nosaukumam, gan adresei jābeidzas ar `/`, vai arī nevienam no tiem tas nav jādara. Režīmā `app` visas atkarības iepriekš jāiepako; importēšanas kartējums nav pieļaujams.
- `publish.js` failā konfigurējiet `s3.publish(assets, pages)`. Būvētājs atmiņā apkopo pilnu sarakstu un gaida publicēšanas atgriezeniskās saites pabeigšanu. Abās objektu grupās atslēgas ir ceļi, bet vērtības — `[Buffer, MIME veids]`. Ja atgriezeniskās saites izsaukumi nav konfigurēti, tiek tikai veikta būvēšana.
- S3 ģenerē un saspiež HTML atbilstoši valodai. Saites uz lapām vairākās valodās tiek ierakstītas vietnes kartē.
- Sākuma ekrāna grafika tiek uzturēta [wait.svg](../../src/svg/wait.svg) sadaļā. Kompilācijas laikā iekļauj tikai vienu SVG kopiju; `.W:before` un `.W:after` izmanto vienu un to pašu `data:` adresi, tāpēc nav nepieciešami papildu attēlu pieprasījumi. Divi gredzeni griežas ar atšķirīgu ātrumu, radot plūstošu efektu pie iekšējām malām. Grafikas maiena ietekmē visu HTML, kurā tā tiek izmantota.
- Fiksētais ieejas punkts `/B.js` vispirms reģistrē importa kartes, pēc tam paralēli ielādē stilus un moduļu skriptus. Pēc visu pieprasījumu pabeigšanas no `body` tiek noņemta `W` klase. Ja sistēmā iestatīta samazināta kustība, grafika paliek nekustīga; ja skripti ir atspējoti, tiek rādīts statisks teksts.
- Publicēšanas laikā iestatiet `Content-Type` atbilstoši objekta tipam. Vispirms augšupielādējiet resursu ar hešu. Pirmajā pieslēgumā vispirms pierakstiet `B.js`, pēc tam parasto lapu un sākumlapu. Nākamajās publicēšanas reizēs pēc sākumlapas pārslēdziet `B.js`. Iestatiet `/B.js` parametru `Cache-Control: no-store` un nodrošiniet, lai CDN un servera darba pavedieni izlaistu kešatmiņu.
- `webc site s3 --preview` nodrošina lapas un statiskos resursus tieši no atmiņas, izlaižot publicēšanas atgriezeniskās saites izsaukumus. Izņemot saknes ceļu, adreses, kas beidzas ar slīpsvītru, ar 301 pārorientē uz adresēm bez pēdējās slīpsvītras, saglabājot vaicājuma parametrus.

### Navigācija un maršruti

Iekšējās pārejas gadījumā pēc maršruta tiek noteikts nepieciešamais sānu panelis, un galveno saturu un sānu paneli lasa paralēli. Vienā un tajā pašā adresē sānu paneļa un meklēšanas pieprasījumi tiek kopīgi izmantoti, un pieprasījums tiek pārtraukts tikai tad, kad pēdējais lasītājs ir pabeidzis darbību. Bezsaistes lietotne datus lasa tieši no iestrādātās informācijas.

`nav` un `route` abi izmanto izvades ceļu `out` kā atslēgu; `nav` ieraksti parādās augšējā joslā tāpārt, kā tie ir uzrakstīti, bet izcelšanas atbilstībā tiek ņemts vērā `out` statiskais prefikss (piem., `doc/{path}` atbilst `doc` un `doc/*`). `nav` ierakstiem ar aizstājvietām ir jānorāda eksplīts `href` (piem., `href: doc`).

Katram ierakstam ir pieejami šādi lauki:

- `i18n`: izmanto tikai `nav`, atbilstošā tulkuma atslēga, noklusējumā ir `out`.
- `href`: izmanto tikai `nav`, navigācijas saites mērķa izvades ceļš, noklusējumā ir `out`.
- `src`: avota faila šablons, atbalsta `{lang}`, `{name}` un `{path}`. Ja nav norādīts, tiek uzskatīts par virtuālo lapu ar tikai izvadi.
- `view`: renderējamā skata nosaukums; noklusējuma vērtība ir `doc`.
- `ignore`: ignorēto failu nosaukumu vai relatīvo ceļu saraksts.
- `rss`: ja iestatīts uz `true`, tiek pievienots noklusējuma RSS; var norādīt arī kanāla nosaukumu.
- `back`: atpakaļgrieziena mērķis, satur `out`, tulkuma atslēgu `i18n` un `mode` (`all` vai `mob`).
- `href_base`, `dir_base`, `img_base`: pārraksta dokumentu saišu, satura rādījuma un attēlu bāzes adreses.
- `ext_blank`: pārraksta, vai ārējās saites tiek atvērtas jaunā logā.

Dokumentu maršrutēšana vienoti izmanto `doc/{path}` un `href: doc`:

- `README.md` tiek apvienots ar kataloga maršrutu (saknes kataloga `README.md` izvade ir `doc`, apakškataloga `<dir>/README.md` izvade ir `doc/<dir>`).
- Ja vietnē ir definēts `doc/*` maršruts, kurā iekļauts `{lang}`, failā `<doc_root>/index.nt` ir jānorāda nevienāda sānjoslas secība (atbalstīts izklāts saraksts vai iestāīts kartojums, ierakstos var izlaist `.md` gala daļu). Ja tā nav norādīta vai ir tukša, uzbūvēšana tiek uzreiz pārtraukta.
- Ja `index.nt` izlaiž `README`, dokumentācijas sākumlapa `doc` joprojām fiksēti atrodas sākumā; neiekļautās lapas tiek pievienotas beigās alfabētiskā secībā pēc ceļa.
- Ja apakškataloga `name.md`, noņemot frontmatter, satur tikai vienu pirmā līmeņa virsrakstu (`# Virsraksts`), tas tiek izmantots kā šī kataloga grupēšanas etiķete, un atsevišķa lapa netiek ģenerēta; ja tulkojums nav pieejams, tiek izmantots avotvalodas virsraksts. `name.md` ar tekstu joprojām tiek apstrādāts kā parasta lapa.

Lapas tiek stabili kārtotas pēc izvades ceļa; vienam izvades rezultātam tiek saglabāts tikai pirmais atbilstošais avots.

- Publicēšanas laikā avota teksta galvenē norādītais `publish: false` izslēdz attiecīgo maršrutu, komponentu, vārdnīcu un daudzvalodu indeksu. Ja publiskots komponents vai tā demonstrācija tieši vai netieši atsaucas uz melnrakstu, kompilēšana uzskaitīs atkarību ķēdi un pārtrauks darbību.
- Ja publicētas lapas tulkojums trūkst, ir tukšs vai atsevišķi atzīmēts kā melnraksts, kompilēšana apkopo kļūdas un saglabā iepriekš publicēto katalogu. Arī vārdnīcas trūkstoši vārdi neļauj pabeigt publicēšanu.
- Attīstības režīms (`webc dev`): lapas un komponenti ar `publish: false` atzīmi joprojām rāda aprakstu, saturu un demonstrācijas, kartītēs un virsrakstos pievienojot «Nepublicēts» etiķeti, bet netiek iekļautas `llms.txt`, `sitemap.xml` un RSS. Trūkstošie tulkojumi neietekmē esošo valodu pārlūkošanu; piekļūstot netulkotam dokumenta vai bloga valodas ceļam, tiek atgriezta 404 kļūda.

## Daudzvalodu indekss

Failā `site.nt` mainīgajam `url` norādiet pilnu oficiālās vietnes adresi, piemēram, `https://webc.site`. Gan `page`, gan `s3` režīmos galvenajā vietnē tiek publicēts valodas indekss un vietnes karte. Izstrādes serveris izmanto `page` ceļus. Bezsaistes lietotne izvada tikai `index.html` un `app.js`.

- `/llms.txt` valodu secībā uzskaita indeksa ieejas; noklusējuma apmeklēšanas valoda ir saraksta sākumā.
- `/zh/llms.txt` dokumentos, emuāru ierakstos un komponentos uzskaita virsrakstus, īsos aprakstus un Markdown adreses, grupējot pēc dokumentācijas, emuāra un komponentiem. Cita valoda — `zh` jāaizvieto ar atbilstošo valodas kodu.
- `/sitemap.xml` ir kopējais indekss, kas tiek iesniegts meklētājprogrammām. Katra valoda sākas ar failu, piemēram, `/zh/sitemap.xml.gz`; ja vietņu skaits pārsniedz 50 000 vai izvilktais fails pārsniedz 50 MiB, tiek ģenerēti tādi fragmenti kā `sitemap-2.xml.gz`. Izvietojot, gzip faili tiek nodrošināti nemainītā veidā, lai izvairītos no atkārtotas sažņaušanas.
- Katrs tīmekļa vietnes kartes ieraksts ietver tikai kanonisko tīmekļa lapas URL, uzskaita pieejamos tulkojumus un norāda `x-default` uz `lang.default`. Ja sākotnējam tekstam ir atjauninājumu vēsture, tiek ierakstīts `lastmod`. Tulkojumam nav atsevišķas atjauninājumu vēstures, tāpēc šis lauks tiek izlaists.

### Markdown pamatteksts

Pamatteksts tiek eksportēts tikai lapām, kurām ir atbilstošs avota fails. Kompilēšanas laikā tiek noņemta virsraksta metadatu daļa, bet repozitorija faili un attēli izmanto `md` bāzes adresi.

- `page` režīmā tieši pieejami tādi faili kā `/zh/index.md` un `/zh/doc/dev.md`. Pamatteksta lapas var izveidot savstarpējas saites, izmantojot šos ceļus.
- S3 režīmā saturs tiek ievietots resursu kolekcijā ar atslēgu `<hash>.md` un veidu `text/markdown; charset=utf-8`. Būvētājs vispirms nosaka satura adresi un pēc tam ģenerē lapas un indeksu, kas atsaucas uz šo adresi.
- `s3` režīmā pamatteksta dokumentu savstarpējās saites norāda uz attiecīgās valodas tīmekļa lapām, tādējādi izvairoties no situācijas, kad divu dokumentu failu nosaukumi ir atkarīgi viens no otra. Tīmekļa lapā tiek norādīta Markdown faila adrese pašreizējai versijai.

Pirmajā ekrānā un turpmākajā navigācijā moduļu ielādes uzdevumi tiek kopīgi izmantoti atbilstoši skata numuram. Pārslēdzoties starp rakstiem, tiek atkārtoti izmantots jau ielādētais skata kods, bet lapas saturu un pieslēguma stāvokli joprojām pārvalda pašreizējā lapa. Ja ielāde neizdodas, nākamās navigācijas laikā modulis tiek pieprasīts no jauna.

Tīmekļa lapa ar `rel="describedby"` norāda uz valodas indeksu, ar `rel="alternate" type="text/markdown"` — uz pamattekstu. Mainot lapu vai valodu, standarta adrese, valodu savstarpējās saites, kopīgošanas apraksts un strukturētie dati tiek sinhronizēti. 404. lapa tiek atzīmēta ar `noindex`.

Formāta atsauces: [llms.txt priekšlikums](https://llmstxt.org/), [vietņu karšu protokols](https://www.sitemaps.org/protocol.html) un [Google daudzvalodu tīmekļa lapu vadlīnijas](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Publiskie faili

Projekta pamatkataloga `public/` atbilst vietnes saknes ceļam. Izstrādes laikā failus nodrošina Rsbuild, `page` tos kopē uz izvades katalogu, bet S3 režīmā tie tiek nolasīti galvenās vietnes objektu kopā. Bezsaistes lietotnēs šo failu nav.

- Vietnes ikonu nolasī no faila `logo.svg` vietnes katalogā. Lokālā veidošana avota failu kopē kā `public/favicon.svg`. S3 režīmā atmiņā tiek izveidots objekts ar tādu pašu nosaukumu. Abos režīmos tiek izveidoti arī `favicon.ico`, PNG un lietotnes saraksts. Pārlūkprogramma cilts ikonu nolasī no `/favicon.ico`.
- Izstrādes serveris, skenējot maršrutus, lasa tikai oriģinālo tekstu; atbilstošās valodas tulkojumu tas lasa tikai tad, kad tiek atvērta lapa, katalogs vai indekss. Gan tulkojumi, gan trūkstošo tulkojumu rezultāti tiek iekāšoti līdz nākamajai skenēšanai. Pirms publicēšanas joprojām tiek pārbaudīti visu lapu tulkojumi.
- Izstrādes serveris apvieno vietnes, komponentu un paplašinājumu direktoriju saglabājumus, kas veikti īsā laika posmā, vienā skenēšanā. Skenēšana tiek izpildīta secīgi, un pēc tās veiksmīgas pabeigšanas tiek pārslēgta maršruta navigācija. Ja konfigurācija ir kļūdaina, esošā lapa tiek saglabāta; pēc kļūdu labošanas un atkārtotas saglabāšanas varat mēģināt vēlreiz.
- Izstrādes serveris seko ikonas avotfailam. Pēc saglabāšanas ikona tiek automātiski pārģenerēta un lapa tiek atjaunināta. Ja SVG pagaidām nevar tikt parskatīts, tiek saglabāta iepriekšējā ikonas versija, un pēc kļūdas novēršanas atjaunināšana tiek turpināta.
- Lietotņu manifests nodrošina caurspīdīgas un apgriežamas ikonas 192 un 512 pikseļu izmērā. Apgriežamai ikonai un Apple skārienekrāna ikonai par fona krāsu tiek izmantots `favicon.bg`. `favicon.pad` norāda vienas puses atstarpi 64 vienību platā platībā; noklusējuma vērtība ir 12. Apgriežamai ikonai jāatstāj vismaz 14 vienību atstarpe, lai kvadrātveida attēla visi četri stūri paliktu [apaļajā drošības zonā](https://www.w3.org/TR/appmanifest/#icon-masks).
- Iesniedziet ikonas avotfailus, vietnes konfigurāciju un manuāli uzturētos publiskos failus. `public/` direktorijā automātiski ģenerētās ikonas un lietotņu manifests nav jāiesniedz; to failu nosaukumi ir norādīti projekta saknes failā `.gitignore`.
- Pirmajā palaišanā tiks izveidots trūkstošais `robots.txt`, bet pēc tam saglabātas manuālās izmaiņas. Mainot domēnu, tajā vienlaikus jāatjaunina vietnes kartes adrese.
- Domēna pārbaudes failu var ievietot `public/`. Vietnes karte un RSS tiek ģenerēti, pamatojoties uz maršrutiem, tāpēc tie nav jāuztur manuāli.

## Palīgfunkciju eksportēšana

Ievedot failus pēc ceļa, tiek pieejami arī šādi veidošanas palīgrādījumi:

- Moduļa `@webc.site/site/conf.js` funkcija `confLoad(options)`: parametri ietver `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` un `importmap`; atgriež normalizētu vietnes konfigurāciju.
- Modulis `@webc.site/site/dev.js` noklusējuma gadījumā eksportē izstrādes servera palaišanas funkciju, kuras parametri ietver `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` un `host`.
- `@webc.site/site/route.js` faila funkcija `routeScan(conf)` atgriež `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Lapas, kurām ir avota fails, galveno saturu lasa, izmantojot `page.source.text(lang)`. Vietās, kur iepriekš tika izsaukta `text.get(lang)`, tagad tiek izsaukta šī funkcija; pārbaudot, vai tulkojums ir pieejams, tas tiek salīdzināts ar `undefined`.
- [Komandrindas rīks](https://www.npmjs.com/package/@webc.site/cli) jau ir konfigurēts tulkojumu un komponentu publicēšanas atgriezeniskajiem izsaukumiem.
