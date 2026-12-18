# Eadar-aghaidh togail làrach

Togaidh e rèiteachadh na làraich, sgrìobhainnean Markdown, taisbeanaidhean co-phàirtean agus goireasan fosgailte gu làrach stèidhichte a ghabhas cur air bhog, agus cuiridh e a-mach eileanan eadar-ghnìomhach a luchdaichear a rèir feum, pasganan cànan, mapaichean làrach agus ìomhaighean-suaicheantais. Tha e a’ toirt taic do na trì modhan `page`, `app` agus `s3`.

Importaich `init` bho `@webc.site/site` agus cuir a-steach bun-fhiosrachadh a’ phròiseict. Cruthaicheas gairm `init(cwd)` gach turas obair fa leth. Às dèidh `setXxx` a ghairm a rèir feum, ruith `await job.build()`. San dòigh àbhaisteach, leugh `site/site.nt` agus cleachd modh togail `page`. Tha gach dòigh rèiteachaidh a’ tilleadh an obair làithrich, agus faodar an gairm ann an slabhraidh.

## Cleachdadh

Tha an taisbeanadh bho [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Tog a-mach duilleagan stèidhichte gun eadar-theangachadh no sgrìobhadh eachdraidh a dhèanamh
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Dòighean na h-obrach

### A-steach agus modh togail

- Cruthaicheas `init(cwd = process.cwd())` obair togail fa leth.
- Sònraichidh `setConf(path)` am faidhle rèiteachaidh làraich; ma thèid a fhàgail às, leugh `site/site.nt`.
- Sònraichidh `setSiteDir(dir)` am pasgan làraich; `site` mar bhun-bheachd.
- Sònraichidh `setUiDir(dir)` am pasgan co-phàirtean; ma thèid a fhàgail às, cleachd `ui_dir` no `ui` bhon rèiteachadh.
- Sònraichidh `setFromLang(lang)` an cànan tùsail; ma thèid a fhàgail às, cleachd `from` no `zh` bhon rèiteachadh.
- Safaidh `setMode(mode)` am modh `page`, `app` no `s3`; `page` mar bhun-bheachd.
- Sònraichidh `setOut(dir)` am bun-fhiosrachadh a-mach; ma thèid a fhàgail às, cleachd `out` bhon rèiteachadh. Bidh an toradh fìor ann an `<out>/<mode>`, agus ann am modh `s3` bidh e cuideachd ann an `www` fon sin. Glanaidh an togail am pasgan a-mach aig a bheil am modh làithreach.
- Sònraichidh `setCacheDir(dir)` am bun-fhiosrachadh tasgaidh; `.cache/webc-site` mar bhun-bheachd.
- Suidhichidh `setExt(ext)` an leudachadh airson sligean duilleag; an abairt fhalamh mar bhun-bheachd. Chan eil modh `app` a’ cur leudachadh ris a-riamh.
- Suidhichidh `setImportmap(enable = true)` a bheil mapadh in-imrich bhon rèiteachadh air a chleachdadh; air a chur air bhog mar bhun-bheachd.
- Suidhichidh `setExtensionless(enable)` a bheil sufixean goireasan stèidhichte air an leigeil seachad; ma thèid a fhàgail às, cleachd an luach bhon rèiteachadh. Thèid iad a leigeil seachad mar bhun-bheachd ann am modh `s3`.
- Suidhichidh `setTran(enable)` a bheil an t-atharrachadh eadar-theangachaidh air a ghairm mus tèid togail; ma thèid a fhàgail às, cleachd `tran` bhon rèiteachadh.
- Suidhichidh `setWriteHistory(enable = true)` a bheil eachdraidh nan duilleag air a sgrìobhadh; nuair a thèid a chur dheth, cha tèid ach an eachdraidh a th’ ann mar-thà a leughadh.

### Goireasan stèidhichte

- Suidhichidh `setCdnOut(dir)` am pasgan a-mach airson goireasan.
- Suidhichidh `setCdnPrefix(prefix)` ro-làmh airson seòlaidhean goireasan; cuiridh e slais mu dheireadh ris ma tha feum air.
- Suidhichidh `setSuffix(suffix)` sufix coitcheann; cuiridh `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` agus `setBinSuffix` an roghainn fa leth thairis air na seòrsaichean goireas corespondach.
- Suidhichidh `setEmit(emit)` sgrìobhadh goireasan a rèir do mhiann. Gabhaidh `emit(buf, kind, ext, hash)` susbaint goireis, àireamh an t-seòrsa, sufix agus hash an t-susbaint, agus tilleidh e iuchair a’ ghoireis. Ma thèid a fhàgail às, sgrìobhar e don phasgan goireasan; ann am modh `s3`, thèid `upload(key, buf, mime)` a ghairm cuideachd.
- Suidhichidh `setConcurrency(n = 16)` an àireamh de ghoireasan a thèid a sgrìobhadh còmhla.

### Ro-shealladh agus atharrachaidhean

- Suidhichidh `setPreview(enable)` seirbheis ro-sheallaidh ionadail às dèidh an togail.
- Suidhichidh `setHost(host)` agus `setPort(port)` seòladh agus port èisteachd an ro-sheallaidh; ma thèid iad a fhàgail às, cleachd `preview.host` agus `preview.port` bhon rèiteachadh.
- Suidhichidh `setTranslate(translate)` gnìomh eadar-theangachaidh. Nuair a thèid eadar-theangachadh a chur air bhog, thèid `translate(conf)` a ghairm mus tèid togail.
- Suidhichidh `setPublish(publish)` gnìomh foillseachaidh co-phàirtean. Ann am modh `page`, thèid `publish(conf, cacheDir, version)` a ghairm.

## Toradh togail

Thillidh `await job.build()` geàrr-chunntas air an togail seo:

- `mode`: am modh togail làithreach.
- `out_dir` agus `cdn_out_dir`: na sligean iomlan gu bun-fhiosrachadh na làraich agus gu pasgan nan goireasan stèidhichte.
- `comp_li`: liosta de ainmean nam co-phàirtean a chaidh a ghabhail a-steach don togail.
- `lang_li`: liosta de chànanan a chaidh a thogail.
- `route_li`: liosta de shlighean a-mach nan duilleag, gun ro-làmh cànanach.
- `lang_hash_li`: liosta de hashaichean goireasan `[i18n_hash, data_hash]` airson gach cànan.
- `pfx_li`: ro-làimhean airson ceithir seòrsaichean goireasan `[asset, data, i18n, font]`.
- `font_math_key`: seòladh na cruth-claisneachd matamataigeach a thathar a’ cleachdadh air duilleagan le co-aontaran; abairt fhalamh mura h-eil co-aontaran ann.
- `emit_cnt` agus `dedup_cnt`: an àireamh de ghoireasan a chaidh a sgrìobhadh agus a ghlanadh bho dhùblachaidhean.
- `page_count`: an àireamh de dhuilleagan àbhaisteach, gun leth-bhreacan cànanach no duilleagan ath-stiùiridh.
- `any_math`: a bheil duilleag ann a dh’fheumas cruth-claisneachd matamataigeach a luchdadh.
- `favicon_generated`: an deach suaicheantas na làraich ath-ghineadh an turas seo.
- Nuair a thèid ro-shealladh a chur air bhog, thèid `url` agus `server` a thilleadh a bharrachd; cleachd `server.stop()` gus an t-seirbheis a chur dheth.

## Rèiteachadh na làraich

Tha am rèiteachadh bunaiteach bho `site/site.nt`. Seo na fiachan bunaiteach:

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

- `url` is e seòladh bun na làraich; thathar a’ cleachdadh `name` agus `author` airson mheadhan-fiosrachadh nan duilleag.
- `from`, `out`, `ui_dir` agus `ext` a’ toirt luachan bunaiteach don togail, agus faodar an sàrachadh le dòighean na h-obrach.
- `pug`, `view`, `i18n`, `entry`, `history` agus `public` nan suidheachaidhean an coimeas ri pasgan na làraich no bun-fhiosrachadh a’ phròiseict.
- `doc_comp` a’ sònraich na co-phàirtean a thathar a’ cleachdadh airson sgrìobhainnean Markdown; `Code`, `H1`, `Md` agus `O` mar bhun-bheachd.
- `css` is e liosta de stoidhlichean coitcheann; thèid a leigeil seachad ann am modh `app`.
- `math.font` 's e clàr-stoidhle nan fònt-lìogan a thèid a luchdadh airson duilleagan le foirmlean, agus bidh `md` a' smachdachadh àrd-ùrlar bunaiteach nan ceanglaichean sgrìobhainn, an cnap-bhùird agus nan dealbhan, agus giùlan uinneagan ùra airson ceanglaichean taobh a-muigh.
- Bidh `favicon` a' smachdachadh an fhaidhle tùsail airson ìomhaigh-sluaigh an làraich, a dath-cùil, a fhalamhachd, a ainm agus a phrìomh dhathan; chan eil ìomhaigh-sluaigh gan cruthachadh ann am modh `app`.
- 's iad `preview.host` agus `preview.port` luachan bunaiteach seirbheis ro-sheallaidh.
- Bidh `not_found.view` a' mìneachadh sealladh an duilleig 404; nuair a thèid fhàgail às, thèid sgrùdadh a dhèanamh air a bheil `pug/404.pug` ann.

### Suidheachadh agus foillseachadh an amais

Bidh na h-earrannan `page`, `app` agus `s3` a' sàrachadh suidheachaidhean nan modhan co-fhreagarrach fa leth, agus bidh am modail JS air a bheil `publish` a' comharrachadh a' toirt a-mach an t-oibseact `{ page, app, s3 }` mar bhun-bheachd, a thèid a mheasgachadh ris an t-suidheachadh amais co-fhreagarrach.

- Bidh `prefix` a' suidheachadh ro-làimh-chiùis seòlaidhean goireasan stèidhichte; 's e `/a/` am bun-bheachd airson `page`, agus feumar `s3` a shuidheachadh gu seòladh air tùs eadar-dhealaichte bhon làrach.
- Bidh `cdn_out` a' suidheachadh an raointear-tasgaidh airson goireasan stèidhichte, bidh `suffix` a' suidheachadh iar-fhacal nan goireasan, agus bidh `ext` a' suidheachadh leudachadh slighe nan duilleagan.
- Bidh `extensionless` a' dearbhadh an tèid iar-fhacalan nan goireasan a fhàgail às.
- Bidh `importmap` a' suidheachadh mapadh eisimeileachdan taobh a-muigh. Feumaidh ainmean agus seòlaidhean an dà chuid a bhith a' crìochnachadh le `/`, no feumaidh nach eil gin dhiubh a' crìochnachadh le `/`. Ann am modh `app`, feumar na h-eisimeileachdan uile a phasgadh ro làimh; chan fhaodar mapadh in-imrich a chumail.
- Gabhaidh `s3.upload` iuchair, susbaint agus seòrsa MIME goireasan airson goireasan stèidhichte a luchdadh suas; nuair a thèid fhàgail às, thèid an sgrìobhadh don raointear ionadail a-mhàin.

### Seòladh agus slighean

Bidh `nav` a' mìneachadh nithean seòlaidh, agus tha `key`, `href` agus `match` roghnach aig gach nì. Tha `key` a' freagairt ri iuchair eadar-theangaichte, 's e slighe tasgaidh an duilleige amais a th' ann an `href`, agus thathar a' cleachdadh `match` gus dearbhadh a bheil an nì làithreach air a lasadh.

Bidh `route` a' mìneachadh tùsan agus tasgaidhean duilleagan; tha na h-earrannan aig gach nì mar a leanas:

- `src`: teampall an fhaidhle thùsail, a tha a' toirt taic do `{lang}`, `{name}` agus `{path}`. Ma thèid fhàgail às, thathar a' gabhail ris gur e duilleag aig a bheil tasgaidh a-mhàin a th' ann.
- `out`: teampall na slighe tasgaidh, far am faodar na h-aon àiteachan-àireamhachaidh a chleachdadh ri `src`.
- `view`: ainm an t-seallaidh a thèid a theannadh; 's e `doc` am bun-bheachd.
- `ignore`: liosta de dh'ainmean faidhle no shlighean choimeasach a thèid a leigeil seachad.
- `rss`: nuair a thèid a shuidheachadh air `true`, thèid RSS bunaiteach a chur ris; faodar ainm seanaile a chur an àite cuideachd.
- `back`: an t-amas tilleadh, a' gabhail a-steach `out`, iuchair eadar-theangaichte `label` agus `mode` (`all` no `mob`).
- `href_base`, `dir_base` agus `img_base`: a' sàrachadh àrd-ùrlar bunaiteach nan ceanglaichean sgrìobhainn, an cnap-bhùird agus nan dealbhan.
- `ext_blank`: a' sàrachadh a bheil ceanglaichean taobh a-muigh gan fosgladh ann an uinneag ùr.

Thèid duilleagan Markdown ann am Frontmatter aig a bheil `publish: false` a leigeil seachad. Thèid na duilleagan a chur ann an òrdugh seasmhach a rèir an t-slighe tasgaidh, agus airson an aon tasgaidh, cha tèid ach a' chiad thùs a gheibh co-fhreagairt a chumail.

## Faidhlichean fosgailte

Freagairt `public/` aig bun-earrann a' phròiseict ri rìoghachd an làraich-lìn. Rè leasachaidh, bheir Rsbuild na faidhlichean seachad gu dìreach; nuair a thèid `page` agus `s3` a thogail, thèid an dèanadh leth-bhreac dha bun-earrann an làraich. Chan eil an `app` far-loidhne a' gabhail a-steach nam faidhlichean seo.

- Leughaidh ìomhaigh-sluaigh an làraich `site/logo.svg` mar bhun-bheachd; faodar `favicon.src` a chleachdadh gus slighe choimeasach ris an fhaidhle suidheachaidh an làraich a shònrachadh. Rè togail, thèid am faidhle tùsail a dhèanadh leth-bhreac mar `public/favicon.svg`, agus thèid `favicon.ico`, PNG agus clàr-aplacaidean a chruthachadh. Leughaidh brabhsair ìomhaigh an taba bho `/favicon.ico`.
- Bidh frithealaiche leasachaidh a' coimhead airson faidhlichean tùsail na h-ìomhaigh-sluaigh. Nuair a thèid an sàbhaladh, thèid na h-ìomhaighean ath-ghineadh gu fèin-obrachail agus cuiridh e fios don duilleag gus a ùrachadh. Mura h-urrainnear an SVG a mhìneachadh an-dràsta, cumaidh e an dreach roimhe agus cumaidh e air ùrachadh nuair a thèid a cheartachadh.
- Tha an clàr-aplacaidean a' toirt seachad ìomhaighean follaiseach agus ìomhaighean a ghabhas gearradh aig 192 agus 512 piksail fa leth. Cleachdaidh na h-ìomhaighean a ghabhas gearradh agus ìomhaigh Apple airson sgrìn-sùil `favicon.bg` mar dath-cùl. Tha `favicon.pad` a' riochdachadh an fhalamhachd aon-taobh air chanvas 64 aonad, agus 's e 12 am bun-bheachd. Feumaidh na h-ìomhaighean a ghabhas gearradh co-dhiù 14 aonad de fhalamhachd a bhith aca, gus dèanamh cinnteach gu bheil ceithir oiseanan an dealbh cheàrnaich taobh a-staigh na [raoin-sàbhailteachd chruinn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Cuir a-steach faidhlichean tùsail nan ìomhaighean-sluaigh, suidheachadh an làraich agus na faidhlichean fosgailte a chaidh a chumail le làimh. Chan fheumar na h-ìomhaighean-sluaigh agus an clàr-aplacaidean a thèid a chruthachadh gu fèin-obrachail fo `public/` a chur a-steach; faic `.gitignore` aig bun-earrann a' phròiseict airson ainmean nan faidhlichean.
- Cruthaichidh a' chiad ruith `robots.txt` a tha a dhìth, agus thèid atharrachaidhean làimhe a chumail às dèidh sin. Ma thèid an t-ainm-earrann atharrachadh, dèan cinnteach gun tèid seòladh an mapa-làraich ann a ùrachadh aig an aon àm.
- Faodar faidhle dearbhaidh ainm-earrann a chur fo `public/`. Thèid am mapa-làraich agus RSS a chruthachadh a rèir nan slighean, agus chan fheumar an cumail suas le làimh.

## Tasglaidhean cuideachail

Nuair a thèid a thoirt a-steach a rèir slighe, thèid na h-eadar-aghaidhean cuideachail togail a leanas a nochdadh cuideachd:

- `confLoad(options)` ann am `@webc.site/site/conf.js`: gabhaidh e `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` agus `importmap` mar pharamadairean, agus tilleas e suidheachadh an làraich a chaidh a cho-chothromachadh.
- Tha an tasgadh bunaiteach ann am `@webc.site/site/dev.js` na ghnìomh airson frithealaiche leasachaidh a chur air bhog; gabhaidh e `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port` agus `host` mar pharamadairean.
- `routeScan(conf)` ann am `@webc.site/site/route.js`: tilleas e `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` ann am `@webc.site/site/public.js`: dèanaidh e leth-bhreac de na faidhlichean fosgailte agus togaidh e Service Worker; `faviconWatch(conf, cache_dir, reload)`: coimheadaidh e airson faidhlichean tùsail na h-ìomhaigh-sluaigh.
- `historyRead(csv_path)` ann am `@webc.site/site/history.js`: leughaidh e eachdraidh nan duilleagan; `historySync(csv_path, item_li, cwd, now_iso?)`: measgaichidh agus sgrìobhaidh e an eachdraidh.
- Tha [an uidheam-lìn](https://www.npmjs.com/package/@webc.site/cli) air a chur air dòigh le cùl-ghnìomhan airson eadar-theangachadh agus foillseachadh cho-phàirtean.
