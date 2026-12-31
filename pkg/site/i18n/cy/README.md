# Rhyngwyneb adeiladu safle

Cyfleur dogfennau Markdown a demostraeau cydrannau i'w adeiladu'n safle statig amlieithog neu'n ap all-lein. Mae'r safle ar-lein yn darparu tudalennau wedi'u rhag-renderio, cydrannau rhyngweithiol a lwythir ar alw, mynegai dogfennau gall modelau eu darllen, a map safle wedi'i gwasgu.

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
- Mae `setUiDir(dir)` yn bennu cyfeiriadur y cydrannau, gyda'r rhagosol o `ui`.
- Mae `setFromLang(lang)` yn pennu'r iaith ffynhonnell; os caiff ei hepgor, defnyddir `from` neu `zh` o'r cyfluniad.
- Mae `setMode(mode)` yn dewis `page`, `app` neu `s3`; y rhagosodiad yw `page`.
- `setOut(dir)` yn gosod y cyfeiriadur craidd allbwn ar gyfer `page` ac `app`. Wrth lunio, mae'n ysgrifennu i gyfeiriadur drosdro ar yr un lefel, ac dim ond ar ôl i dudalennau, adnoddau a phacynnau cydrannau gael eu cwblhau y cyfnewidir `<out>/<mode>`. Mae cyfeiriadur adnoddau annibynnol yn cael ei newid gydag, ac os yw newid yn methu, mae'n cael ei adfer. Nid yw modd S3 yn creu na glirio'r cyfeiriadur allbwn.
- Mae `setCacheDir(dir)` yn pennu prif gyfeiriadur y storfa; y rhagosodiad yw `.cache/webc-site`.
- Mae `setImportmap(enable = true)` yn rheoli a ddefnyddir y map mewnforio o'r cyfluniad; mae wedi'i alluogi yn ddiofyn.
- Mae `setExtensionless(enable)` yn rheoli a hepgorir estyniadau'r adnoddau statig; os caiff ei hepgor, defnyddir y gwerth o'r cyfluniad, ac mae `s3` yn hepgor estyniadau yn ddiofyn.
- Mae `setTran(enable)` yn rheoli a gywyrir ad-dal cyfieithu cyn adeiladu. Mae modd S3 yn sacio cyfieithu fel rhagosod, mae moddion eraill yn darllen `tran` o'r ffurfweddiad.
- Mae `setWriteHistory(enable = true)` yn rheoli a ysgrifennir hanes tudalen. Mae modd S3 bob amser yn darllen hanes yn unig.

### Adnoddau statig

- Mae `setCdnOut(dir)` yn gosod directori allbwr adnoddau adeiladu lleol.
- Mae `setCdnPrefix(prefix)` yn gosod rhagddodiad cyfeiriad yr adnoddau, gan ychwanegu slaes ar y diwedd os oes angen.
- Mae `setSuffix(suffix)` yn pennu estyniad unffurf; mae `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` a `setBinSuffix` yn gwrthwneud y math adnodd cyfatebol yn unigol.
- Mae `setEmit(emit)` yn personoli ysgrifennu adnoddau statig. Derbynir `(buf, kind, ext, hash)` gan yr ad-dal ac mae'n dychwelyd allwedd adnodd. Mae allweddion Markdown yn gorfod cadw dodiad `.md`.
- `setS3Hooks(false)` yn gadael i'r rhyddhwr allanol gymryd dros y ddau grŵp o wrthrychau, gan neidio dros yr adweithiau rhyddhau yn y gosodiad.
- `setConcurrency(n = 16)` yn cyfyngu nifer yr adweithiau ysgrifennu adnoddau addasedig. Gwnaith ysgrifennu mewnol i'r cof a'r disg yn uniongyrchol.

### Rhagolwg a chyfnewid

