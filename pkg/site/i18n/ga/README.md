# Eangaíl Tógála Suímh

Tógann sé coinbhíocht suímh, doiciméid Markdown, taispeántais chomhpháirte agus acmhainní poiblí mar shuíomh staitici in-íonpháirt, agus aschaíonn sé oileáin idirghníomhaíochta a lódáiltear de réir is gá, pacáistí teanga, léarscáil shuímh agus íomhánna. Tacaítear le trí mhodh: `page`, `app` agus `s3`.

Iompórtáil `init` ó `@webc.site/site`, agus aistrigh eitleán fréamha an tionscain. Cruthaíonn gach `init(cwd)` tasc neamhspleách. Glaoch ar `setXxx` de réir is gá ansin a rith `await job.build()`. Léitear `site/site.nt` mar réamhshocrú, is é `page` an modh tógála. Fillear an tasc reatha ag gach modh socraithe, agus féadfar iad a ghlaoch go sraitheach.

## Úsáid

Taispeáin ó [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Tógáil aschair páighne staitici, gan aistriú ná eachtra-scríobh a dhéanamh
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Modhanna Tasc

### Ionchur agus Modhanna Tógála

- Cruthaíonn `init(cwd = process.cwd())` tasc tógála neamhspleách.
- Sonaíonn `setConf(path)` comhadh coinbhíochta suímh; nuair a fhéadfar é, léitear `site/site.nt`.
- Sonaíonn `setSiteDir(dir)` eitleán suímh, réamhshocrú `site`.
- Sonaíonn `setUiDir(dir)` eitleán comhpháirte; nuair a fhéadfar é, úsáidtear `ui_dir` nó `ui` ón bhcoinbhíocht.
- Sonaíonn `setFromLang(lang)` teanga foinse; nuair a fhéadfar é, úsáidtear `from` nó `zh` ón bhcoinbhíocht.
- Roghnaíonn `setMode(mode)` `page`, `app` nó `s3`, réamhshocrú `page`.
- Sonaíonn `setOut(dir)` eitleán fréamha aschair; nuair a fhéadfar é, úsáidtear `out` ón bhcoinbhíocht. Tá an t-aschar deiridh suite i `<out>/<mode>`, agus tá `s3` suite go breise i `www` faoi. Glanfaidh an tógáil eitleán aschair an mhoide reatha.
- Sonaíonn `setCacheDir(dir)` eitleán fréamha caise, réamhshocrú `.cache/webc-site`.
- Socraíonn `setExt(ext)` leathánach rúta páighne, réamhshocrú sreang bhán; ní chuirtear leathánach ar an bhfolca sa mhodh `app`.
- Rialaíonn `setImportmap(enable = true)` an bhfuil mapáil iompórtála ón bhcoinbhíocht á bpleacht; cinnithe sa réamhshocrú.
- Rialaíonn `setExtensionless(enable)` an bhfuil leathánacha acmhainní staitici á gcur ar falamh; nuair a fhéadfar, úsáidtear luach ón bhcoinbhíocht, agus is í `s3` a chuiríonn ar falamh go réamhshocraithe.
- Rialaíonn `setTran(enable)` an bhfuil ar ais glao aistrithe á ghlaoch roimh an tógáil; nuair a fhéadfar, úsáidtear `tran` ón bhcoinbhíocht.
- Rialaíonn `setWriteHistory(enable = true)` an bhfuil eachtra páighne á scríobh; nuair a dhúnfar, níl ach eachtra atá ann á léamh.

### Acmhainní Staitici

- Socraíonn `setCdnOut(dir)` eitleán aschair acmhainne.
- Socraíonn `setCdnPrefix(prefix)` réamhír seolta acmhainne, agus cuirtear fáinne saire ama ar deireadh an réamhíre.
- Sonaíonn `setSuffix(suffix)` leathánach aonachtach; scoipeáil `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` agus `setBinSuffix` na gcineálacha acmhainne comhfhreagraíocha go neamhspleách.
- Deimhníonn `setEmit(emit)` scriobh saincheaptha acmhainne. Glacann `emit(buf, kind, ext, hash)` bunábhar acmhainne, uimhir chine, leathánach agus heacs ábhair, agus fillear eochair acmhainne. Nuair a fhéadfar é, sgríobhtar go n-eitleán acmhainne, agus glaochfaidh modh `s3` ar `upload(key, buf, mime)` in a bhfolraigh.
- Socraíonn `setConcurrency(n = 16)` líon na n-achrann scríobha ar acmhainní.

### Forghníomhú agus Ar Ais Ghlao

- Tosaíonn `setPreview(enable)` seirbhís forghníomhaithe áitiúil tar éis an tógála.
- Sonaíonn `setHost(host)` agus `setPort(port)` seoladha agus port agusanaithe an fhorgníomhaithe; nuair a fhéadfar, úsáidtear `preview.host` agus `preview.port` ón bhcoinbhíocht.
- Cláraíonn `setTranslate(translate)` feidhm aistrithe. Nuair a bhfuil aistriú cinnithe, glaochfar `translate(conf)` roimh an tógáil.
- Cláraíonn `setPublish(publish)` feidhm fhostail chomhpháirte. I modh `page`, glaochfar `publish(conf, cacheDir, version)`.

## Toradh an Tógála

Fillear achoimre don tógáil seo le `await job.build()`:

- `mode`: modh tógála atá ann anois.
- `out_dir` agus `cdn_out_dir`: slíonna iomlána eitleán fréamha suímh agus eitleán acmhainní staitici.
- `comp_li`: liosta ainmneacha comhpháirte a ghlac páirt sa tógáil.
- `lang_li`: liosta teangail an tógála.
- `route_li`: liosta slí aschair páighne, gan réamhír teanga.
- `lang_hash_li`: liosta heacs acmhainní `[i18n_hash, data_hash]` do gach teanga.
- `pfx_li`: ceithre réamhír acmhainne `[asset, data, i18n, font]`.
- `font_math_key`: seoladha an chlo matamaiticiúil a úsáidtear ar pháighneanna a bhfuil foirmleanna acu; sreang bhán nuair nach bhfuil foirmle ann.
- `emit_cnt` agus `dedup_cnt`: líon na n-acmhainní a sgríoibhítear agus tar éis dhúblú a bhriseadh.
- `page_count`: líon na bpáighneanna caighníúla, gan cóipeanna teanga ná páighneanna aileathraithe.
- `any_math`: an bhfuil páighne ann a theastaíonn cló matamaiticiúil a lódáil.
- `favicon_generated`: an ndéanta íomhá an tsuímh arís sa tógáil seo.
- Nuair a bhfuil forghníomhú cinnithe, fillear `url` agus `server` in aghaidh, agus úsáidtear `server.stop()` chun an tseirbhís a dhúnadh.

## Coinbhíocht Suímh

Tagann an choinbhíocht réamhshocraithe ó `site/site.nt`. Réimsí bunúsacha:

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

- Is é `url` an seoladha fréamh suímh, agus úsáidtear `name` agus `author` le haghaidh eolais meite ar pháighne.
- Soláthraíonn `from`, `out`, `ui_dir` agus `ext` luachanna réamhshocraithe don tógáil, agus is féidir modhanna tasc iad a scoradú.
- Is suíomhanna coibhéiseacha iad `pug`, `view`, `i18n`, `entry`, `history` agus `public` atá inbhéartaithe leis an n-eitleán suímh nó leis an eitleán fréamha tionscain.
- Sonaíonn `doc_comp` comhpháirte a úsáidtear do dháiltí Markdown, réamhshocrú `Code`, `H1`, `Md` agus `O`.
- Is liosta leabhar stíle uilligh é `css`, a dhéanfaidh modh `app` dearmait.
- Is stílchlár foinsí a lódáiltear ar leathanaigh a bhfuil foirmleanna ionntu é `math.font`; rialaíonn `md` naisc doiciméide, an t-innéacs agus seoltaí bunúsacha na n-íomhánna, chomh maith le iompar na bhfuinneacha nua ar naisc sheachtracha.
- Rialaíonn `favicon` comhad foinse an deilbhín suímh, dath an chúlra, an spásán, an t-ainm agus dath an téimhe; ní gineann mód `app` deilbhíní.
- Is luachonacha réamhshocraithe den sheirbhís réamhamhairc iad `preview.host` agus `preview.port`.
- Sonraíonn `not_found.view` radharc an leathanaigh 404; má dhíghlaisteann, scrúdaítear an bhfuil `pug/404.pug` ann.

### Socrú agus foilsíniú sprioc

Slonnann gach roinn de `page`, `app` agus `s3` socrú an mhóid chomhfhreagraigh; léiríonn `publish` modúl JS a easpórtálann réad `{ page, app, s3 }` de réir réamhshocraithe, a mheascann le socrú an sprioc chomhfhreacaigh.

- Socraíonn `prefix` réamhraf seoltaí acmhainní staiticiúla; is é `/a/` an réamhshocrú do `page`, agus caithfidh `s3` a bheith socraithe go seoladh difriúil ó bhunadh an láithreáin.
- Socraíonn `cdn_out` earrán aschuir acmhainní staiticiúla; socraíonn `suffix` iarmhír na n-acmhainní; socraíonn `ext` leathanach slí na leathanaigh.
- Rialaíonn `extensionless` an iarmhír acmhainn a dhán nó a choinnítear.
- Socraíonn `importmap` léarscáil bhracht seachtrach. Caithfidh an t-ainm agus an seoladh a bheith ag críochnú le `/`, nó níor cheart go mbeadh aon cheann acu ag críochnú le `/`. I mód `app`, caithfidh gach bracht a bheith pacáilte roimh ré; ní cheadaítear léarscáil aonairte a choinneáil.
- Glacann `s3.upload` eochair, ábhar agus cineál MIME ar deis le haicmiú acmhainní staiticiúla. Nuair a dhíghlaisteann, scríobhtar go léir do shuíomh áitiúil amháin.

### Treorchomh agus rútaí

Sainíonn `nav` earráidí treorchomh; tá `key`, `href` agus `match` roghnach ag gach aon earráid. Freagraíonn `key` d'eochair aistrithe; is é `href` slí aschuir na leathanaigh sprioc; úsáidtear `match` chun a chinneadh an bhfuil an earráid reatha ardaithe.

Sainíonn `route` foinse agus aschur na leathanach; seo na réimsí ag gach earráid:

- `src`: téimpléad comhaid fhoinse, tacaíonn le `{lang}`, `{name}` agus `{path}`. Má dhíghlaisteann, glactar leis gur leathanach aschur amháin é.
- `out`: téimpléad slí aschuir, is féidir na comharthaigh céanna a úsáid le `src`.
- `view`: ainm an radhairc chomhlachtaithe, `doc` de réir réamhshocraithe.
- `ignore`: liosta d'ainmfhile nó slíthe coibhéiseacha atá le seachaint.
- `rss`: nuair a bhítear á shocrú go `true`, cuirtear leis an RSS réamhshocraithe; is féidir ainm an chainéal a chur isteach freisin.
- `back`: Targéad aisbhualaithe; ábhar `out`, eochair aistrithe `label` agus `mode` (`all` nó `mob`).
- `href_base`, `dir_base`, `img_base`: Foroibrithe seoltaí bhunaithe do naisc doiciméid, do chomhthéacs agus do ghráifigh.
- `ext_blank`: Foroibrithe an bhfuil nasc sheachtrach le oscailt i bhfuinneog nua.

Lascuaítear páipéir Markdown sa Frontmatter a bhfuil `publish: false` acu. Searnaítear páipéartha go cobhsaith de réir cosán aschuir; ní choinnítear ach an chéad fhoinse a oireann don aschur céanna.

## Comhaid phoiblí

Freagrann `public/` ag fréamh an tionscainn le cosán fréamh an láithreáin. Sa timthriall forbartha, soláthraíonn Rsbuild na comhaid go díreach; ag tógáil `page` agus `s3`, cóipeáiltear iad go fréamh an láithreáin. Níl na comhaid seo san `app` as líne.

- Lúnna íomhá an láithreáin ó `site/logo.svg` de ghnáth; is féidir cosán iomráideach i dáiríre le comhchomhtha an láithreáin a shainiú le `favicon.src`. Ag an ngníomh tógála, cóipeáiltear an chomhaid bhunaidh go díreach mar `public/favicon.svg`, agus ginearáltaítear `favicon.ico`, PNG agus litir-líosta an aipe. Lúnna brabhsáil íomhá an taidhleáin ó `/favicon.ico`.
- Faisc an t-áirí freastalaí forbairt na gcomhad íomhá bunaidh. Tar éis sábháil, athghinntear na híomhái go huathoibríneach agus tugtar fógra don pháipéar a athnuachaint. Mura féidir an SVG a pharsáil ar feadh tamaill, coinnítear an leagan roimhe seo den íomhá, agus leanfaidh sé ag nuashnú tar éis ceartaithe.
- Soláhraíonn litir-líosta an aipe íomhái trasnua agus íomhái ghearrtha do 192 agus 512 picteilín. Úsáideann íomhái ghearrtha agus íomhái scátháin Apple `favicon.bg` mar dhath cinn. Ciallaíonn `favicon.pad` fálta aon thaobh ar pháipéar 64 aonad, 12 de ghnáth. Caithfeadh íomhái ghearrtha fálta ar a laghad 14 a bheith acu, chun a chinntiú go mbeidh ceithre chúinne an patrún cearnógta sa [cearnóg slándáil chiorclach](https://www.w3.org/TR/appmanifest/#icon-masks) freisin.
- Seol na comhaid íomhá bunaidh, comhchomhtha an láithreáin agus comhaid phoiblí a chotháintear de láimh. Ní gá íomhái agus litir-líosta a ghinearáltaítear go huathoibríneach faoi `public/` a sheoladh; féach `.gitignore` ag fréamh an tionscainn do ainmneanna comhaid.
- Cruthaítear `robots.txt` in easnamh ar an gcéad tosú, agus coinnítear athruithe lámha ina dhiaidh. Nuair a athraíonn an t-ainm láithre, nuashuigh seoladh léarscáil an láithreáin sa chomhad sin go comhsyncrithe.
- Is féidir comhaid bailíochta dainm láithre a chur i `public/`. Gintear léarscáil an láithreáin agus RSS de réir na rúta; ní gá iad a chothabháil de láimh.

## Easpórtáil chúntach

Nuair a íocsaítear de réir cosáin, nochtar na comhéidreamhanna cúnta tógála seo a leanas freisin:

- `confLoad(options)` i `@webc.site/site/conf.js`: ábhair a áirítear `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; filltear comhchomhtha an láithreáin normalaithe.
- Easpóráiltear feidhm tús an áirí freastalaí forbairt go hábhartha ó `@webc.site/site/dev.js`; ábhair a áirítear `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` i `@webc.site/site/route.js`: filltear `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` i `@webc.site/site/public.js` — cóipeáiltear comhaid phoiblí agus tógear Service Worker; `faviconWatch(conf, cache_dir, reload)` — faisc na gcomhad íomhá bunaidh.
- `historyRead(csv_path)` i `@webc.site/site/history.js` lúnna stair na bpáipéar; `historySync(csv_path, item_li, cwd, now_iso?)` cuimsíonn agus scríobhann stair.
- Tá [uirlis líne ordaithe](https://www.npmjs.com/package/@webc.site/cli) comhchomhtha le gach chomhghaird aistrithe agus foilsithe comhpháirte.
