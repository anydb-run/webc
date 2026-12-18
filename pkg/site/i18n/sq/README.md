# Ndërfaqja e ndërtimit të faqes

Ndërton konfigurimin e faqes, dokumentet Markdown, demonstrimet e komponentëve dhe burimet publike në një faqe statike të gatshme për publikim, duke prodhuar njëkohësisht ishuj interaktivë të ngarkuar sipas nevojës, paketa gjuhësore, hartën e faqes dhe ikonat. Mbështet tri modalitete: `page`, `app` dhe `s3`.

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
- `setUiDir(dir)` cakton direktorinë e komponentëve; kur hiqet, përdoret `ui_dir` ose `ui` nga konfigurimi.
- `setFromLang(lang)` cakton gjuhën burimore; kur hiqet, përdoret `from` ose `zh` nga konfigurimi.
- `setMode(mode)` zgjedh `page`, `app` ose `s3`; parazgjedhja është `page`.
- `setOut(dir)` cakton direktorinë rrënjësore të daljes; kur hiqet, përdoret `out` nga konfigurimi. Dalja aktuale ndodhet në `<out>/<mode>`, ndërsa në `s3` shtesë ndodhet në `www` nën të. Ndërtimi pastron direktorinë e daljes së modalitetit aktual.
- `setCacheDir(dir)` cakton direktorinë rrënjësore të cache-it; parazgjedhja është `.cache/webc-site`.
- `setExt(ext)` cakton shtesën e rrugëzimit të faqeve; parazgjedhja është varg bosh. Modaliteti `app` nuk shton kurrë shtesë.
- `setImportmap(enable = true)` kontrollon nëse përdoret harta e importeve nga konfigurimi; parazgjedhja është e aktivizuar.
- `setExtensionless(enable)` kontrollon nëse hiqet shtesa e burimeve statike; kur hiqet, përdoret vlera nga konfigurimi. Në `s3` hiqet si parazgjedhje.
- `setTran(enable)` kontrollon nëse thirret funksioni i përkthimit para ndërtimit; kur hiqet, përdoret `tran` nga konfigurimi.
- `setWriteHistory(enable = true)` kontrollon nëse shkruhet historiku i faqeve; kur është i fikur, lexohet vetëm historiku ekzistues.

### Burimet statike

