# Eadar-aghaidh togail làrach

Tilg tagraidean Markdown agus seallaidhean co-phàirtean mar shàithean staitigeach iomga no mar sheirbheisean air loidhne. Bheir làraich air loidhne duilleagan ro-ghnàthaichte, co-phàirtean eadar-ghnàthach a luchdaichear air fàilte, innleachd tagraidh a lughdaich do mheòrachan, agus mapa-làraich thasgais.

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
- `setUiDir(dir)` seòlaidh fo-tharsainn co-phàirtean, le `ui` mar làithreach.
- Sònraichidh `setFromLang(lang)` an cànan tùsail; ma thèid a fhàgail às, cleachd `from` no `zh` bhon rèiteachadh.
- Safaidh `setMode(mode)` am modh `page`, `app` no `s3`; `page` mar bhun-bheachd.
- `setOut(dir)` a' stèidheachadh àite bunait tasgaidh airson `page` agus `app`. Aig àm togail, sgrìobhaidh e gu fo-àite eadar-amais naonaid, agus chan eil e a' cur an àite `<out>/<mode>` gu ruige 's a dh'fhuiling na duilleagan, na stuthan is na paca co-phàirtean. Air an t-atharrachadh còmhla ri na fo-àiteachan stuth onarraidh; ma dh'fhailligeadh an t-atharrachadh, thilg air ais. Cha chruthaich S3 modh no cha ghlan e an t-àite a-mach.
- Sònraichidh `setCacheDir(dir)` am bun-fhiosrachadh tasgaidh; `.cache/webc-site` mar bhun-bheachd.
- Suidhichidh `setImportmap(enable = true)` a bheil mapadh in-imrich bhon rèiteachadh air a chleachdadh; air a chur air bhog mar bhun-bheachd.
- Suidhichidh `setExtensionless(enable)` a bheil sufixean goireasan stèidhichte air an leigeil seachad; ma thèid a fhàgail às, cleachd an luach bhon rèiteachadh. Thèid iad a leigeil seachad mar bhun-bheachd ann am modh `s3`.
- `setTran(enable)` a tha a' smachd a chur air an eileamaid a gheirmean gairm air ais eadar-theangaich ro an togail. Leigidh modh S3 eadar-theangachadh gu àbhaisteach; tha modhan eile a' leughadh `tran` san rèiteachadh.
- `setWriteHistory(enable = true)` a tha a' smachd a chur air an eileamaid a sgrìobhadh eachdraidh nan duilleag. Tha modh S3 a' leughadh eachdraidh a-mhàin a-hàithde.

### Goireasan stèidhichte

- `setCdnOut(dir)` a tha a' stèidheadh an t-àrainn a-mach do stuthan togail ionadail.
- Suidhichidh `setCdnPrefix(prefix)` ro-làmh airson seòlaidhean goireasan; cuiridh e slais mu dheireadh ris ma tha feum air.
- Suidhichidh `setSuffix(suffix)` sufix coitcheann; cuiridh `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` agus `setBinSuffix` an roghainn fa leth thairis air na seòrsaichean goireas corespondach.
- `setEmit(emit)` a tha a' dèanamh sgrìobhadh pearsanta do stuthan stèidheachd. Gabhaidh an gairm air ais `(buf, kind, ext, hash)` agus tillidh i eancha stuth. Feumaidh eancha Markdown an eararrach `.md` a chumail.
- `setS3Hooks(false)` leigeas an sgaoileadair bhon taobh a-muigh smachd a ghabhail air an dà sheata de nithean agus seachain e na h-ais-tharraingean sgaoilidh sa chonfigaradh.
- `setConcurrency(n = 16)` cuingealaicheas àireamh nan tinn aig an aon àm air ais-tharraingean sgrìobhaidh ghoireasan gnàthaichte. Thèid sgrìobhaidhean cuimhne agus diosg stèidhichte a chur an gnìomh gu dìreach.

### Ro-shealladh agus atharrachaidhean

