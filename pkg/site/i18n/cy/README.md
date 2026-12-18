# Rhyngwyneb adeiladu safle

Yn adeiladu cyfluniad y safle, dogfennau Markdown, arddangosiadau cydrannau ac adnoddau cyhoeddus yn safle sefydlog y gellir ei ddatganoli, gan allbynnu hefyd ynys rhyngweithiol sy'n cael ei llwytho yn ôl y galw, pecynnau iaith, map safle ac eiconau. Mae'n cefnogi tri modd: `page`, `app` a `s3`.

Mewnforiwch `init` o `@webc.site/site` a rhoddwch gyfeiriadur craidd y prosiect iddo. Mae pob galwad i `init(cwd)` yn creu tasg annibynnol. Galwch `setXxx` yn ôl yr angen, yna gweithredwch `await job.build()`. Yn ddiofyn, darllenir `site/site.nt`, a'r modd adeiladu yw `page`. Mae pob dull gosod yn dychwelyd y dasg gyfredol, felly gellir eu cadwyno.

## Defnydd

Daw'r arddangosiad o [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Adeiladu allbynnau tudalennau statig heb gyflawni cyfieithu na chofnodi hanes
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Dulliau'r dasg

### Mewnbwn a modd adeiladu

- Mae `init(cwd = process.cwd())` yn creu tasg adeiladu annibynnol.
- Mae `setConf(path)` yn pennu'r ffeil cyfluniad safle; os caiff ei hepgor, darllenir `site/site.nt`.
- Mae `setSiteDir(dir)` yn pennu cyfeiriadur y safle; y rhagosodiad yw `site`.
- Mae `setUiDir(dir)` yn pennu cyfeiriadur y cydrannau; os caiff ei hepgor, defnyddir `ui_dir` neu `ui` o'r cyfluniad.
- Mae `setFromLang(lang)` yn pennu'r iaith ffynhonnell; os caiff ei hepgor, defnyddir `from` neu `zh` o'r cyfluniad.
- Mae `setMode(mode)` yn dewis `page`, `app` neu `s3`; y rhagosodiad yw `page`.
- Mae `setOut(dir)` yn pennu prif gyfeiriadur yr allbwn; os caiff ei hepgor, defnyddir `out` o'r cyfluniad. Mae'r allbwn gwirioneddol yn `<out>/<mode>`, ac ar gyfer `s3` mae hefyd o dan `www`. Mae'r adeiladu yn glanhau cyfeiriadur allbwn y modd presennol.
- Mae `setCacheDir(dir)` yn pennu prif gyfeiriadur y storfa; y rhagosodiad yw `.cache/webc-site`.
- Mae `setExt(ext)` yn gosod estyniad llwybrau'r tudalennau; y rhagosodiad yw llinyn gwag, ac nid yw modd `app` byth yn ychwanegu estyniad.
- Mae `setImportmap(enable = true)` yn rheoli a ddefnyddir y map mewnforio o'r cyfluniad; mae wedi'i alluogi yn ddiofyn.
- Mae `setExtensionless(enable)` yn rheoli a hepgorir estyniadau'r adnoddau statig; os caiff ei hepgor, defnyddir y gwerth o'r cyfluniad, ac mae `s3` yn hepgor estyniadau yn ddiofyn.
- Mae `setTran(enable)` yn rheoli a elwir y callback cyfieithu cyn yr adeiladu; os caiff ei hepgor, defnyddir `tran` o'r cyfluniad.
- Mae `setWriteHistory(enable = true)` yn rheoli a ysgrifennir hanes y tudalennau; pan gaiff ei ddiffodd, dim ond darllen yr hanes presennol a wneir.

### Adnoddau statig

