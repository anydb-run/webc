# Eangaíl Tógála Suímh

Tóg doiciméid Markdown agus taispeántais chomhpháirte ina suíomh staitiúil ioltragheachta nó iasca oiliúnaigh. Soláhraíonn an suíomh ar líne leathanaigh réamh-thréitithe, comhpháirte idirghníomhacha a luchtú de réir éilimhe, innéacs doiciméad inléite ag múnlaí, agus léarscáil suímh comhbhrúite.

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
- Sonaíonn `setUiDir(dir)` an chomhadháil chomhpháirte; is í `ui` an réamhshocraithe.
- Sonaíonn `setFromLang(lang)` teanga foinse; nuair a fhéadfar é, úsáidtear `from` nó `zh` ón bhcoinbhíocht.
- Roghnaíonn `setMode(mode)` `page`, `app` nó `s3`, réamhshocrú `page`.
- `setOut(dir)` socríonn bunchur i gcúrsaí aschuir do `page` agus `app`. Sa tógál, scríobhtar isteach i gcur i gcúrsaí séasúrach comhchosanta, agus ní chuirtear in ionad `<out>/<mode>` go dtí go mbeidh na leathanaigh, na acmhainní agus pacáistí na gcomhponad uile críochnaithe. Aistrítear na cúrsaí acmhainní neamhspleácha le chéile, agus déanfar athchúlaí mura bhféachfaidh an t-athrú. Ní chruthóidh modh S3 an bhunchur i gcúrsaí aschuir ná ní gh
- Sonaíonn `setCacheDir(dir)` eitleán fréamha caise, réamhshocrú `.cache/webc-site`.
- Rialaíonn `setImportmap(enable = true)` an bhfuil mapáil iompórtála ón bhcoinbhíocht á bpleacht; cinnithe sa réamhshocrú.
- Rialaíonn `setExtensionless(enable)` an bhfuil leathánacha acmhainní staitici á gcur ar falamh; nuair a fhéadfar, úsáidtear luach ón bhcoinbhíocht, agus is í `s3` a chuiríonn ar falamh go réamhshocraithe.
- `setTran(enable)` rialaíonn sé an glaochfar ar ghnáthchurach aistriúcháin sula dtógtar. Sa mhód S3, fágann sé an t-aistriúchán ar lár go réamhshocraithe; i módanna eile, léitear `tran` ón gcoigeartú.
- `setWriteHistory(enable = true)` rialaíonn sé an scríobhtar stair na leathanach. Sa mhód S3, bíonn an stair léite-amháin i gcónaí.

### Acmhainní Staitici

- `setCdnOut(dir)` socraíonn sé comhtháthán aschuir ábhar don tógáil áitiúil.
- Socraíonn `setCdnPrefix(prefix)` réamhír seolta acmhainne, agus cuirtear fáinne saire ama ar deireadh an réamhíre.
- Sonaíonn `setSuffix(suffix)` leathánach aonachtach; scoipeáil `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` agus `setBinSuffix` na gcineálacha acmhainne comhfhreagraíocha go neamhspleách.
- `setEmit(emit)` saincheapann sé scríobh ábhar statach. Glacann an gnáthchurach `(buf, kind, ext, hash)` agus tugann sé eochair an ábhair ar ais. Caithfidh eochracha Markdown sufix `.md` a choinneáil.
- `setS3Hooks(false)` ligheann sé don gcláraitheach seachtrach an gceannas a ghlacadh ar dhá ghrúpa eontas, agus caimbacka scaipeadh an chumraíochta a dhéanamh.
- `setConcurrency(n = 16)` sraitheonn an comhluaineachas caimbacka scríobhais eacmhainn choitianta. Déantar scríobhanna inmheána ar an méinín agus ar an gcliseadh go díreach.

### Forghníomhú agus Ar Ais Ghlao