- Suidhichidh `setPreview(enable)` seirbheis ro-sheallaidh ionadail às dèidh an togail.
- Suidhichidh `setHost(host)` agus `setPort(port)` seòladh agus port èisteachd an ro-sheallaidh; ma thèid iad a fhàgail às, cleachd `preview.host` agus `preview.port` bhon rèiteachadh.
- Suidhichidh `setTranslate(translate)` gnìomh eadar-theangachaidh. Nuair a thèid eadar-theangachadh a chur air bhog, thèid `translate(conf)` a ghairm mus tèid togail.
- `setPublish(publish)` a' clàradh gnìomh foillseachaidh co-phàirtean. Chan eil e a' gairm `publish(conf, comp_li, version, dict_map)` ach a-mhàin nuair a tha sealladh co-phàirtean fosgailte air `page` agus nuair a tha co-phàirt oifigeil ann. Sgrìobh a-steach `conf.out_dir` an tasgc seo. Bheir `dict_map` faclairean dearbhichte gu fo-àite gach co-phàirt.

## Foillsich air an taobh a-muigh

Importaich `release` bho `@webc.site/site`. Cleachd `const [url, compile] = release(cwd)` gus seòladh an làin a leughadh, agus an dèidh a mheasgadhladh ris an raon stuthan, gairm `await compile(cdn_prefix, progress)`. Gabhaidh an `progress` roghnach ainmean ìrean is àireamhan.

Comh-shaocaidh an dà cheum an leughadh aonair de `site.nt`. Thilgear `[assets, pages, lang_li]` air ais leis an tógalaiche, agus tha an neach-gairm freagairteach airson a chur suas, a' dol seachad air a' cho-ghairm foillseachaidh an làin.

## Toradh togail

Comh-shaocaidh slighean, taisbeanaidhean is faidsearan an sgop foillseachaidh. Sganaicheas an t-àite taisbeanaidh bho chom-pàirtean for-mhalach is bràighe an làin; tha àitean gnothaich a' cruinneachadh com-pàirtean ach le iomraidhean làin. Nì iomradh dìreach no eileach air draughtan aithisg air an t-seant-ghabhail. Ath-chleachdaidh toradh taobh-frithealla is sgaoileadh com-pàirtean a' phrìomh-chairt aonair de fhaidsearan. Tha toglaichean ginealachd a' toirt a' chòd-gineimh air an aonadair dìreach, leughadh sgeatais is stoidhle bhon chraiceall ghabhail an aonaid. Sgrìobhaidh am freisteal-leasachaidh is `webc gen` gu `site/.gen` a-mhàin.

Comh-shaocaidh `page` is `s3` an sruth ginealachd airson deilbhichean, faidhlichean statagach is sgrioptean clàr taobh-frithealla. Sgrùdaichear faidhlichean statagach is stoidhle ann an rèiteachadh còmhla; nì ceanglaichean-samhla a' bhruidhinn gu ginealachd-draught a' togradh a stad. Tha toglaichean diosg a' lìonadh faidhlichean statagach plèin dìreach; sgrìobhaidh deilbhichean a chaidh an dèanamh gu pasgan a' bhan-làir a-mhàin. Cleachdaidh pacaid com-pàirtean `page` an liosta-luchdadh ann an cuimhne agus na faidhlichean dìreach. Chan dèan àitean gnothaich plèin pasganan com-pàirtean no bràighean taisbeanaidh. Sreathachaidh `app` dàta duilleag airson gach cànan, agus an uairsin a' sgrìobhadh an dàta mar pharamaidean a-steach don sgriopt dheth-lìn an dèidh aonadachd, a' seachnadh an aonadair a' parsachadh dàta duilleag an làin gu lèir.

Thillidh `await job.build()` geàrr-chunntas air an togail seo:

- `mode`: am modh togail làithreach.
- Tha `page` agus `app` a' till `out_dir` agus `cdn_out_dir`.
- Thilgeas modh S3 air ais `s3: [assets, pages]`. Tha iad a' freagairt ri raon stuthan neo-eisimeileach agus an t-àite prìomha, a' chur ris, air an stòradh mar eucenean nì le `[Buffer, seòrsa MIME, slàn-dhealbh?]`. Tha an neach-sgrìobhaidh ginealachd taomh a' toirt slàn-dhealbh dha neach-foillseachaidh ath-chleachdadh; tha dealbhan toraidh sgrìobhaidh duilleag is càraid air an obrachadh le neach-foillseachaidh. Is e `index.html` an t-eucan aig an dachaigh; tha eucanan dachaigh càis is sgrìobhainn coltach ri `zh`, `zh/doc/dev`, seòrsa `text/html; charset=utf-8`.
- `comp_li`: liosta de ainmean nam co-phàirtean a chaidh a ghabhail a-steach don togail.
- `lang_li`: liosta nan cànan air an làrach seo, stèidhichte ann an òrd clàr-làir nan cànan.
- `route_li`: liosta de shlighean a-mach nan duilleag, gun ro-làmh cànanach.
- `lang_hash_li`: liosta de hashaichean goireasan `[i18n_hash, data_hash]` airson gach cànan.
- Is e `cdn_prefix` ro-ràdh seòladh stuth a tha a' freumhachadh scriptean, dàta, faclairean is cruthan-litreach.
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

