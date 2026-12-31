# Ndërfaqja e ndërtimit të faqes

Ndërtim dokumentesh Markdown dhe demonstrimesh komponentesh si faqe statike shumëgjuhëshe ose aplikacione jashtë lidhjes. Faqja online ofron faqe të parapërgatitura, komponentë ndërveprues të ngarkuar sipas kërkesës, indeks dokumentacioni të lexueshëm nga modelet dhe hartë faqeje të kompresuar.

Importoni `init` nga `@webc.site/site` dhe kaloni rrënjën e projektit. Çdo thirrje e `init(cwd)` krijon një detyrë të pavarur. Thirrni `setXxx` sipas nevojës dhe më pas ekzekutoni `await job.build()`. Si parazgjedhje lexohet `site/site.nt` dhe modaliteti i ndërtimit është `page`. Të gjitha metodat e konfigurimit kthejnë detyrën aktuale, kështu që mund të thirren në zinxhir.

## Përdorimi

Demonstrimi vjen nga [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Ndërton daljen e faqes statike, pa kryer përkthim dhe pa shkruar historik
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Metodat e detyrës

### Hyrja dhe modaliteti i ndërtimit

- `init(cwd = process.cwd())` krijon një detyrë të pavarur ndërtimi.
- `setConf(path)` cakton skedarin e konfigurimit të faqes; kur hiqet, lexohet `site/site.nt`.
- `setSiteDir(dir)` cakton direktorinë e faqes; parazgjedhja është `site`.
- `setUiDir(dir)` cakton direktorinë e komponentëve; vlera parazgjedhëse është `ui`.
- `setFromLang(lang)` cakton gjuhën burimore; kur hiqet, përdoret `from` ose `zh` nga konfigurimi.
- `setMode(mode)` zgjedh `page`, `app` ose `s3`; parazgjedhja është `page`.
- `setOut(dir)` cakton direktorinë rrënjë të daljes për `page` dhe `app`. Gjatë ndërtimit, shkruhet në një direktori të përkohshme në të njëjtin nivel; zëvendësohet `<out>/<mode>` vetëm pasi faqet, burimet dhe paketat e komponentëve të jenë përfunduar. Direktoria e burimeve të pavarura ndërrohet bashkë; nëse ndërroja dështon, ndodh kthim mbrapa. Modaliteti S3 nuk krijon as nuk pastron direktorinë e daljes.
- `setCacheDir(dir)` cakton direktorinë rrënjësore të cache-it; parazgjedhja është `.cache/webc-site`.
- `setImportmap(enable = true)` kontrollon nëse përdoret harta e importeve nga konfigurimi; parazgjedhja është e aktivizuar.
- `setExtensionless(enable)` kontrollon nëse hiqet shtesa e burimeve statike; kur hiqet, përdoret vlera nga konfigurimi. Në `s3` hiqet si parazgjedhje.
- `setTran(enable)` kontrollon nëse thirrja e përkthimit aktivizohet para ndërtimit. Modaliteti S3 e anashkalon përkthimin si parazgjedhje, ndërsa modalitetet e tjera lexojnë `tran` nga konfigurimi.
- `setWriteHistory(enable = true)` kontrollon nëse shkruhet historia e faqeve. Modaliteti S3 e mban historinë gjithmonë vetëm për lexim.

### Burimet statike

- `setCdnOut(dir)` cakton direktorinë e daljes së burimeve për ndërtimin vendor.
- `setCdnPrefix(prefix)` cakton parashtesën e adresës së burimeve dhe plotëson pjerrësinë në fund.
- `setSuffix(suffix)` cakton një shtesë të përbashkët; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` dhe `setBinSuffix` mbivendosin veçmas llojin përkatës të burimit.
- `setEmit(emit)` përcakton shkrim të personalizuar të burimeve statike. Thirrja e kthimit merr `(buf, kind, ext, hash)` dhe kthen çelësin e burimit. Çelësat e Markdown-it duhet të ruajnë mbaresën `.md`.
- `setS3Hooks(false)` u lejon publikuesit të jashtëm të marrin kontrollin e dy grupeve të objekteve, duke anashkaluar kthimet e publikimit në konfigurim.
- `setConcurrency(n = 16)` kufizon gradën e paralelizmit të kthimeve të shkrimit të burimeve të përshtatshme. Shkrimet e integruara në memorie dhe në disk kryhen direkt.

### Parapamja dhe funksionet e kthimit

- `setPreview(enable)` nis një shërbim lokal parapamjeje pas ndërtimit.
- `setHost(host)` dhe `setPort(port)` caktojnë adresën dhe portën e dëgjimit të parapamjes; kur hiqen, përdoren `preview.host` dhe `preview.port` nga konfigurimi.
- `setTranslate(translate)` regjistron funksionin e përkthimit. Kur përkthimi është i aktivizuar, para ndërtimit thirret `translate(conf)`.
- `setPublish(publish)` regjistron funksionin e publikimit të komponentëve. Vetëm kur `page` ka aktivizuar pamjet e komponentëve dhe ekziston një komponent zyrtar, thirret `publish(conf, comp_li, version, dict_map)`. Shkruani në `conf.out_dir` të kësaj detyre. `dict_map` ofron fjalorët e analizuar sipas direktorisë së komponentëve.

## Publikimi i jashtëm

Importoni `release` nga `@webc.site/site`. Me `const [url, compile] = release(cwd)` lexoni adresën e faqes; pasi përputhni domenin e burimeve, thirrni `await compile(cdn_prefix, progress)`. `progress`-i opsional pranon emrin dhe numrin e fazave.

Të dyja hapat përdorin të njëjtën lexim të `site.nt`. Ndërtuesi kthen `[assets, pages, lang_li]` dhe thirrësi është përgjegjës për ngarkimin, duke anashkaluar kthimin e publikimit të faqes.

## Rezultati i ndërtimit

Rruga, demonstrimi dhe fjalorja përdorin të njëjtën fushë publikimi. Faqja e demonstrimit skanon nga komponentët zyrtarë dhe hyrja e faqes, ndërsa faqja e biznesit mbledh komponentë vetëm sipas referencave të faqes. Referencat e drejtpërdrejta ose të tërthorta ndaj drafteve do të raportojnë zinxhirin e varësive. Paraqitja nga ana e serverit dhe shpërndarja e komponentëve përdorin të njëjtën grup fjalorësh. Ndërtimi për prodhim i jep drejtpërdrejt kodin burimor hyrës paketuesit dhe lexon skriptet dhe stilet nga grafiku i varësive hyrëse. Vetëm shërbimi i zhvillimit dhe `webc gen` shkruajnë në `site/.gen`.

`page` dhe `s3` përdorin të njëjtën rrjedhë gjenerimi për ikonat, skedarët statikë dhe skriptet e thread-it të shërbimit. Skedarët statikë kontrollohen së bashku me stilet në konfigurim; lidhjet simbolike që tregojnë drejt burimeve të draftit do ta ndërpresin ndërtimin. Ndërtimi në disk i kopjon drejtpërdrejt skedarët statikë të zakonshëm, ndërsa ikonat e gjeneruara shkruhen vetëm në direktorinë e daljes. Paketa e komponentëve e `page`-ut konsumon drejtpërdrejt listën e shkarkimeve dhe skedarët në memorie. Faqet e zakonshme të biznesit nuk do të gjenerojnë direktori komponentësh apo hyrje demonstrimi. `app`-i serializon të dhënat e faqes gjuhë pas gjuhe dhe, pas përfundimit të paketimit, i shkruan të dhënat si argumente në skriptin jashtë lidhjes, duke shmangur që paketuesi të analizojë të gjitha të dhënat e faqeve të faqes.

`await job.build()` kthen përmbledhjen e këtij ndërtimi:

- `mode`: modaliteti aktual i ndërtimit.
- `page` dhe `app` kthejnë `out_dir` dhe `cdn_out_dir`.
- Mënyra S3 kthen `s3: [assets, pages]`. Të dyja i përgjigjen përkatësisht një domeni të pavarur burimesh dhe faqes kryesore; ruhen sipas çelësit të objektit si `[Buffer, lloji MIME, përmbledhja e plotë?]`. Shkruesi i integruar i burimeve ofron përmbledhjen e plotë për ta ripërdorur publikuesi; përmbledhjet e rezultateve të faqeve dhe të shkruesve të personalizuar llogariten nga publikuesi. Çelësi i faqes kryesore është `index.html`; çelësat e faqeve kryesore sipas gjuhës dhe dokumentacionit janë në formën `zh`, `zh/doc/dev`, me llojin `text/html; charset=utf-8`.
- `comp_li`: lista e emrave të komponentëve që marrin pjesë në ndërtim.
- `lang_li`：Lista e gjuhëve të sajtit, e renditur sipas rendit të menut të gjuhëve.
- `route_li`: lista e shtigjeve të daljes së faqeve, pa parashtesën e gjuhës.
- `lang_hash_li`: lista e hash-eve të burimeve `[i18n_hash, data_hash]` për çdo gjuhë.
- `cdn_prefix` është parafiksi i përbashkët i adresave të burimeve për skripta, të dhëna, fjalore dhe shkronja.
- `font_math_key`: adresa e fontit matematik të përdorur nga faqet me formula; kur nuk ka formula, është varg bosh.
- `emit_cnt` dhe `dedup_cnt`: numri i burimeve të shkruara dhe pas heqjes së dublikatave.
- `page_count`: numri i faqeve kanonike, pa kopjet gjuhësore dhe faqet e ridrejtimit.
- `any_math`: nëse ka faqe që kërkojnë ngarkimin e fontit matematik.
- `favicon_generated`: nëse ikona e faqes u rigjenerua gjatë këtij ndërtimi.
- Kur parapamja aktivizohet, kthehen shtesë `url` dhe `server`; shërbimi mbyllet me `server.stop()`.

## Konfigurimi i faqes

Konfigurimi i parazgjedhur vjen nga `site/site.nt`. Fushat bazë:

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

- `url` është adresa rrënjësore e faqes; `name` dhe `author` përdoren për meta-informacionin e faqes.
- `from` cakton gjuhën burim. Ndërtuesi zbulon faqet nga direktoria e kësaj gjuhe, lexon gjendjen e publikimit dhe regjistron kohën e ndryshimit të tekstit origjinal.
- `lang.default` specifikon gjuhën e përdorur kur vizitori nuk ka gjuhë përputhëse; vlera parazgjedhjeje është `en` dhe duhet të jetë në listën e gjuhëve të faqes. Kur vizitohet një faqe pa parafiks gjuheor, fillimisht përputhet zgjedhja e ruajtur, pastaj gjuha e shfletuesit, dhe në fund përdoret `lang.default`.
- `lang.order` specifikon gjuhët e vendosura në krye sipas rendit të listës. Në shembullin e mëparshëm, angleza dhe kineza thjeshtë u vendosën në krye; e njëjta gjuhë mund të specifikohet vetëm një herë, ndërsa gjuhët e çaktivuara anashkalohen.
- Gjuhët e tjera renditen sipas rendit të integruar, ndërsa gjuhët e personalizuara vendosen në fund sipas kodit. Nëse `lang.order` lëhet bosh, të gjitha gjuhët mbajnë rendin e integruar. Ndërtuesi gjeneron direkt `LANG_LI` të renditur; renditja nuk e ndryshon `lang.default`.
- `out` cakton direktorinë rrënjë të daljes.
- `li` Konfigurojeni lidhjen e jashtme të shiritit të sipërm sipas rendit të shkrimit. Emri i çelësit fillon me një shkronjë të vogël dhe mund të përmbajë shkronja të vogla, shifra, vizore dhe vijëzime të thelluara, duke iu referuar emrit të klasës së ikonës së [LinkMenu](https://webc.site/zh/ui/LinkMenu). Vlera duhet të jetë një adresë e plotë HTTP ose HTTPS. Kur lihet bosh, hyrja fshihet; kur ka vetëm një element, lidhja hapet drejtpërdrejt.
- Shabllonet, fjalorët, pikat hyrëse dhe historia ruhen përkatësisht në `pug/`, `i18n/`, `entry/` dhe `history.csv` brenda direktorisë së faqes.
- `doc_comp` cakton komponentët e përdorur nga dokumentet Markdown; parazgjedhja është `Code`, `H1`, `Md`, `O`.
- `css` është lista e fletëve të stilit globale; modaliteti `app` e shpërfill.
- `math.font` është tabela e stilit të shkronjave që ngarkohet në faqet me formula, ndërsa `md` kontrollon lidhjet e dokumentit, adresën bazë të përmbajtjes dhe të figurave, si edhe sjelljen e lidhjeve të jashtme në dritare të reja.
- `favicon` kontrollon skedarin burim të ikonës së faqes, ngjyrën e sfondit, zbrazëtinë, emrin dhe ngjyrën tematike; modaliteti `app` nuk gjeneron ikonë.
- `preview.host` dhe `preview.port` janë vlerat parazgjedhëse të shërbimit të parashikimit.
- Me parazgjedhje, faqja 404 renditet me `pug/404.pug` dhe `view/http404.js` të integruara; mund të mbulohet me `site/pug/404.pug` ose `site/view/http404.js` lokale, ose çaktivohet me `not_found: false` në `site.nt`.

### Konfigurimi dhe publikimi i objektivit

Sekcionet `page`, `app`, `s3` mbulojnë konfigurimin e mënyrës përkatëse; `publish.js` në katalozgin e faqes eksporton në mënyrë të parazgjedhur objektin `{ page, app, s3 }`, i cili bashkohet me konfigurimin e destinacionit përkatës.

- `prefix` vendos parashtesën e adresës së burimeve statike; `page` përdor parazgjedhurisht `/a/`, ndërsa `s3` duhet të vendoset në një adresë me origjinë të ndryshme nga ajo e faqes.
- `cdn_out` cakton direktorinë vendore të burimeve, përdoret vetëm për daljen vendore. `suffix` cakton mbaresën e burimeve. Markdown-i e ruan gjithmonë mbaresën `.md`.
- `extensionless` kontrollon nëse mbaresat e burimeve duhet të hiqen.
- `importmap` vendos hartimin e varësive të jashtme. Si emrat, ashtu edhe adresat duhet të përfundojnë me `/`, ose të mos përfundojnë fare me `/`. Modaliteti `app` kërkon paketim paraprak të të gjitha varësive dhe nuk lejon ruajtjen e hartimit të importeve.
- Në `publish.js` konfigurohet `s3.publish(assets, pages)`. Ndërtuesi mbledh listën e plotë në memorie dhe pret që kthimet e publikimit të përfundojnë. Të dyja grupet e objekteve përdorin rrugën si çelës dhe `[Buffer, lloji MIME]` si vlerë. Kur kthimet nuk janë konfiguruara, kryhet vetëm ndërtimi.
- S3 gjeneron dhe kompreson HTML sipas gjuhës. Lidhjet shumëgjuhëse shkruhen në hartën e faqeve.
- Grafika e faqesë së parë mbahet në [wait.svg](../../src/svg/wait.svg). Gjatë ndërtimit inlinohet vetëm një kopje e SVG-ut; `.W:before` dhe `.W:after` ndajnë të njëjtën adresë `data:`, pa nevojë për kërkesa shtesë imazhi. Dy unaza rrotullohen me shpejtësi të ndryshme, duke i dhënë skajit të brendshëm ndjesi lëvizëse. Ndryshimi i grafikës e ndryshon çdo HTML që e përdor.
- Hyrja e fiksuar `/B.js` regjistron fillimisht hartat e importave, pastaj ngarkon njëkohësisht stilet dhe skriptet e modulave. Pas përfundimit të të gjitha kërkesave, hiqet klasa `W` nga `body`. Kur sistemi është i vendosur për reduktim të efekteve dinamike, grafika qëndron statike; kur skriptet janë të çaktivuara, tregohet direkt teksti statik.
- Gjatë publikimit, caktoni `Content-Type` sipas llojit të objektit. Ngarkoni fillimisht burimin me hash. Gjatë lidhjes së parë, shkruani fillimisht `B.js`, pastaj faqen e zakonshme dhe faqen kryesore. Në publikimet e mëvonshme, ndërrojeni `B.js` pas faqes kryesore. Caktoni `Cache-Control: no-store` për `/B.js` dhe sigurohuni që CDN-ja dhe fijeve të punës së serverit të anashkalojnë memorien bufer.
- `webc site s3 --preview` ofron direkt nga memoria faqet dhe burimet statike, duke anashkaluar kthimet e publikimit. Përveç rrugës së rrënjës, adresat që përfundojnë me pjerrëse ridrejtohen me 301 drejt adresave pa pjerrëse, duke ruajtur parametrat e kërkesës.

### Navigimi dhe rrugëtimet

Navigimi brenda faqes përcakton panelin anësor të nevojshëm sipas rrugëtimit; teksti kryesor dhe paneli anësor lexohen paralelisht. Paneli anësor dhe kërkimi për të njëjtën adresë përdorin të njëjtën kërkesë në rrugë; kërkesa ndërpritet vetëm pasi lexuesi i fundit të largohet. Aplikacionet jashtë rrjetit lexojnë drejtpërdrejt të dhënat e integruara.

Të dy `nav` dhe `route` përdorin rrugën e daljes `out` si çelës; hyrjet në `nav` shfaqen në shiritin e sipërm sipas rendit të shkrimit, dhe zgjedhja e shënuar merr parafixin statik të `out` (p.sh. `doc/{path}` përputhet me `doc` dhe `doc/*`). Hyrjet `nav` me vendosët duhet të specifikojnë `href` shprehimisht (p.sh. `href: doc`).

Fushat e mbështetura për çdo hyrje janë si më poshtë:

- `i18n`: përdoret vetëm nga `nav`, çelësi i përkthimit, domethis merr `out`.
- `href`: përdoret vetëm nga `nav`, rruga e daljes e qëllimit të lidhjes së navigimit, domethis merr `out`.
- `src`: shablloni i skedarit burimor, mbështet `{lang}`, `{name}` dhe `{path}`. Kur nuk specifikohet, konsiderohet si faqe virtuale me vetëm dalje.
- `view`: emri i pamjes për renderim, me vlerën parazgjedhëse `doc`.
- `ignore`: listë e emrave të skedarëve ose e rrugëve relative që duhet të shpërfillen.
- `rss`: kur vendoset në `true`, shtohet RSS-ja parazgjedhëse; mund të vendoset edhe emri i kanalit.
- `back`: qëllimi i kthimit, përmban `out`, çelësin e përkthimit `i18n` dhe `mode` (`all` ose `mob`).
- `href_base`, `dir_base`, `img_base`: mbulojnë adresat bazë të lidhjeve të dokumentit, të përmbajtjes dhe të figurave.
- `ext_blank`: mbulon nëse lidhjet e jashtme duhet të hapen në dritare të reja.

Rruga e dokumentacionit përdorin bashkë `doc/{path}` dhe `href: doc`:

- `README.md` bashkohet me rrugën e dosjes (në rrënjë `README.md` del si `doc`, në nën-dosi `<dir>/README.md` del si `doc/<dir>`).
- Aq sa faqja përcakton një rrugë `doc/*` që përmban `{lang}`, duhet të deklarojë rendin e shiritit anësor jo-bosh në `<doc_root>/index.nt` (mbështet listë e sheshtë ose hartë të angsuluar, hyrjet mund të lënë anash mbarimin `.md`). Nëse mungon ose është bosh, ndërtimi ndalohet menjëherë.
- Kur `index.nt` lë anash `README`, faqja kryesore e dokumentacionit `doc` vazhdon të vendoset fiksë në krye; faqet që nuk janë listuar shtohen në fund sipas rendit alfabetik të rrugës.
- `name.md` në nën-dosi, nëse pas heqjes së frontmatter përmban vetëm një titull të nivelit të parë (`# 标题`), shërben si etiketë grupi për atë dosje dhe nuk gjeneron faqe të pavarur; kur mungon përkthimi, rikthehet te titulli i gjuhës burimore. `name.md` që përmban tekst vazhdon të trajtohet si faqe e zakonshme.

Faqet renditen në mënyrë të qëndrueshme sipas rrugës së daljes; për të njëjtën dalje ruhet vetëm burimi i parë përputhës.

- Në publikim, `publish: false` në kokën e dokumentit burimor përjashton rrugëtimin, komponentin, fjalorin dhe indeksin shumëgjuhësh përkatës. Kur një komponent i publikuar ose demonstrimi i tij referohen në mënyrë të drejtpërdrejtë ose të thjeshtë një drafti, ndërtimi liston zinxhirin e varësive dhe ndalet.
- Kur përkthimi i një faqeje të publikuar mungon, është bosh ose është shënuar veçmas si draft, ndërtimi përfshin gabimet në një listë dhe mban direktorinë e publikuar më parë. Mungesa e fjalëve në fjalor gjithashtu e pengon publikimin.
- Mënyra e zhvillimit (`webc dev`): Faqet dhe komponentët e shënuar si `publish: false` vazhdojnë të shfaqin përmbledhjen, tekstin kryesor dhe demonstrimin, dhe mbajnë etiketën «E papublikuar» te kartat dhe titujt, por nuk përfshihen në `llms.txt`, `sitemap.xml` dhe RSS. Mungesa e përkthimeve nuk ndikon shfletimin e gjuhëve ekzistuese; aksesimi i një rrugëzimi gjuhësor për dokument apo blog që nuk është përkthyer kthehet 404.

## Indeksi shumëgjuhësh

Në `site.nt`, caktoni `url` si adresën e plotë të faqes zyrtare, p.sh. `https://webc.site`. Si `page` ashtu edhe `s3` publikojnë indeksin gjuhësor dhe hartën e faqes në faqen kryesore. Serveri i zhvillimit përdor rrugët e `page`. Aplikacioni jashtë lidhjes nxjerr vetëm `index.html` dhe `app.js`.

- `/llms.txt` rendit hyrjet e indeksit sipas gjuhës; gjuha parazgjedhëse e vizitave renditet e para.
- `/zh/llms.txt` i grupon sipas dokumentacionit, blogut dhe komponentëve, duke renditur titullin, përshkrimin dhe adresën Markdown. Për gjuhët e tjerë, `zh` zëvendësohet me kodin përkatës të gjuhës.
- `/sitemap.xml` është indeksi i përgjithshëm që dërgohet te motorët e kërkimit. Për çdo gjuhë fillon me skedarë si `/zh/sitemap.xml.gz`; kur numri i URL-ve tejkalon 50,000 ose përmasa pas çkompresimit arrin 50 MiB, vazhdon gjenerimi me fragmente si `sitemap-2.xml.gz`. Gjatë vendosjes, skedarët gzip ofrohen siç janë, për të shmangur ripresimin.
- Çdo regjistër i hartës së faqeve përfshin vetëm adresën kanonike të faqes së internetit, liston përkthimet e disponueshme dhe `x-default` që tregon drejt `lang.default`. Kur dokumenti burimor ka historik, shënohet `lastmod`. Përkthimet nuk kanë regjistër të pavarur ndryshimesh, prandaj ajo fushë lëhet bosh.

### Përmbajtja kryesore e Markdown

Vetëm faqet që kanë skedar burimi eksportojnë përmbajtjen kryesore. Ndërtimi heq metadatat e kokës; skedarët e deposës dhe imazhet ripërdorin adresën bazë të `md`.

- `page` ofron drejtpërdrejt skedarë si `/zh/index.md`, `/zh/doc/dev.md` etj. Përmbajtjet kryesore mund të lidhen ndërsjellësisht përmes këtyre rrugëve.
- Në modalitetin S3, përmbajtja vendoset në bashkësinë e burimeve, me çelësin `<hash>.md` dhe llojin `text/markdown; charset=utf-8`. Ndërtuesi fillimisht përcakton adresën e përmbajtjes, pastaj gjeneron faqet dhe indeksin që e referojnë atë adresë.
- Në modalitetin `s3`, lidhjet ndërsjellëse midis dokumenteve në përmbajtjen kryesore tregojnë faqet e internetit të gjuhës përkatëse, duke shmangur varësinë e emrave të skedarëve të dy dokumenteve nga njëri-tjetri. Faqet e internetit ofrojnë adresën e Markdown-it të versionit aktual.

Pamja fillestare dhe navigimet pasuese përdorin të përbashkët detyrat e ngarkimit të modulit sipas numrit të pamjes. Kur ndryshohet artikuli, kodi i pamjeve të ngarkuara më parë ripërdoret, ndërsa përmbajtja e faqes dhe gjendja e montimit vazhdojnë të menaxhohen nga faqja aktuale. Pas dështimit të ngarkimit, navigimi i ardhshëm e kërkon përsëri modulin.

Faqet e internetit i referohen indeksit gjuhësor përmes `rel="describedby"` dhe tekstit kryesor përmes `rel="alternate" type="text/markdown"`. Kur ndërrohet faqja ose gjuha, adresa standarde, lidhjet e ndërsjella gjuhësore, përmbledhjet e ndarjes dhe të dhënat e strukturuara përditësohen bashkërisht. Faqja 404 shënohet si `noindex`.

Për referencë të formatit, shihni [propozimin llms.txt](https://llmstxt.org/), [protokollin e hartave të faqeve](https://www.sitemaps.org/protocol.html) dhe [udhëzuesin e Google për faqet shumëgjuhëshe](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Skedarët publikë

`public/` në direktorinë rrënjë të projektit i përgjigjet rrënjës së faqes së internetit. Gjatë zhvillimit, Rsbuild siguron skedarët; `page` i kopjon ata në direktorinë e daljes, ndërsa modaliteti S3 i lexon dhe i fut në koleksionin e objekteve të faqes kryesore. Aplikacionet jashtë rrjetit nuk i përfshijnë këta skedarë.

- Ikona e faqes lexohet nga `logo.svg` në direktorinë e saj. Ndërtimi vendor e kopjon skedarin burim si `public/favicon.svg`. Modaliteti S3 krijon në memorie një objekt me të njëjtin emër. Të dy modalitetet krijojnë gjithashtu `favicon.ico`, PNG dhe listën e aplikacionit. Shfletuesi e lexon ikonën e tabit nga `/favicon.ico`.
- Kur serveri i zhvillimit skanon rrugëtimet, ai lexon vetëm tekstin burimor; përkthimi i gjuhës përkatëse lexohet vetëm kur vizitohet një faqe, direktori ose indeks. Si përkthimet, ashtu edhe rezultatet e mungesës së përkthimit ruhen në keshë deri në skanimin tjetër. Para publikimit, përkthimet e të gjitha faqeve kontrollohen sërish.
- Shërbyesi i zhvillimit i bashkon në një skanim të vetëm ruajtjet e bëra brenda një kohe të shkurtër në direktoriet e faqes, komponentëve dhe zgjerimeve. Skanimi ekzekutohet me radhë dhe, pas suksesit, ndryshohet rruga. Në qoftë se konfigurimi ka gabim, faqja ekzistuese ruhet, dhe pas përzënimit dhe ruajtjes mund të provohet përsëri.
- Sërveri i zhvillimit monitoron skedarin burim të ikonës. Pas ruajtjes, ikona rigjenerohet automatikisht dhe faqja njoftohet për t'u rifreskuar. Nëse SVG-ja nuk mund të analizohet përkohësisht, ruhet versioni i mëparshëm i ikonës dhe përditësimi vazhdon pasi problemi të korrigjohet.
- Lista e aplikacionit ofron ikona transparente dhe ikona të mundshme për prerje me madhësi 192 dhe 512 pikselë. Për ikonën e mundshme për prerje dhe ikonën e prekjes së Apple, `favicon.bg` përdoret si ngjyrë sfondi. `favicon.pad` shpreh zbrazëtinë në një anë të kanavacës 64 njësi, me vlerën parazgjedhëse 12. Ikona e mundshme për prerje duhet të ketë të paktën 14 njësi zbrazëti, në mënyrë që të katër këndet e figurës katrore të mbeten brenda [zonës së sigurisë rrumbullake](https://www.w3.org/TR/appmanifest/#icon-masks).
- Dërgoni skedarin burim të ikonës, konfigurimin e faqes dhe skedarët publikë të mirëmbajtur manualisht. Ikonat dhe lista e aplikacionit të gjeneruara automatikisht nën `public/` nuk duhet të dërgohen; emrat e skedarëve janë të listuar në `.gitignore` në rrënjën e projektit.
- Në nisjen e parë do të krijohet `robots.txt` nëse mungon; më pas do të ruhen ndryshimet e bëra manualisht. Kur ndryshon emri i domenit, ju lutemi përditësoni në të njëjtën kohë adresën e hartës së faqes që përmban.
- Skedari i verifikimit të domenit mund të vendoset në `public/`. Harta e faqes dhe RSS-ja gjenerohen sipas rrugëtimeve dhe nuk kanë nevojë të mirëmbahen manualisht.

## Eksportim ndihmës

Me importimin sipas rrugës, zbulohen edhe ndërfaqet e mëposhtme ndihmëse për ndërtimin:

- `confLoad(options)` në `@webc.site/site/conf.js`: parametrët përfshijnë `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` dhe kthen konfigurimin e normalizuar të faqes.
- `@webc.site/site/dev.js` eksporton parazgjedhësisht funksionin e nisjes së serverit të zhvillimit; parametrët përfshijnë `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` dhe `host`.
- `routeScan(conf)` në `@webc.site/site/route.js`: kthen `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Faqet që kanë skedar burimor lexojnë tekstin kryesor përmes `page.source.text(lang)`. Vendet ku më parë thirrej `text.get(lang)` tani thyejnë `page.source.text(lang)`; kur kontrollohet nëse ka përkthim, krahasohet me `undefined`.
- [Mjeti i linjës së komandave](https://www.npmjs.com/package/@webc.site/cli) ka konfiguruar tashmë përkthimin dhe kthimet e publikimit të komponentëve.