- Mae `setPreview(enable)` yn cychwyn gwasanaeth rhagolwg lleol ar ôl yr adeiladu.
- Mae `setHost(host)` a `setPort(port)` yn pennu cyfeiriad a phorth gwrando'r rhagolwg; os cânt eu hepgor, defnyddir `preview.host` a `preview.port` o'r cyfluniad.
- Mae `setTranslate(translate)` yn cofrestru ffwythiant cyfieithu. Pan fydd cyfieithu wedi'i alluogi, gelwir `translate(conf)` cyn yr adeiladu.
- `setPublish(publish)` yn cofrestru ffwythiant cyhoeddi cydrannau. Dim ond pan fo `page` wedi galluogi golwg cydrannau ac mae cydrannau swyddogol yn bodoli, caiff `publish(conf, comp_li, version, dict_map)` ei alw. Ysgrifennwch i `conf.out_dir` y dasg hon. Mae `dict_map` yn darparu'r geiriadur wedi'i ddehongli yn ôl cyfeiriadur y cydrannau.

## Cyhoeddi allanol

Fewforiwch `release` o `@webc.site/site`. Defnyddiwch `const [url, compile] = release(cwd)` i ddarllen cyfeiriad y wefan, cydweddu domenyd yr adnodd, ac yna galw `await compile(cdn_prefix, progress)`. Mae'r `progress` dewisol yn derbyn enw cam a nifer.

Mae'r ddau gam yn rhannu'r un darlleniad o `site.nt`. Mae'r adeiladdwr yn dychynnu `[assets, pages, lang_li]`, a mae'r alwwr yn gyfrifol am eu lwytho i fyny, gan beidio â chynnal yr yn-ôl-ddal cyhoeddi y wefan.

## Canlyniad yr adeiladu

Mae llwybrau, demciau a thrigoriau yn rhannu amrediad cyhoeddi cyffredin. Mae safleoedd arddangos yn sguinio o gydrannau ffurfiol a phwynt mewnforio'r safle; nid yw safleoedd busnes ond yn casglu cydrannau ar hyd cyfeiriadau'r safle. Bydd cyfeirio'n uniongyrchol neu'n anuniongyrchol at ddarnsgrifenn yn datgelu'r gadwyn ddbyniaeth. Mae renderio gweinydd a dosbarthu cydrannau yn aildefnyddio'r un set o drigoriau. Mae adeiladu cynhyrchiadol yn darparu cod tarddiadol y pwynt mewnbwn yn uniongyrchol i'r pecynnwr, ac yn darllenu sgriptiau a steiliau o faes dibyniaeth y pwynt mewnbwn. Dim ond y gweinydd datblygu a `webc gen` sy'n ysgrifennu i `site/.gen`.

Mae `page` a `s3` yn rhannu llif cynhyrchu eiconau, ffeiliau statig a sglriptiau gweithwyr gwasanaeth. Gwiriwyd ffeiliau statig a steiliau yn y confyguro gyda'i gilydd; bydd symolddolen sy'n pwyntio adnodd darnsgrifenn yn atal yr adeiladwaith. Mae adeiladau disg yn copïo ffeiliau statig arferol yn uniongyrchol; nid yw eiconau a gynhyrchir ond yn cael eu hysgrifennu i'r directoriad allbwn. Mae phecynnau cydrannau `page` yn defnyddio'r maniffest lawrlwytho a'r ffeiliau mewn stori yn uniongyrchol. Nid yw safleoedd busnes arferol yn cynhyrchu directorïau cydrannau na mewnbynnau demc. Mae `app` yn seriali data tudalennau yn ôl iaith, ac ar ôl i'r pecynnu orffen, yn ysgrifennu'r data fel paramedrau i'r sgript all-lein, gan osgoi i'r pecynnwr barcio data tudalennau'r safle cyfan.

Mae `await job.build()` yn dychwelyd crynodeb o'r adeiladu hwn:

- `mode`: y modd adeiladu presennol.
- Mae `page` a `app` yn dychwelyd `out_dir` a `cdn_out_dir`.
- Mae modd S3 yn dychynnu `s3: [assets, pages]`. Mae'r cyntaf yn cyfateb i ddomen adnodd annibynnol a'r ail i'r prif wefan, wedi'u cadw yn ôl allwedd gwrthrych fel `[Buffer, math MIME, crynodep llawn?]`. Mae'r ysgrifennwr adnodd mewnfewnigol yn darparu crynodep llawn i'r cyhoeddwr ei aildefnyddio; cyfrifir crynodep canlyniadau tudalennau a sgrifennu addasol gan y cyhoeddwr. Mae allwedd y dudalen gartref yn `index.html`; mae allweddau tudalennau cartref iaith a dogfennau yn ffurf fel `zh`, `zh/doc/dev`, gyda math `text/html; charset=utf-8`.
- `comp_li`: rhestr o enwau'r cydrannau sy'n cymryd rhan yn yr adeiladu.
- `lang_li`: Rhestri ieithoedd y safle hwn, wedi'u trefnu yn ôl drefn ddewislen yr ieithoedd.
- `route_li`: rhestr o lwybrau allbwn y tudalennau, heb y rhagddodiad iaith.
- `lang_hash_li`: rhestr o hashiau adnoddau `[i18n_hash, data_hash]` ar gyfer pob iaith.
- Mae `cdn_prefix` yn rhagflaenydd cyfeiriad adnoddau a ddefnyddir ar gyfer sgriptiau, data, geiriaduron a ffontiau.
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

- `url` yw prif gyfeiriad y safle; defnyddir `name` a `author` ar gyfer metawybodaeth y tudalennau.
- Mae `from` yn pennu'r iaith ffynhonnell. Mae'r adeiladydd yn darganfod tudalennau o gyfeiriadur yr iaith honno, yn darllen eu statws cyhoeddi ac yn cofnodi amseroedd diwygio'r testun gwreiddiol.
- Mae `lang.default` yn nodi'r iaith a ddefnyddir pan nad oes iaith gyfateb i'r ymwelydd; y gwerth ddiofyn yw `en`, rhaid ei gael yn y rhestr iaith y safle. Wrth fynedd tudalennau heb bwyth iawn iaith, ceisir yn gyntaf y dewisiadau a archifwyd, yna iaith y porwr, yn olaf `lang.default`.
- Mae `lang.order` yn rhoi iaith ar y brig yn dilyn trefn y rhestr. Mae'r enghraifft uchod yn rhoi Saesneg a Chieineg Syml ar y brig; dim ond unwaith y gall iaith gael ei nodi, ac fe gheithir iaith heb ei gychwyn.
- Mae'r ieithoedd eraill yn dilyn trefn fewnosodedig, ac mae ieithoedd addasedig yn cael eu trefnu yn ôl cod ar y diwedd. Pan fo `lang.order` yn cael ei heithra, mae holl ieithoedd yn dilyn trefn fewnosodedig. Mae'r adeiladwr yn cynhyrchu `LANG_LI` wedi'i drefnu yn uniongyrchol; nid yw trefnu yn newid `lang.default`.
- Mae `out` yn pennu'r cyfeiriadur craidd allbynnol.
- `li` Yn cyflwyno dolenni allanol y bar uchaf yn ôl y drefn ysgrifennu. Mae enwau allwedd yn dechrau â llythrennau bach, a gallant gynnwys llythrennau bach, digidau, cysylltiau ac islinellau, sy'n cyfateb i enwau dosbarth eiconau [LinkMenu](https://webc.site/zh/ui/LinkMenu). Y gwerth yw cyfeiriad HTTP neu HTTPS llawn. Pan fydd yn wag, cuddir y mynedfa; pan fo dim ond un eitem, agorir y ddolen yn uniongyrchol.
- Mae'r templedi, geiriaduron, pwyntiau mynediad a'r cofnodion hanesiol yn sefyll, yn y drefn honno, yn `pug/`, `i18n/`, `entry/` a `history.csv` o fewn cyfeiriadur y safle.
- Mae `doc_comp` yn pennu'r cydrannau a ddefnyddir ar gyfer dogfennau Markdown; y rhagosodiadau yw `Code`, `H1`, `Md`, `O`.
- Mae `css` yn rhestr o daflenni arddull byd-eang; mae modd `app` yn ei hanwybyddu.
- Mae `math.font` yn darddfan ffont ar gyfer tudalennau sy'n cynnwys fformwlâu; mae `md` yn rheol cyfeiriadau sylfaenol cysylltiadau dogfen, tablau cynnwys a delweddau, a chynulliant ffenestr newydd ar gyfer dolenni allanol.
- Mae `favicon` yn rheol ffeil ffynhonnell eicon y safle, lliw cefndir, parhau, enw a lliw them; nid yw modd `app` yn cynhyrchu eiconau.
- Mae `preview.host` a `preview.port` yn werthoedd rhagosodedig y gwasanaeth rhagolwg.
- Yn ddiofyn, defnyddir `pug/404.pug` a `view/http404.js` fewnosodedig i render tudalen 404; gellir gorlawni hyn yn lleol yn `site/pug/404.pug` neu `site/view/http404.js`, neu osod `not_found: false` yn `site.nt` i'w diddywio.