- Mae `setCdnOut(dir)` yn gosod cyfeiriadur allbwn yr adnoddau.
- Mae `setCdnPrefix(prefix)` yn gosod rhagddodiad cyfeiriad yr adnoddau, gan ychwanegu slaes ar y diwedd os oes angen.
- Mae `setSuffix(suffix)` yn pennu estyniad unffurf; mae `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` yn gwrthwneud y math adnodd cyfatebol yn unigol.
- Mae `setEmit(emit)` yn caniatáu ysgrifennu adnoddau'n bersonol. Mae `emit(buf, kind, ext, hash)` yn derbyn cynnwys yr adnodd, rhif y math, yr estyniad a hash y cynnwys, ac yn dychwelyd allwedd yr adnodd. Os caiff ei hepgor, ysgrifennir i'r cyfeiriadur adnoddau; ym modd `s3`, gelwir `upload(key, buf, mime)` hefyd.
- Mae `setConcurrency(n = 16)` yn gosod nifer yr ysgrifeniadau adnoddau cyfochrog.

### Rhagolwg a chyfnewid

- Mae `setPreview(enable)` yn cychwyn gwasanaeth rhagolwg lleol ar ôl yr adeiladu.
- Mae `setHost(host)` a `setPort(port)` yn pennu cyfeiriad a phorth gwrando'r rhagolwg; os cânt eu hepgor, defnyddir `preview.host` a `preview.port` o'r cyfluniad.
- Mae `setTranslate(translate)` yn cofrestru ffwythiant cyfieithu. Pan fydd cyfieithu wedi'i alluogi, gelwir `translate(conf)` cyn yr adeiladu.
- Mae `setPublish(publish)` yn cofrestru ffwythiant cyhoeddi cydrannau. Ym modd `page`, gelwir `publish(conf, cacheDir, version)`.

## Canlyniad yr adeiladu

Mae `await job.build()` yn dychwelyd crynodeb o'r adeiladu hwn:

- `mode`: y modd adeiladu presennol.
- `out_dir` a `cdn_out_dir`: llwybrau absoliwt prif gyfeiriadur y safle a chyfeiriadur yr adnoddau statig.
- `comp_li`: rhestr o enwau'r cydrannau sy'n cymryd rhan yn yr adeiladu.
- `lang_li`: rhestr yr ieithoedd a adeiladwyd.
- `route_li`: rhestr o lwybrau allbwn y tudalennau, heb y rhagddodiad iaith.
- `lang_hash_li`: rhestr o hashiau adnoddau `[i18n_hash, data_hash]` ar gyfer pob iaith.
- `pfx_li`: pedwar rhagddodiad adnodd `[asset, data, i18n, font]`.
- `font_math_key`: cyfeiriad y ffont mathemategol a ddefnyddir gan dudalennau sy'n cynnwys fformiwlâu; llinyn gwag os nad oes fformiwlâu.
- `emit_cnt` a `dedup_cnt`: nifer yr adnoddau a ysgrifennwyd ac ar ôl dileu dyblygiadau.
- `page_count`: nifer y tudalennau safonol, heb gopïau iaith na thudalennau ailgyfeirio.
- `any_math`: a oes tudalennau sy'n gofyn am lwytho ffont mathemategol.
- `favicon_generated`: a gynhyrchwyd eicon y safle o'r newydd yn yr adeiladu hwn.
- Pan fydd rhagolwg wedi'i alluogi, dychwelir `url` a `server` hefyd; defnyddiwch `server.stop()` i ddiffodd y gwasanaeth.

## Cyfluniad y safle

Daw'r cyfluniad rhagosodedig o `site/site.nt`. Y meysydd sylfaenol:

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