- `setCdnOut(dir)` cakton direktorinë e daljes së burimeve.
- `setCdnPrefix(prefix)` cakton parashtesën e adresës së burimeve dhe plotëson pjerrësinë në fund.
- `setSuffix(suffix)` cakton një shtesë të përbashkët; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` dhe `setBinSuffix` mbivendosin veçmas llojin përkatës të burimit.
- `setEmit(emit)` përcakton në mënyrë të personalizuar shkrimin e burimeve. `emit(buf, kind, ext, hash)` merr përmbajtjen e burimit, numrin e llojit, shtesën dhe hash-in e përmbajtjes, dhe kthen çelësin e burimit. Kur hiqet, shkruhet në direktorinë e burimeve; në modalitetin `s3` thirret gjithashtu `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` cakton numrin e shkrimeve të njëkohshme të burimeve.

### Parapamja dhe funksionet e kthimit

- `setPreview(enable)` nis një shërbim lokal parapamjeje pas ndërtimit.
- `setHost(host)` dhe `setPort(port)` caktojnë adresën dhe portën e dëgjimit të parapamjes; kur hiqen, përdoren `preview.host` dhe `preview.port` nga konfigurimi.
- `setTranslate(translate)` regjistron funksionin e përkthimit. Kur përkthimi është i aktivizuar, para ndërtimit thirret `translate(conf)`.
- `setPublish(publish)` regjistron funksionin e publikimit të komponentëve. Në modalitetin `page` thirret `publish(conf, cacheDir, version)`.

## Rezultati i ndërtimit

`await job.build()` kthen përmbledhjen e këtij ndërtimi:

- `mode`: modaliteti aktual i ndërtimit.
- `out_dir` dhe `cdn_out_dir`: shtigjet absolute të direktorisë rrënjësore të faqes dhe të direktorisë së burimeve statike.
- `comp_li`: lista e emrave të komponentëve që marrin pjesë në ndërtim.
- `lang_li`: lista e gjuhëve të ndërtuara.
- `route_li`: lista e shtigjeve të daljes së faqeve, pa parashtesën e gjuhës.
- `lang_hash_li`: lista e hash-eve të burimeve `[i18n_hash, data_hash]` për çdo gjuhë.
- `pfx_li`: parashtesat e katër llojeve të burimeve `[asset, data, i18n, font]`.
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

- `url` është adresa rrënjësore e faqes; `name` dhe `author` përdoren për meta-informacionin e faqes.
- `from`, `out`, `ui_dir`, `ext` ofrojnë vlerat e parazgjedhura të ndërtimit dhe mund të mbivendosen nga metodat e detyrës.
- `pug`, `view`, `i18n`, `entry`, `history`, `public` janë pozicione relative ndaj direktorisë së faqes ose rrënjës së projektit.
- `doc_comp` cakton komponentët e përdorur nga dokumentet Markdown; parazgjedhja është `Code`, `H1`, `Md`, `O`.
- `css` është lista e fletëve të stilit globale; modaliteti `app` e shpërfill.
- `math.font` është tabela e stilit të shkronjave që ngarkohet në faqet me formula, ndërsa `md` kontrollon lidhjet e dokumentit, adresën bazë të përmbajtjes dhe të figurave, si edhe sjelljen e lidhjeve të jashtme në dritare të reja.
- `favicon` kontrollon skedarin burim të ikonës së faqes, ngjyrën e sfondit, zbrazëtinë, emrin dhe ngjyrën tematike; modaliteti `app` nuk gjeneron ikonë.
- `preview.host` dhe `preview.port` janë vlerat parazgjedhëse të shërbimit të parashikimit.
- `not_found.view` përcakton pamjen e faqes 404; nëse mungon, kontrollohet ekzistenca e `pug/404.pug`.

### Konfigurimi dhe publikimi i objektivit

`page`, `app` dhe `s3` mbulojnë përkatësisht konfigurimet e modaliteteve përkatëse; moduli JS i referuar nga `publish` eksporton parazgjedhurisht objektin `{ page, app, s3 }`, i cili bashkohet me konfigurimin e objektivit përkatës.

- `prefix` vendos parashtesën e adresës së burimeve statike; `page` përdor parazgjedhurisht `/a/`, ndërsa `s3` duhet të vendoset në një adresë me origjinë të ndryshme nga ajo e faqes.
- `cdn_out` vendos direktorinë e daljes së burimeve statike, `suffix` vendos mbaresën e burimeve, ndërsa `ext` vendos mbaresën e rrugëtimeve të faqeve.
- `extensionless` kontrollon nëse mbaresat e burimeve duhet të hiqen.
- `importmap` vendos hartimin e varësive të jashtme. Si emrat, ashtu edhe adresat duhet të përfundojnë me `/`, ose të mos përfundojnë fare me `/`. Modaliteti `app` kërkon paketim paraprak të të gjitha varësive dhe nuk lejon ruajtjen e hartimit të importeve.
- `s3.upload` pranon çelësin, përmbajtjen dhe tipin MIME të burimit për ngarkimin e burimeve statike; nëse mungon, burimet vetëm shkruhen në direktorinë lokale.

### Navigimi dhe rrugëtimet

`nav` përcakton elementet e navigimit; secili përmban `key`, `href` dhe, në mënyrë opsionale, `match`. `key` i përgjigjet çelësit të përkthimit, `href` është rruga e daljes së faqes së synuar, ndërsa `match` përdoret për të përcaktuar nëse elementi aktual duhet të dallohet.

`route` përcakton burimin dhe daljen e faqeve; fushat e secilit element janë si më poshtë:

- `src`: model i skedarit burim, që mbështet `{lang}`, `{name}` dhe `{path}`. Nëse mungon, konsiderohet se ekziston vetëm faqja e daljes.
- `out`: model i rrugës së daljes, ku mund të përdoren të njëjtat mbajtëse vendi si në `src`.
- `view`: emri i pamjes për renderim, me vlerën parazgjedhëse `doc`.
- `ignore`: listë e emrave të skedarëve ose e rrugëve relative që duhet të shpërfillen.
- `rss`: kur vendoset në `true`, shtohet RSS-ja parazgjedhëse; mund të vendoset edhe emri i kanalit.
- `back`: objekt i kthimit, që përmban `out`, çelësin e përkthimit `label` dhe `mode` (`all` ose `mob`).
- `href_base`, `dir_base`, `img_base`: mbulojnë adresat bazë të lidhjeve të dokumentit, të përmbajtjes dhe të figurave.
- `ext_blank`: mbulon nëse lidhjet e jashtme duhet të hapen në dritare të reja.

Faqet Markdown me `publish: false` në Frontmatter anashkalojnë. Faqet renditen në mënyrë të qëndrueshme sipas rrugës së daljes dhe, kur përdoret e njëjta dalje, ruhet vetëm burimi i parë që përputhet.

## Skedarët publikë

`public/` në rrënjën e projektit i përgjigjet rrënjës së faqes së internetit. Gjatë zhvillimit, skedarët ofrohen drejtpërdrejt nga Rsbuild; gjatë ndërtimit të `page` dhe `s3`, ata kopjohen në rrënjën e faqes. Modaliteti `app` jashtë rrjetit nuk i përfshin këta skedarë.

- Ikona e faqes lexohet parazgjedhurisht nga `site/logo.svg`; `favicon.src` mund të përdoret për të përcaktuar një rrugë relative ndaj skedarit të konfigurimit të faqes. Gjatë ndërtimit, skedari burim kopjohet siç është në `public/favicon.svg` dhe gjenerohen `favicon.ico`, PNG dhe lista e aplikacionit. Shfletuesi e lexon ikonën e tabit nga `/favicon.ico`.
- Sërveri i zhvillimit monitoron skedarin burim të ikonës. Pas ruajtjes, ikona rigjenerohet automatikisht dhe faqja njoftohet për t'u rifreskuar. Nëse SVG-ja nuk mund të analizohet përkohësisht, ruhet versioni i mëparshëm i ikonës dhe përditësimi vazhdon pasi problemi të korrigjohet.
- Lista e aplikacionit ofron ikona transparente dhe ikona të mundshme për prerje me madhësi 192 dhe 512 pikselë. Për ikonën e mundshme për prerje dhe ikonën e prekjes së Apple, `favicon.bg` përdoret si ngjyrë sfondi. `favicon.pad` shpreh zbrazëtinë në një anë të kanavacës 64 njësi, me vlerën parazgjedhëse 12. Ikona e mundshme për prerje duhet të ketë të paktën 14 njësi zbrazëti, në mënyrë që të katër këndet e figurës katrore të mbeten brenda [zonës së sigurisë rrumbullake](https://www.w3.org/TR/appmanifest/#icon-masks).
- Dërgoni skedarin burim të ikonës, konfigurimin e faqes dhe skedarët publikë të mirëmbajtur manualisht. Ikonat dhe lista e aplikacionit të gjeneruara automatikisht nën `public/` nuk duhet të dërgohen; emrat e skedarëve janë të listuar në `.gitignore` në rrënjën e projektit.
- Në nisjen e parë do të krijohet `robots.txt` nëse mungon; më pas do të ruhen ndryshimet e bëra manualisht. Kur ndryshon emri i domenit, ju lutemi përditësoni në të njëjtën kohë adresën e hartës së faqes që përmban.
- Skedari i verifikimit të domenit mund të vendoset në `public/`. Harta e faqes dhe RSS-ja gjenerohen sipas rrugëtimeve dhe nuk kanë nevojë të mirëmbahen manualisht.

## Eksportim ndihmës

Me importimin sipas rrugës, zbulohen edhe ndërfaqet e mëposhtme ndihmëse për ndërtimin:

- `confLoad(options)` në `@webc.site/site/conf.js`: parametrat përfshijnë `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` dhe `importmap`; kthen konfigurimin e normalizuar të faqes.
- Eksporti parazgjedhës i `@webc.site/site/dev.js` përmban funksionin e nisjes së sërverit të zhvillimit; parametrat përfshijnë `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` dhe `host`.
- `routeScan(conf)` në `@webc.site/site/route.js`: kthen `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` në `@webc.site/site/public.js` kopjon skedarët publikë dhe ndërton Service Worker; `faviconWatch(conf, cache_dir, reload)` monitoron skedarin burim të ikonës.
- `historyRead(csv_path)` në `@webc.site/site/history.js` lexon historikun e faqeve; `historySync(csv_path, item_li, cwd, now_iso?)` bashkon dhe shkruan historikun.
- [Mjeti i linjës së komandave](https://www.npmjs.com/package/@webc.site/cli) ka konfiguruar tashmë përkthimin dhe kthimet e publikimit të komponentëve.