### Sefiriadau targed a chyhoeddi

Mae'r segmentau `page`, `app`, `s3` yn gorwyr ar gyferiadau'r moddau cyfatebol, ac mae esgyniad rhagosodedig `publish.js` yn y cyfeiriad safle yn allforio gwrthrych `{ page, app, s3 }`, a gyfunir â chyferiad y targed cyfatebol.

- Mae `prefix` yn gosod rhagdyr cyfeiriad adnoddau statig; mae `page` yn rhagosod `/a/`, rhaid gosod `s3` i gyfeiriad o origin gwahanol na'r safle.
- Mae `cdn_out` yn gosod directori adnoddau lleol, yn cael ei ddefnyddio ar gyfer allbwr lleol yn unig. Mae `suffix` yn gosod dodiad adnodd. Mae Markdown bob amser yn cadw `.md`.
- Mae `extensionless` yn rheoli a chael ôl-ynad adnoddau yn cael eu hepgor.
- Mae `importmap` yn gosod mapio dibynion allanol. Rhaid i enw a chwedl ddiweddu â `/`, neu naill ai na chanu gwnyfai `/`. Rhaid i modd `app` bacio pob dibyniant yn gynhwysol, ni all mapio allforion gael eu cadw.
- Yn `publish.js`, gosodwch `s3.publish(assets, pages)`. Casglir y rhestr lawn gan y lluniwr yn y cof, ac arosir nes bod yr adweithiau rhyddhau wedi cwblhau. Defnyddir llwybr fel allwedd a `[Buffer, math MIME]` fel gwerth i'r ddau grŵp o wrthrychau. Pan nad oes adweithiau wedi'u gosod, dim ond y rhestr a lunir.
- Mae S3 yn cynhyrchu ac yn cywasgu HTML yn ôl iaith. Ysgrifennir dolenni aml-iaith i'r map safle.
- Mae'r ddelwedd ar y sgrin gyntaf wedi'i chadw mewn [wait.svg](../../src/svg/wait.svg). Wrth adeiladu, dim ond un copi SVG mewnlin sy'n cael ei ddefnyddio; mae `.W:before` a `.W:after` yn rhannu'r un cyfeiriad `data:`, heb unrhyw geisiadau delfryd ychwanegol. Mae dwy gylch yn troi ar gyflymderau gwahanol, gan roi ymddangosiad llifus i'r mylennydd mewnol. Bydd newid y ddelwedd yn newid pob HTML sy'n ei ddefnyddio.
- Mae'r pwynt mewnosod sefydlog `/B.js` yn cofrestru mapiau mewnforio yn gyntaf, yna'n llwytho style sheets a sgyriptiau modwlau ar yr un pryd. Ar ôl i'r holl geisiadau orffen, tynnir dosbarth `W` o `body`. Pan fo'r system wedi'i gosod i leihau effeithiau dwfn, mae'r ddelwedd yn sefydlog; pan fo sgyriptiau wedi'u hanallgofnodi, dangosir y testun statig yn uniongyrchol.
- Wrth gyhoeddi, gosodwch `Content-Type` yn ôl math yr eitem. Uplwyddwch y cronfa ddata hash yn gyntaf. Wrth gysylltu am y tro cyntaf, ysgrifennwch `B.js` yn gyntaf, yna tudalennau cyffredin a'r dudalen gartref. Yn y cyhoeddiadau dilynol, newidiwch `B.js` ar ôl y dudalen gartref. Gosodwch `Cache-Control: no-store` ar gyfer `/B.js`, a gwnewch i'r CDN a'r thread gweithredol y gwasanaeth hepgor y storfa gach.
- `webc site s3 --preview` yn darparu tudalennau ac adnoddau statig yn uniongyrchol o'r cof, gan neidio dros yr adweithiau rhyddhau. Ar wahân i'r llwybr gwreiddiol, mae cyfeiriadau sy'n dod i ben â sgleif yn cael eu hailgyfeirio â 301 i'r cyfeiriad heb sgleif olaf, gan gadw'r paramedrau ymholiad.