- `url` yw prif gyfeiriad y safle; defnyddir `name` a `author` ar gyfer metawybodaeth y tudalennau.
- Mae `from`, `out`, `ui_dir` a `ext` yn darparu rhagosodiadau'r adeiladu, a gellir eu gwrthwneud gan ddulliau'r dasg.
- Mae `pug`, `view`, `i18n`, `entry`, `history` a `public` yn lleoliadau sy'n gymharol â chyfeiriadur y safle neu gyfeiriadur craidd y prosiect.
- Mae `doc_comp` yn pennu'r cydrannau a ddefnyddir ar gyfer dogfennau Markdown; y rhagosodiadau yw `Code`, `H1`, `Md`, `O`.
- Mae `css` yn rhestr o daflenni arddull byd-eang; mae modd `app` yn ei hanwybyddu.
- Mae `math.font` yn darddfan ffont ar gyfer tudalennau sy'n cynnwys fformwlâu; mae `md` yn rheol cyfeiriadau sylfaenol cysylltiadau dogfen, tablau cynnwys a delweddau, a chynulliant ffenestr newydd ar gyfer dolenni allanol.
- Mae `favicon` yn rheol ffeil ffynhonnell eicon y safle, lliw cefndir, parhau, enw a lliw them; nid yw modd `app` yn cynhyrchu eiconau.
- Mae `preview.host` a `preview.port` yn werthoedd rhagosodedig y gwasanaeth rhagolwg.
- Mae `not_found.view` yn nodi golygfa dudalen 404; pan fo'n cael ei gadael, yn gwirio a yw `pug/404.pug` yn bodoli.

### Sefiriadau targed a chyhoeddi

Mae adranau `page`, `app` a `s3` yn gorffen sefiriadau'r moddau cyfatebol yn unigol; mae'r modiwl JS a sonir gan `publish` yn allforio gwrthrych `{ page, app, s3 }` yn rhagosod, ac yn cael ei gyfuno i sefiriad targed cyfatebol.

- Mae `prefix` yn gosod rhagdyr cyfeiriad adnoddau statig; mae `page` yn rhagosod `/a/`, rhaid gosod `s3` i gyfeiriad o origin gwahanol na'r safle.
- Mae `cdn_out` yn gosod ffolder allbwn adnoddau statig, mae `suffix` yn gosod ôl-ynad adnoddau, mae `ext` yn gosod estyniad llwybr tudalen.
- Mae `extensionless` yn rheoli a chael ôl-ynad adnoddau yn cael eu hepgor.
- Mae `importmap` yn gosod mapio dibynion allanol. Rhaid i enw a chwedl ddiweddu â `/`, neu naill ai na chanu gwnyfai `/`. Rhaid i modd `app` bacio pob dibyniant yn gynhwysol, ni all mapio allforion gael eu cadw.
- Mae `s3.upload` yn derbyn allwedd adnodd, cynwys a math MIME, ar gyfer alio adnoddau statig. Pan fo'n cael ei gadael, yn ysgrifio i ffolder lleol yn unig.

### Llywio a llwythreiddio

Mae `nav` yn diffinio eitemau llywio, mae pob un yn cynnwys `key`, `href` a `match` dewisol. Mae `key` yn cyfateb i allwedd gyfieithiad, mae `href` yn llwybr allbwn tudalen dargodedig, mae `match` yn cael ei ddefnyddio i bennu a yw'r eitem gyfredol yn cael ei amlygu.

Mae `route` yn diffinio ffynhonnell a allbwn tudalen, mae meithrin pob un fel a ganlyn:

- `src`: templ ffeil ffynhonnell, yn cefnog `{lang}`, `{name}` a `{path}`. Pan fo'n cael ei gadael, ystyrir ei bod yn dudalen allbwn yn unig.
- `out`: templ llwybr allbwn, gellir defnyddio'r un lleoliad â `src`.
- `view`: enw golygfa rhender, yn rhagosod `doc`.
- `ignore`: rhestr enwau ffeil neu lwybrau cysyrthol i eu hanwybyddu.
- `rss`: pan fo'n cael ei osod yn `true`, yn cael ei ychwanegu i RSS rhagosodol; gellir hefyd lenwi enw sianel.
- `back`: targed dychwelyd, yn cynnwys `out`, allwedd cyfieithiad `label` a `mode` (`all` neu `mob`).
- `href_base`, `dir_base`, `img_base`: yn gorffen cyfeiriadau sylfaenol cysylltiadau dogfen, tablau cynnwys a delweddau.
- `ext_blank`: yn gorffen a ddylid agor dolenni allanol mewn ffenestr newydd.

Caffir tudalennau Markdown gyda `publish: false` mewn Frontmatter eu hepgor. Caiff tudalennau eu trefnu'n sefydlog yn un â llwybr allbwn; ar gyfer yr un allbwn dim ond y ffynhonnell gyntaf sy'n cyfateb sy'n cael ei chadw.

