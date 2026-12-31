# Navbêna Avakirina Malperê

Belgeyên Markdown û nîşandanên pêkhateyan wekî malperek statîk a pirzimanî an sepanek offline avadike. Malpera serhêl rûpelên pêş-derxistî, pêkhateyên interaktif ên li gorî daxwazê, nîşandeka belgeyê ya ku model dikare bixwîne û nexşeya malperê ya bi kompresyon pêşkêş dike.

Ji `@webc.site/site` re `init` bixwîne, rêjeya kokê projeyê bide. Her `init(cwd)` karûbateke serxwebû çêdike. Li gorî hewceyê `setXxx` bixwîne paşê `await job.build()` bike. Bi temamî `site/site.nt` di xwîne, modela avakirinê `page` e. Hemû rêbazên mîmûnî karkirina niha vedigerîne, dikare bi zincîrî were bikaranîn.

## Bikaranîn

Nîşandan ji [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js) tê:

```js
import { init } from '@webc.site/site'

// Derxistina rûpelên statîk ava dike, wergerandin û nivîsandina dîrokê nake
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Rêbazên Karûbatê

### Têketin û Modela Avakirinê

- `init(cwd = process.cwd())` karûbateke serxwebû ya avakirinê çêdike.
- `setConf(path)` rêçeya malperê diyar dike, dema tune be `site/site.nt` di xwîne.
- `setSiteDir(dir)` rêjeya malperê diyar dike, bi temamî `site` e.
- `setUiDir(dir)` rêjika pêkhateyan diyar dike, nirxa wê ya bingehîn `ui` e.
- `setFromLang(lang)` zmana çavkaniyê diyar dike, dema tune be `from` an `zh` ya di rêçeyê de bikarîne.
- `setMode(mode)` `page`, `app` an `s3` hilbijêre, bi temamî `page` e.
- `setOut(dir)` peldanka bingehîn a derketinê ya `page` û `app` diyar dike. Dema avakirinê, di peldankeke demkî ya heman astê de tê nivîsîn; tenê piştî ku rûpel, çavkanî û pakêtên pêkhateyan bi temamî amade bin, `<out>/<mode>` tê guhertin. Peldankên çavkaniyên serbixwe bi hev re tên veguherandin; heke veguherandin têk biçe, rewş vedigere berê. Di modê S3 de peldanka derketinê nayê afirandin an paqijkirin.
- `setCacheDir(dir)` rêjeya kokê cashê diyar dike, bi temamî `.cache/webc-site` e.
- `setImportmap(enable = true)` kontrol dike gelo nîqaşkirina veberanînê ya di rêçeyê de tê bikaranîn an na, bi temamî veqetandî ye.
- `setExtensionless(enable)` kontrol dike gelo firehiya çavkaniyên statîk tê paşguhkirin an na, dema tune be nirxa di rêçeyê de bikarîne, `s3` bi temamî paşguh dike.
- `setTran(enable)` kontrol dike ka berî avakirinê fonksiyona vegerandina wergerê tê gazîkirin an na. Modê S3 bi xweber wergerê derbas dike; modên din `tran` a di mîhengê de dixwînin.
- `setWriteHistory(enable = true)` kontrol dike ka dîroka rûpelan tê nivîsandin an na. Modê S3 her tim tenê dîrokê dixwîne.

### Çavkaniyên Statîk

- `setCdnOut(dir)` rêjeya derketinê ya çavkaniyên avakirina herêmî diyar dike.
- `setCdnPrefix(prefix)` pêşgirê nexşeyê çavkaniyan diyar dike, xeta xêş ya dawî temam dike.
- `setSuffix(suffix)` firehiya yekane diyar dike, `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` û `setBinSuffix` bi tena serê xwe cûreyê çavkaniyê têkildar biguherînin.
- `setEmit(emit)` nivîsandina çavkaniyên statîk bi awayekî xwerû diyar dike. Fonksiyona vegerandinê `(buf, kind, ext, hash)` werdigire û mifteya çavkanî vedigerîne. Mifteyên Markdown divê paşgira `.md` biparêzin.
- `setS3Hooks(false)` dihêle ku belavkerê derveyî du komên objektan bigire û paşveçûna belavkirinê ya di mîhengê de derbas bike.
- `setConcurrency(n = 16)` hejmara pêkveçûna paşveçûnên nivîsandina çavkaniyên taybet sînordar dike. Nivîsandina navxweyî ya bîr û dîskê rasterast tê pêkanîn.

### Pêşberdan û Vegerandina Fonksiyonê

- `setPreview(enable)` piştrê avakirinê xizmeta pêşberdanê ya navxweyî dest pê dike.
- `setHost(host)` û `setPort(port)` navnîşan û portê guhdarîkirina pêşberdanê diyar dikin; eger bên berdê kirin, `preview.host` û `preview.port` ên di sazûmanîyê de tên bikaranîn.
- `setTranslate(translate)` fonksiyona wergerandinê qeyd dike. Eger wergerandin çalak bûbe, berî avakirinê `translate(conf)` tê bixwendan.
- `setPublish(publish)` fonksiyona weşandina pêkhateyan qeyd dike. Tenê dema ku `page` dîmendera pêkhateyan çalak bike û pêkhateyên fermî hebin, `publish(conf, comp_li, version, dict_map)` tê gazîkirin. Ji kerema xwe `conf.out_dir` ya vê peywirê binivîsin. `dict_map` li gorî peldanka pêkhateyan peyvnameya analîzkirî peyda dike.

## Weşandina derveyî

Ji `@webc.site/site` `release` bîne. Bi `const [url, compile] = release(cwd)` navnîşana malperê bixwîne, piştî têkiliya domena çavkaniyan `await compile(cdn_prefix, progress)` bang bike. `progress`-a bijarte nav û hejmara qonaxan wergire.

Her du gav heman xwendina `site.nt` parve dikin. Avaker `[assets, pages, lang_li]` vedigire; aliyê bangker berpirsiyariya barikirinê digire û paşveçûna weşandina malperê derbas dike.

## Encamên Avakirinê

Rêçûn, nîşandan û lîstik heman qada weşandinê parve dikin. Malpera nîşandanê ji pêkhateyên fermî û deriyê malperê skan dike; malpera kar tenê pêkhateyan li gorî referansên malperê berhev dike. Referansên rasterast an nerasterast ên taslakê zincîra girêdayîbûnê ragihînin. Renderkirina aliyê serverê û belavkirina pêkhateyan heman koma lîstikan ji nû ve bi kar tînin. Avakirina hilberê rasterast koda destpêkê dide pakêkerê û skript û şêwazan ji nexşeya girêdayîbûna destpêkê dixwîne. Tenê xizmeta pêşxistinê û `webc gen` dinivîsin `site/.gen`.

`page` û `s3` heman pêvajoya çêkirina îkonan, pelên statîk û skriptên têlên xizmetê parve dikin. Pelên statîk bi şêwazên di mîhengê de li hev tên kontrolkirin; girêdanên nerm ên ber bi çavkaniyên taslakê ve avakirinê rawestînin. Avakirina dîskê pelên statîk ên asayî rasterast kopî dike; îkonên çêkirî tenê ber bi peldanka derketinê ve tên nivîsandin. Pakêta pêkhateyên `page` rasterast lîsteya daxistinê û pelên di bîranînê de dixwe. Malperên kar ên asayî peldanka pêkhateyan an deriyê nîşandanê çênakin. `app` daneyên rûpelan li gorî her zimanê bi rêzê serialîze dike; piştî qedandina pakêtkirinê daneyan wekî parametre dinivîse skripta offline, da ku pakêker neçar nemîne daneyên hemû rûpelên malperê şîrove bike.

`await job.build()` kurtasiya vê avakirinê vedigere:

- `mode`: moda niha ya avakirinê.
- `page` û `app` `out_dir` û `cdn_out_dir` vedigerînin.
- Modêla S3 `s3: [assets, pages]` vedigire. Her yek ji wan bi rêzê bi domena çavkaniyên serbixwe û malpera sereke re têkildar in; bi mifteya objeyê `[Buffer, cureya MIME, kurtasiya temam?]` tên hilanîn. Nivîskarê çavkaniyên hundirîn kurtasiya temam peyda dike da ku weşîner bikar bîne; kurtasiyên encamên rûpelan û nivîskarên taybet ji aliyê weşîner ve tên hesabkirin. Mifteya rûpela sereke `index.html` e; mifteyên rûpelên sereke yên zimanî û belgeyan bi awayê `zh` an `zh/doc/dev` in, û cureya wan `text/html; charset=utf-8` e.
- `comp_li`: lîsteya navên komponentên beşdarî avakirinê.
- `lang_li`：Lîsteya zimanên vê malperê, li gorî rêza menûya zimanî rêzkirî ye.
- `route_li`: lîsteya rêyên derketina rûpelan, bê pêşgotina ziman.
- `lang_hash_li`: lîsteya heşeyên çavkaniyan `[i18n_hash, data_hash]` ji bo her zimanî.
- `cdn_prefix` pêşgirê navnîşana çavkaniyan e ku ji bo skript, daneyan, ferhengan û fîntan bi hev re tê bikaranîn.
- `font_math_key`: navnîşana fonta matematîkê ya rûpelên bi formulayî; heke formulayî nebin, rêze vala ye.
- `emit_cnt` û `dedup_cnt`: hejmara çavkaniyan piştî tomarkirin û jêbirina dubarekirinan.
- `page_count`: hejmara rûpelên standart, bê nusxeyên ziman û rûpelên rawestandinê.
- `any_math`: ka rûpel hene ku fonta matematîkê lê hewce bikin.
- `favicon_generated`: ka sembola malperê di vê carê de nû hatiye çêkirin.
- Dema ku pêşberdan çalak bûbe, `url` û `server` jî tên veguhestin; bi `server.stop()` xizmet tê girtin.

## Sazûmaniya Malperê

Sazûmaniya bingehîn ji `site/site.nt` tê. Qadên bingehîn:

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

- `url` navnîşana bingehîn a malperê ye; `name`, `author` ji bo meta-zanyariyên rûpelê tên bikaranîn.
- `from` zimanê çavkanî diyar dike. Avaker ji rêjika wê zimanî rûpelan vedibîne, rewşa weşanê dixwîne û dema guhertina dawî ya nivîsa orîjînal tomar dike.
- `lang.default` zimanê ku dema navxwe zimanekî hevgirtî nîne tê bikaranîn diyar dike; bîkarnanîna bingehîn `en` e û divê di lîsteya zimanên sitayê de hebe. Dema safekî bê pêşgira zimanî tê sererandin, berî her tiştî hilbijartina tomarkirî tê hevgirtin, paşê zimanê gerê tê hevgirtin, û dawiyê `lang.default` tê bikaranîn.
- `lang.order` li gorî rêza lîsteyê zimanên li jor diyar dike. Mînak a jor zimanê îngilîzî û çînakî sadde li jor dixe; heman ziman tenê carekê tê diyarkirin û zimanên ne-çalakkirî tên derbazkirin.
- Zimanên mayî li gorî rêza hundurîn rêz digirin; zimanên xwerû li gorî kodê xwe li dawî rêz digirin. Gava `lang.order` bê hişandin, hemû ziman li gorî rêza hundurîn rêz digirin. Avaker rasterast `LANG_LI` ya rêzkirî çêdixe; rêzkirin `lang.default` guhêr nade.
- `out` rêjika bingehîn a derxistinê diyar dike.
- `li` li gorî rêza nivîsandinê girêdanên derveyî yên pola jorîn saz dike. Navên mifteyan bi tîpên biçûk dest pê dikin û dikarin tîpên biçûk, hejmar, tire û xalên jêrîn dihewînin; ew bi navên klasiyên îkonê yên [LinkMenu](https://webc.site/zh/ui/LinkMenu) re têkildar in. Nirx divê navnîşaneke temam a HTTP an HTTPS be. Heke vala were hiştin, dergeh tê veşartin; heke tenê yek hebe, girêdan rasterast tê vekirin.
- Şablon, ferheng, xala destpêkê û dîrok bi rêz li rêjika `pug/`、`i18n/`、`entry/`、`history.csv` di bin rêjika malperê de ne.
- `doc_comp` komponentên belgeyên Markdown diyar dike; bi destpêkê `Code`, `H1`, `Md`, `O`.
- `css` lîsteya tafta stîlên giştî ye; modê `app` wê berdê dike.
- `math.font` şablona fênta e ku bi peyamên formulahewin tê barkirin; `md` bingeha lînkên belgeyê, nêrînan û wêneyan, her wekî tevgera lînkên derve di pencereya nû de kontrol dike.
- `favicon` çavkaniya pelê îkona siteyê, renga paşîn, valahî, nav û renga tema kontrol dike; di moda `app` de ikon nayên çêkirin.
- `preview.host` û `preview.port` nirxên binerastî yên xizmeta pêşbînînê ne.
- Bi awayê bingehîn, `pug/404.pug` û `view/http404.js` ên hundurîn ji bo nîşandana rûyê 404 têne bikaranîn; dikarin li `site/pug/404.pug` an `site/view/http404.js` ya herêmî bên ser-nivîsîn, an jî di `site.nt` de `not_found: false` bên danîn ji bo girtinê.

### Rêzandina armanc û weşan

Beşên `page`, `app` û `s3` sererastiyên modên têkildar peydar dikin; `publish.js` di peymara malperê de bi awayekî default objeya `{ page, app, s3 }` derdixe û yekbûna wê li ser sererastiya armancê ya têkildar çêdike.

- `prefix` pêşbûna nava çavkaniyên statîk diyar dike; di `page` de binerastî `/a/` e, di `s3` de divê nava ji jêre siteyê cuda were diyarkirin.
- `cdn_out` rêjeya herêmî ya çavkaniyan diyar dike, tenê ji bo derketina herêmî tê bikaranîn. `suffix` paşgira çavkaniyan diyar dike. Markdown her tim `.md` diparêze.
- `extensionless` kontrol dike ku paşbûna çavkaniyê were rakirin an na.
- `importmap` nîvgirîya girêdayî derve diyar dike. Nav û nava pelan divê her du bi `/` biqedin an jî her du bi `/` nebiqedin. Di moda `app` de divê hemû girêdayî berê werin kombandin; nîvgirîya import nayê bihêstin.
- Di `publish.js` de `s3.publish(assets, pages)` mîheng bikin. Avaker lîsteya temam di bîrê de berhev dike û li benda temamkirina paşveçûna belavkirinê dimîne. Di her du komên objektan de rêwek wekî mifte û `[Buffer, cureya MIME]` wekî nirx tê bikaranîn. Ger paşveçûn nehatibe mîhengkirin, tenê avakirin tê kirin.
- S3 li gorî zimanan HTML diafirîne û kompres dike. Girêdanên pirzimanî di nexşeya malperê de tên nivîsandin.
- Grafîka dîmendera yekem li [wait.svg](../../src/svg/wait.svg) tê parastin. Di dema avakirinê de tenê yek SVG tê hundirxistin, `.W:before` û `.W:after` heman navnîşana `data:` parve dikin, lê daxwaza wêneyeke zêde pêwîst nîne. Du xeleq bi lezên cuda dizivirin, da ku qiraxa hundirîn hesteke herikînê bide. Guherandina grafîkê hemû HTML-ên ku wê bi kar tînin diguherîne.
- Deriyê sabît `/B.js` pêşî nexşeya importê tomara dike, paşê şêwe û skrîptên modulê bi hevdemî bar dike. Piştî ku hemû daxwaz qediyan, çîna `W` ji `body` tê rakirin. Dema ku pergal ji bo kêmkirina bandorên dînamîk were sazkirin, grafîk rawestiya ye, û dema ku skrîpt were astengkirin, naveroka statîk rasterast tê nîşandan.
- Di dema weşandinê de li gorî cureya objeyê `Content-Type` were danîn. Pêşî çavkaniyên heşê bar bikin. Di têketina yekem de pêşî `B.js` binivîsin, paşê rûpelên asayî û rûpela sereke binivîsin. Di weşandinên paşîn de piştî rûpela sereke `B.js` biguherînin. Ji bo `/B.js` `Cache-Control: no-store` saz bikin û bihêlin CDN û têlên xebitandinê yên xizmetê pêvajoya depokirinê derbas bikin.
- `webc site s3 --preview` rûpel û çavkaniyên statîk rasterast ji bîrê pêşkêş dike û paşveçûna belavkirinê derbas dike. Ji bilî rêya kokê, navnîşanên ku bi xêza kevanê dawî dike bi 301 ber bi navnîşanên bê xêza kevanê ya dawiyê ve tên guheztin û parametreyên lêpirsînê tên parastin.

### Navigasyon û rêzkirin

Di nav malperê de, aliyê pêwîst li gorî rêçê tê diyarkirin; naverok û aliyê bi paralel tên xwendin. Ji bo heman navnîşê, aliyê û lêgerîn daxwazên li ser rê bi hev re parve dikin; daxwaz tenê piştî ku xwendina dawî ji cihê xwe derkeve tê rawestandin. Sepana li derveyî torê rasterast daneyên hundirê ve tê xwendin.

`nav` û `route` herdu rêya derketinê `out` wekî kîlîd bikar tînin; beşên di `nav` de bi rêza nivîsînê li serlêkê derdikevin, ronîkirinê hevsengiyê pêşgûya statîk a `out` digire (mînak `doc/{path}` bi `doc` û `doc/*` re hevseng e). Beşên `nav` yên ku cihguhêz di wan de heye divê `href` diyar bikin (mînak `href: doc`).

Her beş van qadan piştgirî dide:

- `i18n`: tenê ji alî `nav` ve tê bikaranîn, kîlîda werguhêzînê ya têkildar, bi domahî `out` digire.
- `href`: tenê ji alî `nav` ve tê bikaranîn, rêya derketinê ya armancê ya girêdana navigasyonê, bi domahî `out` digire.
- `src`: şablona pelê çavkaniyê, `{lang}`, `{name}` û `{path}` piştgirî dide. Gava bihejînin wekî rûpela vîrtuel a tenê derketinê tê hesibandin.
- `view`: navê dîtina renderingê; binerastî `doc` e.
- `ignore`: lîsteya navên pelan an rahên nîsbi yên ku tên paşguhkirin.
- `rss`: dema `true` be, li RSS-a binerastî tê zêdekirin; navê kanala jî tê nivîsîn.
- `back`: armancê vegerê, tê de `out`, kîlîda werguhêzînê `i18n` û `mode` (`all` an `mob`) hene.
- `href_base`, `dir_base`, `img_base`: bingeha lînkên belgeyê, nêrînan û wêneyan serli digihêjin.
- `ext_blank`: kontrol dike ku lînkên derve di pencereya nû de tên vekirin an na.

Rêyên belgeyê bi awayekî yekgirtî `doc/{path}` û `href: doc` bikar tînin:

- `README.md` dê bi rêyên pergalan re were yekkirin (`README.md` ya pergalê bingehîn wekî `doc` derdikeve, `<dir>/README.md` ya pergalê jêrîn wekî `doc/<dir>` derdikeve).
- Heke cih rêya `doc/*` ya ku `{lang}` dihewîne diyar kiriye, divê li `<doc_root>/index.nt` de rêza navnîşana alî ya ne-vala were diyarkirin (lîsteya rûn an nîqaşê navxweyî tê piştgirîkirin, beş dikarin paşbenda `.md` bihînin). Gera neyên dîtin an vala bin, avakirin rasterast tê rawestandin.
- Gava `index.nt` `README` bihejîne, rûpela sereke ya belgeyê `doc` hîn jî li serê lîsteyê bi sabît dimîne; rûpelên ku di lîsteyê de ne tên li dawiya bi rêza alfabeyî ya rêyê zêdekirin.
- `name.md` di pergalê jêrîn de, heke piştî ji holê rabûna frontmatter tenê serekeya yekemîn (`# 标题`) dihewîne, wekî nîşana koma wê pergalê tê bikaranîn û rûpela serbixwe nayê afirandîn; dema werguhêstinê tune be, vegerîna serekeya zimanê çavkaniyê. `name.md` ya ku nûser dihewîne hîn jî wekî rûpela asayî tê kirandin.

Rûpel li gorî rêya derketinê bi awayekî aram tên rêzkirin; ji heman derketinê tenê çavkaniya yekem a tê dehatin tên parastin.

- Dema weşandinê, `publish: false` di serê nivîsa çavkanî de rêya têkildar, pêkhate, ferheng û nîşaneya pirzimanî ji weşandinê derdixe. Dema pêkhateyek eşkere an nîşandana wê rasterast an nerasterast referansa taslakan bike, avakirin zincîra girêdayîbûnan rêz dike û rawestîna wê pêk tîne.
- Dema wergera rûpelekê ku hatiye weşandin tune be, vala be an bi serê xwe wekî taslak were nîşankirin, avakirin hemû xeletiyan kom dike û peldanka weşandina berê diparêze. Kêmîna peyvan di ferhengê de jî weşandinê asteng dike.
- Moda pêşveçûnê (`webc dev`): Rûpel û komponentên wekî `publish: false` nîşankirî hîn jî kurtasî, navoka sereke û demoyan nîşan didin, û li qertê û sernavê nîşana "Ne belavbûyî" lê tê dan, lê di `llms.txt`, `sitemap.xml` û RSS de nakevin. Wergirên tunebûyî sergûna zimanan ên heyî bandor nakin; dema rêya zimanî ya belgeyê an blogê ku wergir nehatibe kirin tê serlêkirin, 404

## Nîşandeka pirzimanî

Di `site.nt` de `url` wekî navnîşana tevahî ya malpera fermî, wekî `https://webc.site`, saz bikin. `page` û `s3` herdu jî nîşandera zimanî û nexşeya malperê li ser malpera sereke belav dikin. Servera pêşxistinê rêya `page` bi kar tîne. Sepana ji derveyî torê tenê `index.html` û `app.js` derdixe.

- `/llms.txt` xalên destpêkê yên nîşandekê li gorî zimanan rêz dike; zimanê ku bi awayê bingehîn tê gihîştin ser lîsteyê cih digire.
- `/zh/llms.txt` li gorî belge, blog û pêkhateyan kom dike û sernav, danasîn û navnîşana Markdownê rêz dike. Ji bo zimanên din, `zh` bi koda zimanê têkildar tê guhertin.
- `/sitemap.xml` nîşandeka giştî ye ku ji bo motorên lêgerînê tê şandin. Her ziman ji dosyeyên wek `/zh/sitemap.xml.gz` dest pê dike; dema hejmara navnîşanan ji 50,000 derbas bibe an mezinahiya piştî vekirinê ji 50 MiB zêdetir bibe, parçeyên din ên wek `sitemap-2.xml.gz` tên çêkirin. Dema bicihkirinê, dosyeyên gzipê bi awayê xwe yên orîjînal pêşkêş bikin da ku careke din neyên kompreskirin.
- Her teyxeka nexşeya sitayê tenê navnîşa mezin a safên tomarkirî kom dike, wergerên erêdar rêz dike û `x-default` nîşan dide ku ber bi `lang.default` ve ye. Dema berçavahejî di çavkanî de hebe, `lastmod` tê nivîsîn. Werger guherîna serbixwe nîne; ji ber vê yê ev qîmet tê hişandin.

### Naveroka sereke ya Markdown

Tenê rûpelên ku dosyeya çavkanîyê heye naveroka sereke derdixin. Di avakirinê de metadataya serê tê rakirin; dosyeyên depoyê û wêneyan rêya bingehîn a `md` ji nû ve bi kar tînin.

- `page` rasterast dosyeyên wekî `/zh/index.md`, `/zh/doc/dev.md` peyda dike. Naverokên sereke dikarin bi van rêyan bi hev ve girêdayî bibin.
- Di moda S3 de naveroka sereke di komê çavkaniyan de tê danîn; navê mifteyê `<hash>.md` e û cureya wê `text/markdown; charset=utf-8` e. Avaker pêşî rêya naveroka sereke diyar dike, paşê rûpel û nîşaneya ku bi wê rêyê ve girêdayî ye diafirîne.
- Di moda `s3` de, girêdanên navbera belgeyên di naveroka sereke de ber bi rûpelên webê yên zimanê têkildar ve diçin, da ku navên dosyeyên du belgeyan bi hev ve girêdayî nebin. Rûpela webê navnîşana Markdown a guhertoya heyî peyda dike.

Di ekranê destpêkê û rêberiya paşîn de, peywira barkirina modulê li gorî hejmara dîtinê tê parvekirin. Dema gotar tê guhertin, koda dîtinê ya berê hatiye barkirin ji nû ve tê bikaranîn; naverok û rewşa girêdana rûpelê hîn jî ji aliyê rûpela heyî ve têne rêvebirin. Piştî têkçûna barkirinê, di rêberiya paşîn de modul dê ji nû ve bê daxwazkirin.

Rûpelên webê bi `rel="describedby"` ber bi nîşandeka zimanî ve û bi `rel="alternate" type="text/markdown"` ber bi naveroka sereke ve têne nîşandan. Dema rûpel an ziman tê guhertin, navnîşana standard, girêdanên navberê yên zimanî, kurtasiya parvekirinê û daneyên avahîdar bi hev re tên nûkirin. Rûpela 404 wek `noindex` tê nîşankirin.

Ji bo referansa formatê, [pêşniyara llms.txt](https://llmstxt.org/)、[protokola nexşeya malperê](https://www.sitemaps.org/protocol.html) û [rêberiya Google ya rûpelên pirzimanî](https://developers.google.com/search/docs/specialty/international/localized-versions) bibînin.

## Pelên giştî

`public/` a di rêjeya bingehîn a projeyê de bi rêya bingehîn a malperê ve girêdayî ye. Di dema pêşxistinê de Rsbuild pelan peyda dike; `page` wan kopî dike rêjeya derketinê, û modê S3 wan dixwîne nav koma objektan a malpera sereke. Sepanên offline van pelan nanegirin.

- Îkona malperê `logo.svg` a di rêjeya malperê de dixwîne. Avakirina herêmî pelê çavkaniyê wekî `public/favicon.svg` kopî dike. Modê S3 di bîranînê de objektê bi heman navê çêdike. Her du mod jî `favicon.ico`, PNG û nûştera sepanê çêdikin. Gerok îkona pêlê ji `/favicon.ico` dixwîne.
- Servera pêşxistînê dema rêçan dişopîne tenê nivîsa çavkanî dixwîne; wergera zimanê têkildar tenê dema rûpel, peldank an nîşan were serlêdan tê xwendin. Hem werger hem encamên wergera kêm heta şopandina paşê tên depokirin. Berî weşandinê, wergera hemû rûpelan dîsa tê kontrolkirin.
- Sêrvîsê pêşxistinê, di nav demeke kurt de, hilanînên di peldanka malperê, pêkhateyan û berfirehkirinan de di yek skankirinê de kom dike. Skankirin bi rêzê tê pêkanîn û piştî serkeftinê rêberî tê guhertin. Dema mîheng xelet be, rûpela heyî tê parastin; piştî sererastkirinê, tenê ji nû ve hilîne da ku hewlê bidomînî.
- Serverê pêşkeftinê serdana pelê çavkaniya îkonê dike. Piştî ku were peyda kirin, bixweber îkonan dîsa çêdike û peyama nûjenkirina peyamê dişîne. Heke SVG bi demkî neyê xwendin, îkona dîrokî tê bihêstin; piştî sererastkirinê nûjenkirin bêdema didome.
- Manifesta appê ji bo 192 û 512 pîkselan li gorî xwe îkonên şefal û qutkirî peyda dike. Îkonên qutkirî û îkona baskirina Apple `favicon.bg` wekî renga paşîn bikar tînin. `favicon.pad` valahiya aliyekî li ser kanvaseya 64 yekeyan nîşan dide; binerastî 12 e. Îkonên qutkirî herî kêm 14 valahî dihêlin da ku çekuyên çar ên şekla çargoşe di [qada ewle ya dorbestî](https://www.w3.org/TR/appmanifest/#icon-masks) de bin.
- Pelê çavkaniya îkonê, rêzandina siteyê û pelên giştî yên bi destan parastî hatine commitkirin. Îkonên bixweber hatine çêkirin û manifesta appê li `public/` nayên commitkirin; navên pelan li `.gitignore` ya li koka projeyê hene.
- Di destpêka yemîn de `robots.txt` ya ku nîne tê çêkirin; piştre guherînên destan tên bihêstin. Dema domena biguhere, nava nexşeya siteyê ya tê de heman demê bike nû.
- Pelê piştrastkirina domena dikare li `public/` were danîn. Nexşeya siteyê û RSS li gorî rêzan tên çêkirin; pêdivî bi parastina destan tune.

## Exportên alîkar

Dema bi raha were importkirin, interfaceyên alîkar ên sazkirinê yên jêr jî tên hûrgildarkirin:

- `confLoad(options)` di `@webc.site/site/conf.js` de: parametreyên wê `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`out`、`cdn_out`、`cdn_prefix`、`suffix`、`mode`、`extensionless`、`importmap` in û mîhengên malperê yên standardkirî vedigere.
- `@webc.site/site/dev.js` bi awayê bingehîn fonksiyona destpêkirina servera pêşxistinê derdixe; parametreyên wê `cwd`、`conf`、`site_dir`、`ui_dir`、`from_lang`、`cache_dir`、`port`、`host` in.
- Di `@webc.site/site/route.js` de `routeScan(conf)`: `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }` vedigere. Rûpelên ku dosyeya çavkanî heye naverokê bi `page.source.text(lang)` dixwînin. Cihên ku berê `text.get(lang)` bang dikirin, niha vê fonksiyonê bang dikin; ji bo diyarkirina hebûn an nebûna wergerê, bi `undefined` re tên berawirdkirin.
- [Amela rêza fermanê](https://www.npmjs.com/package/@webc.site/cli) callbackên werger û weşandina beşeyan bi rê ve hatiye avakirin.