### Llywio a llwythreiddio

Mewn trosglwyddiadau ar y safle, pennir y bar ochr angenrheidiol yn ôl y llwybr, a darllenir y prif gynnwys a'r bar ochr ar y cyd. Rhannir y cais ar y weithdrefn rhwng y bar ochr a'r chwiliad ar gyfer yr un cyfeiriad, a dim ond ar ôl i'r darllenydd olaf adael y caiff y cais ei roi i ben. Mae cymhwysiad all-lein yn darllen y data mewnblaniadol yn uniongyrchol.

Mae `nav` a `route` ill dau'n defnyddio'r llwybr allbwn `out` fel allwedd; mae cofnodion `nav` yn ymddangos yn y bar uchaf yn ôl eu drefn ysgwydd, ac mae cyd-fynd amlygu'n cymryd y rhagflaenydd statig `out` (er enghraifft, mae `doc/{path}` yn cyfateb i `doc` a `doc/*`). Rhaid i gofnodion `nav` sy'n cynnwys cadwyni lleoli nodi `href` yn benodol (er enghraifft, `href: doc`).

Dyma'r meysydd a geir ar gyfer pob cofnod:

- `i18n`: Ar gyfer `nav` yn unig; yn cyfateb i allwedd y cyfieithiad; `out` yw'r gwerth rhagosodol.
- `href`: Ar gyfer `nav` yn unig; y llwybr allbwn targed y ddolen llywio; `out` yw'r gwerth rhagosodol.
- `src`: Templed y ffeil ffynhonnell; mae'n cefnogi `{lang}`, `{name}` a `{path}`. Os caiff ei hepgor, ystyrir mai tudalen ffirchuel sydd dim ond allbwn yw hi.
- `view`: enw golygfa rhender, yn rhagosod `doc`.
- `ignore`: rhestr enwau ffeil neu lwybrau cysyrthol i eu hanwybyddu.
- `rss`: pan fo'n cael ei osod yn `true`, yn cael ei ychwanegu i RSS rhagosodol; gellir hefyd lenwi enw sianel.
- `back`: Y targed dychwelyd; mae'n cynnwys `out`, allwedd y cyfieithiad `i18n` a `mode` (`all` neu `mob`).
- `href_base`, `dir_base`, `img_base`: yn gorffen cyfeiriadau sylfaenol cysylltiadau dogfen, tablau cynnwys a delweddau.
- `ext_blank`: yn gorffen a ddylid agor dolenni allanol mewn ffenestr newydd.

Defnyddir `doc/{path}` a `href: doc` yn unffurflaeth ar gyfer llywio dogfennau:

- Bydd `README.md` yn cael ei ymuno â llywio'r cyfrol (bydd `README.md` yn y cyfrol gwreiddiol yn cael ei allbwn fel `doc`, a bydd `<dir>/README.md` yn cael ei allbwn fel `doc/<dir>`).
- Os yw'r safle yn diffinio llywio `doc/*` sy'n cynnwys `{lang}`, rhaid datgan drefn bar ochr nad yw'n wag yn `<doc_root>/index.nt` (mae rhestrau plat neu fapiau nythol yn cael eu cefnogi, a gellir hepgor y rhaglen `.md` ar gofnodion). Os yw'n absennol neu'n wag, bydd y broses adeiladu'n cael ei hatal yn unigol.
- Os caiff `README` ei hepgor yn `index.nt`, bydd tudalen flaen y dogfennau `doc` yn dal i ymddangos ar y top; bydd tudalennau nad ydynt wedi'u rhestru yn cael eu hychwanegu ar y diwedd yn ôl trefn alffbetaidd y llwybrau.
- Os yw `name.md` mewn cyfrol isol, ar ôl tynnu'r frontmatter, yn unig yn cynnwys un pennawd lefel un (`# Pennawd`), bydd yn gweithredu fel label grŵp ar gyfer y cyfrol honno heb gynhyrchu tudalen ar wahân; os nad oes cyfieithiad ar gael, bydd y pennawd yn yr iaith ffynhonnell yn cael ei ddefnyddio. Bydd `name.md` sy'n cynnwys prif destun yn dal i gael ei drin fel tudalen arferol.

Mae tudalennau'n cael eu trefnu'n sefydlog yn ôl llwybr allbwn, ac ar gyfer yr un allbwn, nid yw ond y ffynhonnell gydweddol gyntaf yn cael ei chadw.

- Wrth gyhoeddi, mae `publish: false` yn benhead y testun ffynhonnell yn eithrio'r llwybr, cydrannau, geiriadur a mynegai aml-ieg perthnasol. Os yw cydrannau cyhoeddus neu eu dangosyn yn cyfeirio'n uniongyrchol neu'n anuniongyrchol at drafod, bydd y lluniad yn rhestru'r gadwyn ddibyniaethau ac yn stopio.
- Os yw cyfieithiad tudalen a gyhoeddwyd ar goll, yn wag, neu wedi'i nodi'n unigol fel drafft, bydd y lluniad yn crynhoi camhwyliadau ac yn cadw'r cyfeiriadur cyhoeddi gwreiddiol. Bydd diffyg geiriau yn y geiriadur hefyd yn atal cyhoeddiad.
- Modd datblygu (`webc dev`): bydd tudalennau a chydrannau a nodir â `publish: false` yn dal i ddangos crynodeb, corff a dangosfynegion, a thag "Anhysbys" ar gerdynion a thitlau, ond ni chanddynt le mewn `llms.txt`, `sitemap.xml` na RSS. Nid yw cyfieithiadau coll yn effeithio ar bori ieithoedd sydd o'r blaen ar gael, ac os ydych yn mynd i llwybr iaith ddogfen neu blog heb ei chyfieithu, bydd 404 yn cael ei ddychwelyd.

## Mynegai amlieithog

Yn `site.nt`, gosodwch `url` i gyfeiriad cyflawn y safle swyddogol, er enghraifft `https://webc.site`. Mae `page` a `s3` ill dau yn cyhoeddi mynegai iaith a map safle ar y prif safle. Mae'r gweinydd datblygu yn defnyddio llwybr `page`. Mae'r cymhwysiad all-lein yn allbynnu dim ond `index.html` a `app.js`.