## Ffeiliau cyhoeddus

Mae `public/` yn gwreiddyn y brosiect yn cyfateb i llwybr gwreiddiol y wefan. Yn ystod datblygu, mae Rsbuild yn darparu ffeiliau yn uniongyrchol; ar gyfer adeiladu `page` a `s3`, caiff eu copïo i ffolder gwreiddiol y safle. Nid yw `app` gwerth yn cynnwys y ffeiliau hyn.

- Mae eicon y safle yn darllen `site/logo.svg` yn rhagosod; gellir defnyddio `favicon.src` i nodi llwybr cysyrthol i ffeil sefiriad y safle. Yn ystod adeiladu, caiff y ffeil ffynhonnell ei chopi'n gywir i `public/favicon.svg`, ac yn cynhyrchu `favicon.ico`, PNG a chlarnod app. Mae porwr yn darllen eicon tab o `/favicon.ico`.
- Mae gweithredydd datblygu yn gwylio ffeil ffynhonnell eicon. Ar ôl cadw, adlewyrchu eicon yn awtomatig ac yn hysbysu i dudalen adnewyddu. Os na ellir dadlwytho'r SVG dros dro, cadw'r fersiwn flaenorol o'r eicon, ac yn parhau i addasu ar ôl cywiro.
- Mae clarnod app yn darparu eiconau tryloyw a eiconau sydd â phosibiliad torri ar gyfer 192 a 512 bicsel yn unigol. Mae eiconau torri ac eiconau cyffwr Apple yn defnyddio `favicon.bg` fel lliw cefndir. Mae `favicon.pad` yn cyfateb i farhau un ochr ar ganfas 64 uned, yn rhagosod 12. Rhaid i eiconau torri chael o leiaf 14, gan sicrhau bod corneli'r patrwm sgwâr hefyd o fewn [arwl ddiogel crwn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Cymer ffeiliau ffynhonnell eicon, sefiriadau safle a ffeiliau cyhoeddus a ddefnyddir â llaw. Nid oes angen cymer eiconau a chlarnodau app a gynhyrchir yn awtomatig o dan `public/`; gwelwch enwau ffeil yn `.gitignore` yn gwreiddyn y brosiect.
- Ar y dechrau cyntaf, caiff `robots.txt` collwng ei greu; caiff newidiadau â llaw eu cadw ar ôl hynny. Pan fo newid y parth, cydweddu adnewyddu cyfeiriad map safle ynddo.
- Gellir gosod ffeiliau dilysuo parth mewn `public/`. Cynhyrchir mapiau safle a RSS yn seiliedig ar lwythreiddio, dim angen eu cynnal â llaw.

## Allforion cynorthwyyol

Pan fo allforio trwy llwybr, caiff y rhyngwynebau adeiladu cynorthwyyol a ganlyn eu datgelu hefyd:

- `confLoad(options)` o `@webc.site/site/conf.js`: mae paramedrau yn cynnwys `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; yn dychwelyd sefiriad safle wedi'i unffurfio.
- Mae `@webc.site/site/dev.js` yn allforio ffwythiant dechrau gweithredydd datblygu yn rhagosod; mae paramedrau yn cynnwys `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` o `@webc.site/site/route.js`: yn dychwelyd `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` o `@webc.site/site/public.js` yn copïo ffeiliau cyhoeddus ac yn adeiladu Gweithredydd Gwasanaeth; `faviconWatch(conf, cache_dir, reload)` yn gwylio ffeil ffynhonnell eicon.
- `historyRead(csv_path)` o `@webc.site/site/history.js` yn darllen hanes tudalen; `historySync(csv_path, item_li, cwd, now_iso?)` yn cyfuno ac yn ysgrifio hanes.
- Mae [offeryn llin gorchymyn](https://www.npmjs.com/package/@webc.site/cli) wedi'i sefydlu gyda galwadais cyfieithiad a chyhoeddi rhan.