- Tosaíonn `setPreview(enable)` seirbhís forghníomhaithe áitiúil tar éis an tógála.
- Sonaíonn `setHost(host)` agus `setPort(port)` seoladha agus port agusanaithe an fhorgníomhaithe; nuair a fhéadfar, úsáidtear `preview.host` agus `preview.port` ón bhcoinbhíocht.
- Cláraíonn `setTranslate(translate)` feidhm aistrithe. Nuair a bhfuil aistriú cinnithe, glaochfar `translate(conf)` roimh an tógáil.
- Cláraíonn `setPublish(publish)` feidhm fhoilsithe comhpháirte. Ach amháin nuair a bhíonn radharc comhpháirte comhtha ag `page` agus nuair a bhíonn comhpháirte oifigiúil ann, a thugtar glaoch ar `publish(conf, comp_li, version, dict_map)`. Scríobh isteach i `conf.out_dir` don tasc seo. Soláthraíonn `dict_map` foclóirí parsaite de réir chatalaigh na gcomhphártaí.

## Foilsiú seachtrach

Iompraítear `release` ó `@webc.site/site`. Úsáidtear `const [url, compile] = release(cwd)` chun seoladh an tsuímh a léamh; tar éis an t-ainmní acmhainní a mheaitseáil, glaoch ar `await compile(cdn_prefix, progress)`. Glacann an `progress` roghnach le hainm céime agus líon.

Roinneann an dá chéim an chéad léamh céanna ar `site.nt`. Tugann an tógálaí `[assets, pages, lang_li]` ar ais; is é an ghlaoiteoir atá freagrach as uaslódáil, agus fágtar aisghairm fhoilsithe an tsuímh ar lár.

## Toradh an Tógála

Roinneann bealaigh, taispeántas agus foclóir an raon foilsithe céanna. Scánann suíomh taispeántais ó chomhpháirteanna oifigiúla agus iontrálacha an tsuímh; ní chnuasaíonn suíomh gnó ach comhpháirteanna trí thagairtí an tsuímh. Má thagraítear go díreach nó go hindíreach do dhréacht, cuirtear an slabhra spleáchais in iúl. Athúsáideann an tseirbhísíniú ar an bhfreastalaí agus an dáileadh comhpháirteanna an tsraith chéanna foclair. I dtógáil táirge, soláthraítear foinse an iontrála go díreach don phacáistí, agus léitear scriptí agus stíleacha ó léarscáil spleáchas an iontrála. Ní scríobhann ach an tseirbhís forbartha agus `webc gen` isteach i `site/.gen`.

Comhroinneann `page` agus `s3` an próiseas chun deilbhíní, comhaid statacha agus scriptí snáith seirbhíse a ghiniúint. Seiceáiltear na comhaid statacha in éineacht le stíleacha sa chumraíocht; cuirfidh nasc boige chuig acmhainn dréachta stop leis an dtógáil. I dtógáil diosca, cóipeáiltear comhaid statacha gnátha go díreach, agus ní scríobhtar deilbhíní a ghintear ach isteach i gcomhad aschuir. Ionnraightear an liosta íoslódála agus na comhaid atá sa chuimhne go díreach ag pacáiste comhpháirteanna `page`. Ní ghineann suíomh gnó gnáth comhad comhpháirteanna ná iontráil taispeántais. Déanann `app` sonraí leathanach a shérialú gach teanga faoi seach; tar éis don phacáistiú críochnú, scríobhtar na sonraí mar pharaiméadar isteach sa script as líne, chun cosc a chur ar an bpacáistí sonraí leathanach an tsuímh iomláin a anailísiú.

Fillear achoimre don tógáil seo le `await job.build()`:

- `mode`: modh tógála atá ann anois.
- Tugann `page` agus `app` ar ais `out_dir` agus `cdn_out_dir`.
- Sa mhód S3, tugtar `s3: [assets, pages]` ar ais. Freagraíonn an dá cheann do dhomhanainm acmhainní neamhspleácha agus don phríomhshuíomh faoi seach, agus sábháiltear iad de réir eochracha oibiachta mar `[Buffer, cineál MIME, iomlánshuimiú?]`. Soláthraíonn an scríbhneoir acmhainní ionsuite an t-iomlánshuimiú iomlán le haghaidh athúsáide ag an bhfoilseoir; ríomhann an foilseoir iomlánshuimiú na leathanach agus torthaí scríbhneoireachta saincheaptha. Is é `index.html` eochair an leathanaigh bhaile; tá eochracha leathanach baile teanga agus doiciméid ar nós `zh` agus `zh/doc/dev`, agus is é `text/html; charset=utf-8` an cineál.
- `comp_li`: liosta ainmneacha comhpháirte a ghlac páirt sa tógáil.
- `lang_li`：Liosta de theangacha an tsuímh seo, atá ordaithe de réir ord an roghchláir teangach.
- `route_li`: liosta slí aschair páighne, gan réamhír teanga.
- `lang_hash_li`: liosta heacs acmhainní `[i18n_hash, data_hash]` do gach teanga.
- Is é `cdn_prefix` an réimír seoladh acmhainne atá comhroinnte ag scripteanna, sonraí, foclóirí agus clófhoirne.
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