- Mae `/llms.txt` yn rhestru pwyntiau mynediad y mynegai yn ôl iaith, gyda'r iaith a ddefnyddir yn rhagosol ar y brig.
- Mae `/zh/llms.txt` yn grwpio cynnwys yn ôl dogfennau, blogiau a chydrannau, ac yn rhestru teitlau, crynodebau a chyfeiriadau Markdown. Ar gyfer ieithoedd eraill, disodlir `zh` gan god iaith cyfatebol.
- Mae `/sitemap.xml` yn fynegai cyffredinol i'w gyflwyno i beiriannau chwilio. Ar gyfer pob iaith, mae'r broses yn dechrau o ffeiliau fel `/zh/sitemap.xml.gz`; pan fydd mwy na 50,000 o gyfeiriadau gwe neu pan fydd y ffeil wedi'i ddatgwasgu yn fwy na 50 MiB, parhewch i gynhyrchu darnau fel `sitemap-2.xml.gz`. Wrth roi'r safle ar waith, darparwch y ffeiliau gzip fel y maent i osgoi eu gwasgu eto.
- Mae pob record map safle yn cynnwys cyfeiriad gwe canonol yn unig, yn rhestru cyfieithiadau ar gael, gyda `x-default` yn pwyntio at `lang.default`. Pan fo hanes i'r testun ffynhonnell, ysgrifennir `lastmod`. Os nad oes record addasu annibynnol i'r cyfieithiad, heithrir y maes.

### Prif destun Markdown

Dim ond tudalennau sydd â ffeiliau tarddiadol sy'n allbynnu'r prif destun. Wrth adeiladu, caiff metaddata'r pen ei dynnu, ac mae ffeiliau'r storfa a delweddau'n aildefnyddio cyfeiriad sail `md`.

- Mae `page` yn darparu ffeiliau fel `/zh/index.md`, `/zh/doc/dev.md` yn uniongyrchol. Gellir cysylltu rhwng prif destunau drwy'r llwybrau hyn.
- Mae modd S3 yn rhoi'r prif destun ym mhell set adnoddau, gyda'r allwedd `<hash>.md` a'r math `text/markdown; charset=utf-8`. Penderfynir cyfeiriad y prif destun gan y lluniwr yn gyntaf, ac yna cynhyrchir tudalennau a dynodwys sy'n cyfeirio at y cyfeiriad hwnnw.
- Yn y modd `s3`, mae cysylltiadau rhwng dogfennau yn y prif destun yn pwyntio at dudalennau gwe'r iaith gyfatebol, gan osgoi i enwau ffeiliau dau ddogfen ddibynnu ar ei gilydd. Mae'r tudalennau gwe yn darparu cyfeiriad Markdown y fersiwn gyfredol.

Y mae'r dudalen gychwynnol a rhwymau nes yn rhannu tasg lawrlwytho modwlau yn ôl rhif y golygfa. Ar newid erthygl, defnyddir cod y golygfa a lwythwyd o'r blaen eto; mae cynnwys y dudalen a statws mowntio yn dal dan reolaeth y dudalen gyfredol. Ar fethiant lawrlwytho, bydd y rhwym nesaf yn ail-gynnal y modwl.

Mae tudalennau'n pwyntio at fynegai'r iaith drwy `rel="describedby"` ac at y prif destun drwy `rel="alternate" type="text/markdown"`. Wrth newid tudalen neu iaith, diweddarir y cyfeiriad safonol, y dolenni cyfnewid rhwng ieithoedd, y crynodeb rhannu a'r data strwythuriedig yn gydamserol. Nodir tudalen 404 fel `noindex`.