- `url` is e seòladh bun na làraich; thathar a’ cleachdadh `name` agus `author` airson mheadhan-fiosrachadh nan duilleag.
- `from` seòlaidh an cànan tùs. Lorgaidh an togadair duilleagan bhon fhos sa chànain sin, a' leughadh stàit sgaoilidh agus a' clàradh ùine atharrachaidh an eug-tùs.
- Sònraichidh `lang.default` an cànan a thathar a' cleachdadh nuair nach eil cànan freagarrach aig an neach-cuairte; tha `en` mar an roghainn àbhaisteach, agus feumaidh e a bhith ann an liosta chànanan an làraich. Nuair a chuirear a-steach dhuilleag gun ro-raghainn chànan, freagair an roghainn a chaidh a shàbhaladh an toiseach, an uair sin cànan a' bhrausair, agus mu dheireadh `lang.default`.
- Sònraichidh `lang.order`, a rèir òrdugh na liosta, na càcanan a thèid an cur aig a' mhullach. Chuireas an eisimplear gu h-àrd Beurla is Sìneach shimplichte aig a' mhullach; chan fhaodar cànan a sònrachadh ach aon uair, agus thèid càcanan a chaidh a dhì-cheangal a leum thar.
- Thèid na càcanan eile a rèiteach a rèir an òrduigh a-staigh, agus thèid càcanan gnàthaichte a chur mu dheireadh a rèir a' chòd. Nuair a thathar `lang.order` a' falbh, cumaidh gach cànan ris an òrdugh a-staigh. Gineidh an neach-togail `LANG_LI` air a rèiteach gu dìreach; chan eil an rèiteachadh a' cur atharrachadh air `lang.default`.
- `out` seòlaidh an fo-tharsainn freumh a' chur a-mach.
- `li` Rèitheadh nan ceanglaichean taobh a-muigh san bhàr àrd a rèir an òrduigh sgrìobhaidh. Bu chòir ainmean nan iuchraichean tòiseachadh le litir bhig, agus faodaidh iad litrichean beaga, àireamhan, crìochan agus fo-sgriobtaichean a ghabhail a-steach; freagair iad ri ainmean clas nan deilbhichean ann an [LinkMenu](https://webc.site/zh/ui/LinkMenu). Bu chòir don luach a bhith na seòladh HTTP no HTTPS iomlan. Ma thèid a fhàgail falamh, thèid an t-ionad a chur à sealladh; ma tha dìreach aon earrann ann, fosglaidh an ceangal sa bhad.
- Tha foillseanan, faclair, aontan agus eachdraidh ann an `pug/`, `i18n/`, `entry/`, `history.csv` fon tarsainn-làraich.
- `doc_comp` a’ sònraich na co-phàirtean a thathar a’ cleachdadh airson sgrìobhainnean Markdown; `Code`, `H1`, `Md` agus `O` mar bhun-bheachd.
- `css` is e liosta de stoidhlichean coitcheann; thèid a leigeil seachad ann am modh `app`.
- `math.font` 's e clàr-stoidhle nan fònt-lìogan a thèid a luchdadh airson duilleagan le foirmlean, agus bidh `md` a' smachdachadh àrd-ùrlar bunaiteach nan ceanglaichean sgrìobhainn, an cnap-bhùird agus nan dealbhan, agus giùlan uinneagan ùra airson ceanglaichean taobh a-muigh.
- Bidh `favicon` a' smachdachadh an fhaidhle tùsail airson ìomhaigh-sluaigh an làraich, a dath-cùil, a fhalamhachd, a ainm agus a phrìomh dhathan; chan eil ìomhaigh-sluaigh gan cruthachadh ann am modh `app`.
- 's iad `preview.host` agus `preview.port` luachan bunaiteach seirbheis ro-sheallaidh.
- Mar àbhaist, thathar a' cleachdadh `pug/404.pug` is `view/http404.js` a-staigh gus duilleag 404 a reandarachadh; faodar iad a chur thar sa `site/pug/404.pug` no `site/view/http404.js` ionadail, no faodar an dùnadh le `not_found: false` air `site.nt`.

### Suidheachadh agus foillseachadh an amais

Tha roinnean `page`, `app` is `s3` a' còmhdach cunntasair a' mhodha a leanas gu sònraichte; ann am pasgan an làraich, tha `publish.js` a' tasgadh gu leithid earrach `{ page, app, s3 }`, air a aonachadh ris an cunntasair spòrsail a leanas.

- Bidh `prefix` a' suidheachadh ro-làimh-chiùis seòlaidhean goireasan stèidhichte; 's e `/a/` am bun-bheachd airson `page`, agus feumar `s3` a shuidheachadh gu seòladh air tùs eadar-dhealaichte bhon làrach.
- Tha `cdn_out` a' stèidheadh an t-àrainn stuthan ionadail, airson toradh ionadail a-mhàin. Tha `suffix` a' stèidheadh eararrach stuthan. Chumaidh Markdown an eararrach `.md` a-hàithde.
- Bidh `extensionless` a' dearbhadh an tèid iar-fhacalan nan goireasan a fhàgail às.
- Bidh `importmap` a' suidheachadh mapadh eisimeileachdan taobh a-muigh. Feumaidh ainmean agus seòlaidhean an dà chuid a bhith a' crìochnachadh le `/`, no feumaidh nach eil gin dhiubh a' crìochnachadh le `/`. Ann am modh `app`, feumar na h-eisimeileachdan uile a phasgadh ro làimh; chan fhaodar mapadh in-imrich a chumail.
- Ann am `publish.js`, cuir an `s3.publish(assets, pages)` an còmhnaidh. Cruinnichidh an togairiche an liosta iomlan anns a' chuimhne agus feuchaidh e gus an tèid ais-tharraingean sgaoilidh a chrìochnachadh. Anns an dà sheata de nithean, 's e slighean na iuchraichean agus `[Buffer, seòrsa MIME]` na luachan. Mura tèid ais-tharraingean a chur an còmhnaidh, cha tèid ach an togail a dhèanamh.
- Gineas S3 HTML agus niostaich e a rèir chànan. Sgrìobhar ceanglaichean ioma-chànanach don t-siostam-mapa-lìn.
- Mainteanntar an grafaig air an sgrìn toiseach ann an [wait.svg](../../src/svg/wait.svg). Nuair a nìthear an cruthachadh, chan eil ach aon lethbhreac den SVG air a ghabhail a-steach, agus tha `.W:before` agus `.W:after` a' roinn an aon seòladh `data:` – chan eil feum air tagraddh ìomhaighean a bharrachd. Tha dà fhàinne a' cuartachadh aig astaran eadar-dhealaichte, a' toirt faireachaidh sruthaidh don uachdar a-staigh. Ma mhodhaichear an grafaig, atharraichidh e gach HTML a thathas a' cleachdadh.
- Tha a' phuing-tòiseach seasmhach `/B.js` a' clàradh mapa import an toiseach, an uair sin a' luchdachadh staillean agus sgriobhteannan moduilean ann an aon àm. Nuair a bhios gach tagraddh crìochnaichte, thèid an clas `W` a thoirt air falbh bho `body`. Nuair a thathas an siostan air a shuidheachadh gus lùghdachadh air buaidh ghlùis, bidh an grafaig seasmhach; nuair a thathas sgriobhteannan air an cur dheth, thèir an teacsa staitigeach a shealltainn gu dìreach.
- Aig àm foillseachaidh, suidhich `Content-Type` a-rèir seòrsa an nì. Èistich na goireasan le hash ann an toiseach. Nuair a bhios tu a' ceangal airson a' chiad uair, sgrìobh `B.js` ann an toiseach, an uairsin na duilleagan àbhaisteach agus an duilleag-dhachaigh. Ann an foillseachaidhean nas fhaide air adhart, atharraich `B.js` an dèidh na duilleige-dhachaigh. Suidhich `Cache-Control: no-store` air `/B.js`, agus leig le CDN agus an neach-obrach seirbheise a bhith a' leum thairis air a' chùtaig.
- `webc site s3 --preview` solaraicheas duilleagan agus goireasan stèidhichte dìreach bhon chuimhne, a' seachnadh ais-tharraingean sgaoilidh. Ach a-mhàin airson slighe a' bhun, ath-stiùirear seòlaidhean aig a bheil slais aig an deireadh le 301 gu seòlaidhean gun slais aig an deireadh, agus cumaidh iad paramadairean iarrtair.

### Seòladh agus slighean

Airson gluasad taobh a-staigh làrach, thathar a' dearbhadh an bhar-taice a tha a dhìth a rèir na slighe, agus thathar a' leughadh a' phrìomh theacsa agus a' bhar-taice còmhla. Co-roinnear iarrtasan a tha air an rathad eadar am bàr-taice is an lorgadh aig an aon sheòladh; cha tèid an t-iarrtas a chur dheth gus am bi an neach-leughaidh mu dheireadh air falbh. Bidh aplacaidean far-loidhne a' leughadh dàta in-leabaithe gu dìreach.

Tha `nav` is `route` a' cleachdadh slighe an t-suim `out` mar iuchraich; bidh aithisgean ann an `nav` a' nochdadh anns a' bhàrr-uachdarach ann an òrdugh an sgrìobhadh, agus bidh an cuimseachadh air solais a' gabhail ro-ràdh staitigeach `out` (m.e. bidh `doc/{path}` a' freagairt `doc` is `doc/*`). Feumaidh aithisgean `nav` le àiteachan-fhalach `href` a mhìneachadh gu soilleir (m.e. `href: doc`).

Tha na raointean a leanas taic ri gach aonad:

- `i18n`: air a chleachdadh le `nav` a-mhàin, iuchraich eadar-atharrachaidh, co-chosnailte le `out`.
- `href`: air a chleachdadh le `nav` a-mhàin, targaid slighe-tar-gnàthaich an fhosgail, co-chosnailte le `out`.
- `src`: teablaid failean-fònaireachd, a' cur ris `{lang}`, `{name}` is `{path}`. Nuair a thèid a leigeil seachad, thathar a' gabhail ris gur duilleag-chruth-ghaol a th' ann le suim a-mhàin.
- `view`: ainm an t-seallaidh a thèid a theannadh; 's e `doc` am bun-bheachd.
- `ignore`: liosta de dh'ainmean faidhle no shlighean choimeasach a thèid a leigeil seachad.
- `rss`: nuair a thèid a shuidheachadh air `true`, thèid RSS bunaiteach a chur ris; faodar ainm seanaile a chur an àite cuideachd.
- `back`: targaid air a dh'fhàgail, a' toirt a-steach `out`, iuchraich eadar-atharrachaidh `i18n` is `mode` (`all` no `mob`).
- `href_base`, `dir_base` agus `img_base`: a' sàrachadh àrd-ùrlar bunaiteach nan ceanglaichean sgrìobhainn, an cnap-bhùird agus nan dealbhan.
- `ext_blank`: a' sàrachadh a bheil ceanglaichean taobh a-muigh gan fosgladh ann an uinneag ùr.

Bidh slighean-dhòimhinn nan dusan a' cleachdadh `doc/{path}` is `href: doc` gu aon-nos:

- Bidh `README.md` a' cur a-steach do shlighean nan fo-thaighean (bidh `README.md` an fhreumh a' toirt a-mach `doc`, bidh fo-chomharragaire `<dir>/README.md` a' toirt a-mach `doc/<dir>`).
- Ma tha làrach a' mìneachadh slighe `doc/*` a' toirt a-steach `{lang}`, feumaidh òrdugh neamh-fhalach a' bhàrr-taobh a mhìneachadh ann an `<doc_root>/index.nt` (a' cur ris liosta chòmhnard no mapadh-innse, faodaidh aithisgean an cùl-earrann `.md` a leigeil seachad). Ma tha e a dhìth no falach, thèid an togail a stad sa bhad.
- Nuair a leigeas `index.nt` le `README`, bidh duilleag-dhùsaidh `doc` fhathast seasmhach aig an toiseach; bidh duilleagan nach eil air an liostadh a chur ris aig an deireadh ann an òrdugh alfabaid slighe.
- Ma tha `name.md` ann an fo-thaigh a' toirt a-steach aon tiotal-Ìre-1 a-mhàin (`# Tiotal`) an dèidh frontmatter a ghoid, bidh e a' toirt label buidhne an fhònaireachd agus chan eil e a' cruthachadh duilleag-dhealaichte; nuair a tha eadar-atharrachadh a dhìth, thèid tiotal a' chàinbh-fhòns a chleachdadh. Bidh `name.md` le earrann-prìomh fhathast a' toirt aire mar dhuilleag-àbhaisteach.

Tha duilleagan air an rèiteachadh gu seasmhach a rèir slighe toraidh; airson an aon toraidh, chan eil ach a' chiad thùs a' mhasaich air fhaghad.

- Aig àm foillseachaidh, bheir `publish: false` aig ceann a' phuing tùsa slighe, co-phàirt, faclaire is innleachd ioma-chànan co-fhreagarrach a-mach. Ma bheir co-phàirt poblach no a shealladh iarrtas air draught gu dìreach no gu ne-dhìreach, liostaidh an togailiche a' cheanglaiche eisimeilteachd is stad e.
- Nuair a tha tar-eadar-theangachadh duilleag foillsichte a dhìth, falamh, no air a chomharrachadh gu sònraichte mar dhraught, gluaisidh an togailiche mearachdan is bheir e an t-àite foillseachaidh tùsa air dòigh. Cùm faclaire gun fhacal a' cur às do fhoillseachadh cuideachd.
- Mhodh leasachaidh (`webc dev`): tha duilleagan is cothroman air an comharrachadh mar `publish: false` a' nochdadh tuairisgeul, prìomh-thext is demo fhathast, agus tha tag "gun fhoillseachadh" air a chur air cairtean is tiotalan, ach chan eil iad ann an `llms.txt`, `sitemap.xml` no RSS. Chan eil eadar-theangachaidhean a dhìth a' bacadh brùidh chànanan a tha ann mar-thà; nuair a thathar a' tadhal air slighean-cànain de dhòighean no blog nach eil air an eadar-theangachadh, thillear 404.

## Innleachd iomga

Ann an `site.nt`, suidhich `url` gu seòladh iomlan an làraich fhoillsichte, mar eisimpleir `https://webc.site`. Bidh `page` agus `s3` le chèile a' foillseachadh clàr-innse cànanach agus mapa an làraich air a' phrìomh làrach. Cleachdaidh an frithealaiche leasachaidh slighe `page`. Cha toir aplacaid far-loidhne a-mach ach `index.html` agus `app.js`.

- Lìstear `/llms.txt` aontan innleachd a rèir cànan, le cànan tadhaill làithreach aig a' chiad àite.
- Lìstear `/zh/llms.txt` le tagraidean, blogaichean agus co-phàirtean air an roinn, le tiotalan, geàrr-chunntasan agus seòladaichean Markdown. Airson cànanan eile, cuir an còd cànan iomchaid ann an àite `zh`.
- `sitemap.xml` an innleachd choitcheann a chaidh a chur a-steach do lorgairean. Tha gach cànan a' tòiseachadh bho fhaidhle mar `zh/sitemap.xml.gz`, agus nuair a dh'fhasas e thar 50,000 seòl no 50 MiB às deidh dhì-ghnàthachadh, leanar le sgaothan mar `sitemap-2.xml.gz`. Aig an ùine cur-a-stàil, cuiridh tu am faidhle gzip mar as urrainn, gus an sgaothadh eile a sheachnadh.
- Bheir gach clàr-mapa làraich a-steach seòladh àbhaisteach duilleig-lìn a-mhàin; liostaicheas e na h-eadar-theangaidhean ri fhaighinn agus `x-default` a bheir gu `lang.default`. Nuair a tha eachdraidh aig an tùs, sgrìobhaidh e `lastmod`. Gun clàr atharrachaidh eadar-dhealaichte aig na h-eadar-theangaidhean, thèid an raon sin a shàbhaladh.

### Prìomh-theacsa Markdown

Cha tèid prìomh-theacsa a-mach ach airson duilleagan aig a bheil faidhle tùsail. Thèid am mion-fhiosrachadh ceann-uidhe a thoirt air falbh rè togail, agus ath-chleachdaidh faidhleachan an stòrais agus dealbhan bun-shlighe `md`.

- Bidh `page` a' toirt seachad faidhleachan mar `/zh/index.md` agus `/zh/doc/dev.md` gu dìreach. Faodar ceanglaichean eadar-aonaidh a dhèanamh eadar prìomh-theacsaichean tro na slighean seo.
- Ann am modh S3, cuirtear an t-usbhaidh ann an co-chruinneachadh nan goireasan leis an iuchair `<hash>.md` agus an seòrsa `text/markdown; charset=utf-8`. Mìnichidh an togairiche seòladh an usbhaidh an toiseach, agus an uair sin gineas e duilleagan agus clàr-innse a bheir iomradh air an seòladh sin.
- Ann am modh `s3`, bidh ceanglaichean eadar-dhualachan sa phrìomh-theacsa a' stiùireadh gu duilleagan-lìn a' chànan co-fhreagarraich, gus nach bi ainmean faidhle dà sgrìobhainn an urra ri chèile. Bidh an duilleag-lìn a' toirt seachad seòladh Markdown an tionndaidh làithreach.

Tha an t-sgrìn toiseachaidh agus an t-seòladh nas fhaide air adhart a' co-roinn obaichean luchdachaidh moduilean a rèir àireamh an t-seallaidh. Nuair a thèid artaigil atharrachadh, thathar a' cleachdadh a-rithist còd seallaidh air a luchdachadh, agus tha susbaint an duilleig agus stàit na crochaidh fhathast fo stiùir an duilleig làithreach. Às dèidh dreach aillibh, bidh an ath-shèladh a' cur an iarraidh air am moduil a-rithist.

Bheir leibhseal an t-innleachd-làraich tro `rel="describedby"`, agus bheir `rel="alternate" type="text/markdown"` am prìomh-thext. Nuair a dh'atharraichear duilleag no cànan, ùr-ghnàthaichear seòl staitigeach, ceanglaichean eadar chànanan, geàrr-chunntasan roinneachaidh agus dàta structar air an aon àite. Canar `noindex` ri duilleagan 404.

Seòlaidhean foirm: [moladh llms.txt](https://llmstxt.org/), [co-dhàimh mapa-làraich](https://www.sitemaps.org/protocol.html) agus [deuchainn Google air leibhsealan iomga](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Faidhlichean fosgailte

Tha `public/` ann an àrainn bhonn a' phròiseict a' freagairt ris an slighe bhonn den làrach. Ann an leasachadh, bidh Rsbuild a' toirt seachad faidhlichean, copaidh `page` iad don àrainn a-mach, is leughaidh modh S3 iad a-steach don chothrom nì a' chàirde as motha. Chan eil na faidhlichean sin aig aplacaidean far-loidhne.

- Tha ìomhaig a' chiad dhuilleig a' leughadh `logo.svg` ann an àrainn an làraich. Nì togail ionadail copaidh den fhaidhle tùsail mar `public/favicon.svg`. Cruthaichidh modh S3 nì den ainm sin anns a' chumhachd. Ginidh an dà mhodh `favicon.ico`, PNG is clàr-làimhe aplacaid. Tha a' bhrabhsair a' leughadh ìomhaig an taba bho `/favicon.ico`.
- Nuair a bhios frithealaiche leasachaidh a' sgrùdadh slighean, cha leugh e ach an teacsa tùsail; cha leugh e eadar-theangachadh sa chànan iomchaidh ach nuair a thèid duilleag, pasgan no innleacs a ruigsinn. Tha an t-eadar-theangachadh agus an toradh a tha a dhìth air an tasgadan gus an ath sgrùdadh. Thèid eadar-theangachaidhean nan duilleagan uile a sgrùdadh fhathast ron fhoillseachadh.
- Tha an frithealaiche leasachaidh a' cur còmhla sàbhalaidean ann am ùine ghoirid ann an fo-thàththan an t-suidhe, na co-phàirtean agus na leudachaidhean gu aon sganadh. Bidh sganadan a' ruith ann an òrdugh, agus às dèidh soirbheachais, bidh an slighe a' tionndadh. Nuair a tha mearachd anns an suidheachadh, chumaidh e an duilleig làithreach; ceartaich, sàbhail a-rithist, agus bidh e a' feuchainn a-rithist.
- Bidh frithealaiche leasachaidh a' coimhead airson faidhlichean tùsail na h-ìomhaigh-sluaigh. Nuair a thèid an sàbhaladh, thèid na h-ìomhaighean ath-ghineadh gu fèin-obrachail agus cuiridh e fios don duilleag gus a ùrachadh. Mura h-urrainnear an SVG a mhìneachadh an-dràsta, cumaidh e an dreach roimhe agus cumaidh e air ùrachadh nuair a thèid a cheartachadh.
- Tha an clàr-aplacaidean a' toirt seachad ìomhaighean follaiseach agus ìomhaighean a ghabhas gearradh aig 192 agus 512 piksail fa leth. Cleachdaidh na h-ìomhaighean a ghabhas gearradh agus ìomhaigh Apple airson sgrìn-sùil `favicon.bg` mar dath-cùl. Tha `favicon.pad` a' riochdachadh an fhalamhachd aon-taobh air chanvas 64 aonad, agus 's e 12 am bun-bheachd. Feumaidh na h-ìomhaighean a ghabhas gearradh co-dhiù 14 aonad de fhalamhachd a bhith aca, gus dèanamh cinnteach gu bheil ceithir oiseanan an dealbh cheàrnaich taobh a-staigh na [raoin-sàbhailteachd chruinn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Cuir a-steach faidhlichean tùsail nan ìomhaighean-sluaigh, suidheachadh an làraich agus na faidhlichean fosgailte a chaidh a chumail le làimh. Chan fheumar na h-ìomhaighean-sluaigh agus an clàr-aplacaidean a thèid a chruthachadh gu fèin-obrachail fo `public/` a chur a-steach; faic `.gitignore` aig bun-earrann a' phròiseict airson ainmean nan faidhlichean.
- Cruthaichidh a' chiad ruith `robots.txt` a tha a dhìth, agus thèid atharrachaidhean làimhe a chumail às dèidh sin. Ma thèid an t-ainm-earrann atharrachadh, dèan cinnteach gun tèid seòladh an mapa-làraich ann a ùrachadh aig an aon àm.
- Faodar faidhle dearbhaidh ainm-earrann a chur fo `public/`. Thèid am mapa-làraich agus RSS a chruthachadh a rèir nan slighean, agus chan fheumar an cumail suas le làimh.

## Tasglaidhean cuideachail

Nuair a thèid a thoirt a-steach a rèir slighe, thèid na h-eadar-aghaidhean cuideachail togail a leanas a nochdadh cuideachd:

- `confLoad(options)` aig `@webc.site/site/conf.js`: a' pharamaidhean a chanar `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, a' tilleadh co-chur làraich air a ghnothachadh.
- Tha `@webc.site/site/dev.js` a' toirt a-mach gnìomh tòiseachaidh seirbheiseach leasachaidh mar dhealbh làithreach, le paramaidhean `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- Ann an `@webc.site/site/route.js`, tha `routeScan(conf)` a' tilleadh `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Air duilleagan aig a bheil faidhle tùsail, thathar a' leughadh a' phrìomh theacsa tro `page.source.text(lang)`. Àite far an robh `text.get(lang)` air a ghairm roimhe, thathar a' cleachdadh a' ghnothaigh seo an-dràista; nuair a tha thu a' dearbhadh a bheil eadar-theangachadh ann, coimhead ris an `undefined`.
- Tha [an uidheam-lìn](https://www.npmjs.com/package/@webc.site/cli) air a chur air dòigh le cùl-ghnìomhan airson eadar-theangachadh agus foillseachadh cho-phàirtean.