- Is é `url` an seoladha fréamh suímh, agus úsáidtear `name` agus `author` le haghaidh eolais meite ar pháighne.
- Sonaíonn `from` an teanga fhoinse. Aimsíonn an tógálaí leathanaigh ón gcomhadháil teanga sin, léann staid chaidilite, agus taifeadaíonn am athraithe an fhoinséin bhunaidh.
- `lang.default` sainmhíníonn an teanga a úsáidtear nuair nach bhfuil teanga chomhfhreaghtach ag an gcuireoir, is é `en` an réamhshocrú, agus ní mór é a bheith ar an liosta teangacha an tsuímh. Nuair a bhreathnaítear ar leathanach gan réamhír teanga, déantar comhréiriú leis an rogha shábháilte ar dtús, ansin leis an teanga bhrabhsálaí, agus ar deireadh úsáidtear `lang.default`.
- `lang.order` sainmhíníonn na teangacha a bhíonn ag an mbarr de réir urdair na liosta. Sa sampla thuas, cuireadh Sínis shimplíthe agus Béarla ag an mbarr. Ní cheadaítear teanga amháin a shainmhíniú ach uair amháin, agus rúiscítear teangacha atá díghníomhaithe.
- Cuirtear na teangacha eile i dtríocht inbhéartaithe istigh, agus cuirtear teangacha saincheapta ag an deireadh de réir a gcód. Nuair a mhéadaítear `lang.order`, leanann gach teanga an tríocht inbhéartaithe istigh. Gineann an tógthóir `LANG_LI` atá curtha i dtríocht go díreach, agus ní athraíonn an t-ordú `lang.default`.
- Sonaíonn `out` an chomhadháil fhréamh aschuir.
- `li` Socraíonn sé naisc sheachtracha an barra uachtair de réir an ord scríbhneoireachta. Tosaíonn ainmneacha na n-ailt le litreacha beaga agus féadfaidh siad litreacha beaga, digití, caisearbháin agus fo-scoite a bheith iontu; freagraíonn siad do chlasaicí deilbhíní [LinkMenu](https://webc.site/zh/ui/LinkMenu). Is seoladh iomlán HTTP nó HTTPS é an luach. Má fhaightear luach folamh, cuirtear an t-iontráil i bhfolach; mura bhfuil ach aon iontráil amháin ann, osclaítear an nasc go díreach.
- Tá teimpléid, focalaíocht, isteach agus log eachtrach beagnach ar leith faoi `pug/`, `i18n/`, `entry/`, `history.csv` faoi sheachain an suímh.
- Sonaíonn `doc_comp` comhpháirte a úsáidtear do dháiltí Markdown, réamhshocrú `Code`, `H1`, `Md` agus `O`.
- Is liosta leabhar stíle uilligh é `css`, a dhéanfaidh modh `app` dearmait.
- Is stílchlár foinsí a lódáiltear ar leathanaigh a bhfuil foirmleanna ionntu é `math.font`; rialaíonn `md` naisc doiciméide, an t-innéacs agus seoltaí bunúsacha na n-íomhánna, chomh maith le iompar na bhfuinneacha nua ar naisc sheachtracha.
- Rialaíonn `favicon` comhad foinse an deilbhín suímh, dath an chúlra, an spásán, an t-ainm agus dath an téimhe; ní gineann mód `app` deilbhíní.
- Is luachonacha réamhshocraithe den sheirbhís réamhamhairc iad `preview.host` agus `preview.port`.
- Úsáidtear `pug/404.pug` inbhéartaithe istigh agus `view/http404.js` go réamhshocraithe chun an leathanach 404 a dhéanamh; is féidir iad a fhormú i gcearnóg áitiúil `site/pug/404.pug` nó `site/view/http404.js`, nó is féidir iad a dhíchur trí `not_found: false` a shocrú i `site.nt`.

### Socrú agus foilsíniú sprioc

Cuireann na córais `page`, `app`, `s3` in áit an chumraíochta den mhol anois go gceann ar gceann; is é an t-ualladh réamhshocraithe ag `publish.js` laistigh den chomhthreomhar suíomh ná an oibiont `{ page, app, s3 }`, a chomhcheanglaítear leis an gcumraíocht sprioc cuí.

- Socraíonn `prefix` réamhraf seoltaí acmhainní staiticiúla; is é `/a/` an réamhshocrú do `page`, agus caithfidh `s3` a bheith socraithe go seoladh difriúil ó bhunadh an láithreáin.
- Socraíonn `cdn_out` comhtháthán ábhar áitiúil, agus ní úsáidtear é ach don aschur áitiúil. Socraíonn `suffix` sufix ábhair. Coinníonn Markdown `.md` i gcónaí.
- Rialaíonn `extensionless` an iarmhír acmhainn a dhán nó a choinnítear.
- Socraíonn `importmap` léarscáil bhracht seachtrach. Caithfidh an t-ainm agus an seoladh a bheith ag críochnú le `/`, nó níor cheart go mbeadh aon cheann acu ag críochnú le `/`. I mód `app`, caithfidh gach bracht a bheith pacáilte roimh ré; ní cheadaítear léarscáil aonairte a choinneáil.
- Cumraítear `s3.publish(assets, pages)` i `publish.js`. Bailíonn an tógálaí liosta iomlán sa mhéinín agus fanann sé go dtí go gcríochnóidh caimbacka an scaipthe. Úsáideann an dá ghrúpa eontas bealaigh mar eochair agus `[Buffer, cineál MIME]` mar luach. Má níl caimbacka cumraithe, ní ndéantar ach tógáil.
- Ginneann S3 HTML de réir teanga agus comhwilcheann é. Sreabhtar naisc ilteangacha isteach sa mhap láithreáin.
- Coinnítear grafaic an chéad scátháin i [wait.svg](../../src/svg/wait.svg). Ag tógáil, inlíneáiltear leathanach SVG amháin; roinneann `.W:before` agus `.W:after` an seoladh `data:` céanna, gan gá le glaoch bhreise ar phictiúr. Ríthann dhá fhithiseán ag luasanna éagsúla, ag cur éifeacht sreabhadh ar an imeall istigh. Má athraítear an grafaic, athróidh gach HTML a úsáideann í.
- Is ionad isteach seasta é `/B.js`. Ar dtús, cláraíonn sé léarscáileanna allmhairt; ansin, lódáiltear stíleanna agus scripteanna modúil go comhgharbhach. Nuair a bhíonn gach glaoch críochnaithe, toghtar an clas `W` de `body`. Má tá an córas socraithe chun gníomhaíocht a laghdú, bíonn an grafaic staiticiúil; má dhíchumasaítear scripteanna, taispeántar an ábhar staiticiúil go díreach.
- Nuair a fhoilsítear, socraigh `Content-Type` de réir cineál an oibiachta. Uaslódáil acmhainní hash ar dtús. Le linn an chéad nascaithe, scríobh `B.js` ar dtús, ansin an gnáthleathanach agus an leathanach baile. I bhfoilseacháin ina dhiaidh sin, iompaigh go `B.js` tar éis an leathanaigh bhaile. Socraigh `Cache-Control: no-store` do `/B.js`, agus cuir i gcás go ndéanfaidh an CDN agus snáithín oibre an fhreastalaí an taisceadh a sheachaint.
- `webc site s3 --preview` seolann návéartha agus eacmhaintí statacha go díreach ón méinín, ag dul thar chaimbacka an scaipthe. Seachas an bealach fréamh, léimtear seoladh le sleas ag an deireadh go seoladh gan sleas deireanach le 301, agus coinnítear na paraiméid iarratais.

### Treorchomh agus rútaí

Le haghaidh nascluachair inmheánacha, cinntear an barra taobh is gá de réir an bhealaigh; léitear an príomhábhar agus an barra taobh go comhthráthach. Comhroinntear an t-iarratas atá ar siúl idir an barra taobh agus an t-archuardach don seoladh céanna, agus ní chuirtear deireadh leis an iarratas go dtí go n-imíonn an léitheoir deireanach. Léitear na sonraí leabaithe go díreach i gcás na n-aip as líne.

Tá `nav` agus `route` araon ag úsáid an chonair aschuir `out` mar eochair; tagann nithe `nav` chun solais sa bharrbharra de réir ord an scríbhneoireachta, agus déantar an t-ardchaighdeán a mheaitseáil trí réimír statach `out` a thógáil (mar shampla, meaitseálann `doc/{path}` le `doc` agus le `doc/*`). Ní mór do nithe `nav` a bhfuil suíomhanna áitfhásta iontu an t-ainm `href` a shonrú go follasach (mar shampla `href: doc`).

Tá na réimsí seo a leanas ar fáil do gach nód:

- `i18n`: Úsáidtear in `nav` amháin; eochair aistriúcháin atá comhréireach, agus is é `out` an luach réamhshocraithe.
- `href`: Úsáidtear in `nav` amháin; conair aschuir chun sprioc na naisc nascachta a shainiú, agus is é `out` an luach réamhshocraithe.
- `src`: Teimpléad chomhad fhoinsí; tacaítear le `{lang}`, `{name}` agus `{path}`. Má fhágtar ar lár é, meastar gur leathanach fíorúil é nach bhfuil ann ach aschur.
- `view`: ainm an radhairc chomhlachtaithe, `doc` de réir réamhshocraithe.
- `ignore`: liosta d'ainmfhile nó slíthe coibhéiseacha atá le seachaint.
- `rss`: nuair a bhítear á shocrú go `true`, cuirtear leis an RSS réamhshocraithe; is féidir ainm an chainéal a chur isteach freisin.
- `back`: Sprioc an naisc ar ais; áiríonn sé `out`, eochair aistriúcháin `i18n` agus `mode` (`all` nó `mob`).
- `href_base`, `dir_base`, `img_base`: Foroibrithe seoltaí bhunaithe do naisc doiciméid, do chomhthéacs agus do ghráifigh.
- `ext_blank`: Foroibrithe an bhfuil nasc sheachtrach le oscailt i bhfuinneog nua.

Úsáidtear `doc/{path}` agus `href: doc` go haonfhoirmeach do rútaí doiciméad:

- Comhcheanglaítear `README.md` le rútaí an fhéilire (`README.md` sa bhunfhéilire → aschur `doc`; `<dir>/README.md` i bhfofhéilire → aschur `doc/<dir>`).
- Má tá rúta `doc/*` a chuimsíonn `{lang}` sainithe ag an suíomh, ní mór ord neamhfolamh don ghnáthbharra a fhógairt in `<doc_root>/index.nt` (tacaítear le liosta chothrom nó le mapa neadaithe; féadfar suíochas `.md` a fhágáil ar lár sna nithe). Má tá an t-ord ar lár nó folamh, cuirfear stop leis an tógáil láithreach.
- Má fhágtar `README` ar lár in `index.nt`, fanfaidh an leathanach tosaigh doiciméid `doc` i gcónaí ar an mbarr; cuirfear leathanaigh nach bhfuil san ord i gcrích ag an deireadh de réir ord litreacha na gconar.
- Má bhíonn `name.md` i bhfofhéilire ina ábhar, tar éis an frontmatter a bhaint, ach ceann aon eitleán leibhél a haon (`# Teideal`) amháin, úsáidfear é mar lipéad grúpa don fhéilire sin, gan leathanach neamhspleách a ghint; mura bhfuil aistriúchán ann, fillfear ar theideal na teanga foinse. Déileálfar le `name.md` a bhfuil ábhar iomlán ann fós mar ghnáthleathanach.

Sáraítear na leathanaigh go seasmhach de réir an bhealaigh amais, agus ní choinnítear ach an chéad fhoinse shonraithe do gach amháin.

- Ag am foilsithe, fágann `publish: false` i gceanntásc na foinse an bealach, an chomhpháirt, an foclóir agus an t-innéacs ilteangach comhfhreagrach as an áireamh. Nuair a dhéanann comhpháirteanna poiblí nó a dtaispeántais tagairt go díreach nó go hindíreach do dhréachtaí, liostálann an tógáil an slabhra spleáchais agus stopann sí.
- Nuair a bhíonn aistriúcháin ar leathanaigh fhoilsithe ar iarraidh, folamh nó marcáilte astu féin mar dhréacht, bailíonn an tógáil earráidí agus coimeádann sí an fillteán foilsithe bunaidh. Cuireann focail foclóra atá ar iarraidh bac ar fhoilsiú freisin.
- Mol forbairthe (`webc dev`): léirítear fós achoimre, an corph agus taispeáint do leathanaigh agus do chomhpháirteanna arna n-ainmniú mar `publish: false`, agus cuireann clós «Gan scaipeadh» ar an gcárta agus ar an teideal, ach ní théann siad isteach i `llms.txt`, `sitemap.xml` ná RSS. Ní imbronn aistriúcháin atá in easnamh ar bhrabhsáil teangacha atá ann cheana; nuair a bhrabhsaítear leathar nó bealach teanga blag gan aistriúchán, filltear 404.

## Innéacs Ioltragheachta

In `site.nt`, socraigh `url` mar lánseolán an tsuímh fhoirmiúil, mar shampla `https://webc.site`. Foilsíonn `page` agus `s3` an t-innéacs teanga agus léarscáil an tsuímh ar an suíomh príomha. Úsáideann an t-freastalaí forbartha conairí `page`. Ní tháirgeann an aip as líne ach `index.html` agus `app.js`.

- Liostáil `/llms.txt` ionchais innéise de réir teanga, leis an teanga cuirte i gcéad áit.
- Grúpaíonn `/zh/llms.txt` de réir doiciméid, blobh agus comhpháirte, agus liostáil teidil, achoimre agus seoltaí Markdown. Teangacha eile: cuir cód teanga cuí áit `zh`.
- Is í `/sitemap.xml` an t-ínéacs iomlán a chuirtear chun cuimhne ríomhaire. Tosaíonn gach teanga le comhad mar `/zh/sitemap.xml.gz`; nuair a sháraítear 50,000 seoladh nó 50 MiB tar éis dí-chomhbhrú, leanann sé ag gineáil eilíne mar `sitemap-2.xml.gz`. Ag suiteáil, seol comhaid gzip mar atá, chun díomhaireacht a sheachaint.
- Ní ghlacann gach taifeach léim léim an suímh seachas seoladh láithreáin ghréasáin chaighdeánach; liostaítear aistriúcháin inúsáidte agus `x-default` a thagraíonn do `lang.default`. Cuirtear `lastmod` isteach nuair a bhí eachtraíocht ag an bhfoinse. Níl eachtraíocht neamhspleách ag an aistriúchán, mar sin caoítear an réimse sin.

### Príomhábhar Markdown

Ní easpórtar an príomhábhar ach do leathanaigh a bhfuil comhad foinse acu. Baineann an tógáil na meiteashonraí ón gcinn; athúsáideann comhaid an stórais agus pictiúir seolán bunaithe `md`.

- Soláthraíonn `page` comhaid ar nós `/zh/index.md` agus `/zh/doc/dev.md` go díreach. Is féidir naisc a dhéanamh idir na príomhábhair trí na conairí seo.
- I ngleas S3, cuirtear an comhaid i gcóras eacmhaintí, le heochair `<hash>.md` agus le cineál `text/markdown; charset=utf-8`. Sainíonn an tógálaí seoladh an chomhaid ar dtús, ansin gineann sé návéartha agus innéacs a thagann salta ar an seoladh sin.
- Sa mhód `s3`, tagraíonn naisc idirleathanachta sna comhaid do na leathanaigh gréasáin i dteanga chomhfhreagairt, rud a chuireann cosc ar ainmneacha comhad dhá chomhad a bheith ag brath ar a chéile. Soláthraíonn an leathanach gréasáin seolán Markdown na leagain reatha.

Comhroinntítear tascanna lódáil mhoduile de réir uimh an amhairc idir an scáthán tosaigh agus na naisc ina dhiaidh sin. Nuair a athraítear alt, úsáidtear an cód amhairc atá lódáilte cheana arís; bíonn ábhar na leicne agus staid an t-áirithe faoi áireamh an leatháin reatha fós. Tar éis teip lódála, iarrfear an modúl arís ar an uaschomhtháthas eile.

Cuaíonn leathanaigh gréasán tré `rel="describedby"` le hinnéacs teanga, agus tré `rel="alternate" type="text/markdown"` leis an bhfoinséan. Nuair a athraíonn leathanach nó teanga, nuashonraítear seoladh comhshaoil, nasc teanga, achoimre roinneadh agus sonraí struchtúrtha in aghaidh a chéile. Marcáiltear leathanaigh 404 mar `noindex`.

Tagairt formáid: [tosca llms.txt](https://llmstxt.org/), [comhaontú léarscáil suímh](https://www.sitemaps.org/protocol.html) agus [treoir leathanaigh ioltragheachta Google](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Comhaid phoiblí

Freagraíonn `public/` i gcomhtháthán bun an tionscadail do bhunbhealach an tsuímh. Le linn forbartha, soláthraíonn Rsbuild na comhaid; cóipeáiltear iad ag `page` chuig an gcomhtháthán aschuir, agus sa mhód S3 léitear iad isteach i gcleacht oibiachtaí an phríomhshuímh. Ní bhíonn na comhaid seo i bhfeidhmchlár as líne.

- Léann an deilbhín suímh `logo.svg` i gcomhtháthán an tsuímh. I dtógáil áitiúil, cóipeáiltear an comhad foinse mar `public/favicon.svg`. Sa mhód S3, gineann sé oibiacht leis an ainm céanna in cuimhne. Gineann an dá mhód `favicon.ico`, PNG agus liosta an fheidhmchláir. Léann an brabhsálaí an deilbhín leatháin ó `/favicon.ico`.
- Agus freastalaí forbartha ag scanadh na mbealach, ní léitear ach an bunábhar; ní léitear an t-aistriúchán don teanga chomhfhreagrach go dtí go dtagtar ar leathanach, ar eolaire nó ar innéacs. Cuirtear an t-aistriúchán agus na torthaí aistriúcháin in easnamh sa taisce go dtí an chéad scanadh eile. Fós féin, seiceáiltear aistriúcháin gach leathanaigh sula bhfoilsítear iad.
- Comhcheanglaíonn an seirbhéas forbartha sábhálacha sna gnáth-ghníomharsáidí suímh, comhpháirte, agus leathnú laistigh de am gearr ina scán amháin. Gníomhaítear scáin go seicseatach; tar éis rathais, aithrithear an bealach. Nuair a bhfuil botún sa chumraíocht, coinnítear an leathán atá ann cheana; nuair a cheartófar agus sábhálfar arís, is féidir iarracht eile a dhéanamh.
- Faisc an t-áirí freastalaí forbairt na gcomhad íomhá bunaidh. Tar éis sábháil, athghinntear na híomhái go huathoibríneach agus tugtar fógra don pháipéar a athnuachaint. Mura féidir an SVG a pharsáil ar feadh tamaill, coinnítear an leagan roimhe seo den íomhá, agus leanfaidh sé ag nuashnú tar éis ceartaithe.
- Soláhraíonn litir-líosta an aipe íomhái trasnua agus íomhái ghearrtha do 192 agus 512 picteilín. Úsáideann íomhái ghearrtha agus íomhái scátháin Apple `favicon.bg` mar dhath cinn. Ciallaíonn `favicon.pad` fálta aon thaobh ar pháipéar 64 aonad, 12 de ghnáth. Caithfeadh íomhái ghearrtha fálta ar a laghad 14 a bheith acu, chun a chinntiú go mbeidh ceithre chúinne an patrún cearnógta sa [cearnóg slándáil chiorclach](https://www.w3.org/TR/appmanifest/#icon-masks) freisin.
- Seol na comhaid íomhá bunaidh, comhchomhtha an láithreáin agus comhaid phoiblí a chotháintear de láimh. Ní gá íomhái agus litir-líosta a ghinearáltaítear go huathoibríneach faoi `public/` a sheoladh; féach `.gitignore` ag fréamh an tionscainn do ainmneanna comhaid.
- Cruthaítear `robots.txt` in easnamh ar an gcéad tosú, agus coinnítear athruithe lámha ina dhiaidh. Nuair a athraíonn an t-ainm láithre, nuashuigh seoladh léarscáil an láithreáin sa chomhad sin go comhsyncrithe.
- Is féidir comhaid bailíochta dainm láithre a chur i `public/`. Gintear léarscáil an láithreáin agus RSS de réir na rúta; ní gá iad a chothabháil de láimh.

## Easpórtáil chúntach

Nuair a íocsaítear de réir cosáin, nochtar na comhéidreamhanna cúnta tógála seo a leanas freisin:

- `confLoad(options)` i `@webc.site/site/conf.js`: is iad na hairmegaistí `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; filleadh socrúchán an suímh normalaithe.
- Soláthraíonn `@webc.site/site/dev.js` réamhshocraithe feidhm túsú an fhearthóra forbartha; is iad na hairmegaistí `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `@webc.site/site/route.js` — `routeScan(conf)`: filleann sé `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Léitear príomhábhar leathanaigh a bhfuil comhad foinse aige trí `page.source.text(lang)`. In áit gairm `text.get(lang)` roimhe seo, glaoitear ar an bhfeidhm seo anois; agus an bhfuil aistriúchán ann á chinneadh, déantar comparáid le `undefined`.
- Tá [uirlis líne ordaithe](https://www.npmjs.com/package/@webc.site/cli) comhchomhtha le gach chomhghaird aistrithe agus foilsithe comhpháirte.