Ar gyfer cyfeiriadau ar y fformat, gweler [argymhelliad llms.txt](https://llmstxt.org/), [protocol map safle](https://www.sitemaps.org/protocol.html) a [canllaw Google ar gyfer tudalennau amlieithog](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Ffeiliau cyhoeddus

Mae `public/` yn directori gwreiddyn y prosiect yn cyfateb i lwybr gwreiddyn y safle. Ar bryd datblygu, mae Rsbuild yn darparu'r ffeiliau, mae `page` yn eu copïo i'r directori allbwr, a modd S3 yn eu darllen i gryn nwyddau'r prif safgan. Nid yw ap i ffwrdd yn cynnwys y ffeiliau hyn.

- Mae icon y safle yn darllen `logo.svg` o dan directori'r safle. Mae adeiladu lleol yn copïo'r ffeil ffynhonnell fel `public/favicon.svg`. Mae modd S3 yn creu nwydd un enw mewn cof. Mae'r ddau fodd yn creu `favicon.ico`, PNG a manifest ap. Mae porwr yn darllen icon tab o `/favicon.ico`.
- Pan fydd y gweinydd datblygu'n sganio llwybrau, dim ond y testun gwreiddiol a ddarllenir; dim ond pan fydd tudalen, cyfeiriadur neu ffeil mynegai'n cael ei chyrchu y darllenir y cyfieithiad i'r iaith gyfatebol. Caiff y cyfieithiadau a'r canlyniadau o gyfieithiadau coll eu storio yng nghach hyd nes y sgan nesaf. Cyn cyhoeddi, bydd cyfieithiadau pob tudalen yn dal i gael eu gwirio.
- Mae gweinyddyydd datblygu yn cyfuno cyhuddiadau o fewn directorïau'r safle, rhanion a phrosiectau ehangu mewn cyfnod byr yn un sginio. Mae sginio'n rhedeg yn dilynol; ar llwyddiant, newidiir y llwybr. Ar wall mewn gosodiad, cadwid y tudalennau presennol; gywiriwch ac ailgyhuddiwch i ailgynnal.
- Mae gweithredydd datblygu yn gwylio ffeil ffynhonnell eicon. Ar ôl cadw, adlewyrchu eicon yn awtomatig ac yn hysbysu i dudalen adnewyddu. Os na ellir dadlwytho'r SVG dros dro, cadw'r fersiwn flaenorol o'r eicon, ac yn parhau i addasu ar ôl cywiro.
- Mae clarnod app yn darparu eiconau tryloyw a eiconau sydd â phosibiliad torri ar gyfer 192 a 512 bicsel yn unigol. Mae eiconau torri ac eiconau cyffwr Apple yn defnyddio `favicon.bg` fel lliw cefndir. Mae `favicon.pad` yn cyfateb i farhau un ochr ar ganfas 64 uned, yn rhagosod 12. Rhaid i eiconau torri chael o leiaf 14, gan sicrhau bod corneli'r patrwm sgwâr hefyd o fewn [arwl ddiogel crwn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Cymer ffeiliau ffynhonnell eicon, sefiriadau safle a ffeiliau cyhoeddus a ddefnyddir â llaw. Nid oes angen cymer eiconau a chlarnodau app a gynhyrchir yn awtomatig o dan `public/`; gwelwch enwau ffeil yn `.gitignore` yn gwreiddyn y brosiect.
- Ar y dechrau cyntaf, caiff `robots.txt` collwng ei greu; caiff newidiadau â llaw eu cadw ar ôl hynny. Pan fo newid y parth, cydweddu adnewyddu cyfeiriad map safle ynddo.
- Gellir gosod ffeiliau dilysuo parth mewn `public/`. Cynhyrchir mapiau safle a RSS yn seiliedig ar lwythreiddio, dim angen eu cynnal â llaw.

## Allforion cynorthwyyol

Pan fo allforio trwy llwybr, caiff y rhyngwynebau adeiladu cynorthwyyol a ganlyn eu datgelu hefyd:

- `@webc.site/site/conf.js` - `confLoad(options)`: mae'r paramedrau'n cynnwys `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` a `importmap`, ac mae'n dychwelyd cyfluniad safle wedi'i normaleiddio.
- Mae `@webc.site/site/dev.js` yn allforio ffwythiant cychwyn y gweinydd datblygu'n rhagosol, gyda pharamedrau'n cynnwys `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` a `host`.
- Mae `routeScan(conf)` yn `@webc.site/site/route.js` yn dychwelyd `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Mae tudalennau sydd â ffeil ffynhonnell yn darllen y prif gynnwys drwy `page.source.text(lang)`. Mae'r lleoedd a oedd yn galw `text.get(lang)` o'r blaen bellach yn galw'r ffwythiant hwn, ac wrth benderfynu a oes cyfieithiad ar gael, cymharir ag `undefined`.
- Mae [offeryn llin gorchymyn](https://www.npmjs.com/package/@webc.site/cli) wedi'i sefydlu gyda galwadais cyfieithiad a chyhoeddi rhan.
