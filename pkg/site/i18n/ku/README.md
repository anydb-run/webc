# Navbêna Avakirina Malperê

Rêçeya malperê, belgeyên Markdown, nîşandana pêkhateyan û çavkaniyên giştî wekî malpeke statîk a belavkirî ava dike, her wiha girêdanên karûbarî yên li gorî hewceyê barkêşandî, pakkên ziman, naxşeya malperê û nîşanên derxîne. Sê model: `page`, `app` û `s3` piştgirî dibin.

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
- `setUiDir(dir)` rêjeya pêkhateyan diyar dike, dema tune be `ui_dir` an `ui` ya di rêçeyê de bikarîne.
- `setFromLang(lang)` zmana çavkaniyê diyar dike, dema tune be `from` an `zh` ya di rêçeyê de bikarîne.
- `setMode(mode)` `page`, `app` an `s3` hilbijêre, bi temamî `page` e.
- `setOut(dir)` rêjeya kokê derxistinê diyar dike, dema tune be `out` ya di rêçeyê de bikarîne, derxistina rastîn li `<out>/<mode>` ye, `s3` bi zêde li jê `www` de ye. Avakirin dê rêjeya derxistina modela niha paşve bike.
- `setCacheDir(dir)` rêjeya kokê cashê diyar dike, bi temamî `.cache/webc-site` e.
- `setExt(ext)` firehiya rêça rûpelê diyar dike, bi temamî zîvok e, modela `app` bi hemû demê firehiyê zêde nake.
- `setImportmap(enable = true)` kontrol dike gelo nîqaşkirina veberanînê ya di rêçeyê de tê bikaranîn an na, bi temamî veqetandî ye.
- `setExtensionless(enable)` kontrol dike gelo firehiya çavkaniyên statîk tê paşguhkirin an na, dema tune be nirxa di rêçeyê de bikarîne, `s3` bi temamî paşguh dike.
- `setTran(enable)` kontrol dike gelo baskirina wergerandinê berî avakirinê tê bixwartin an na, dema tune be `tran` ya di rêçeyê de bikarîne.
- `setWriteHistory(enable = true)` kontrol dike gelo dîroka rûpelê tê nivîsandin an na, piştî girtinê tenê dîroka hebe di xwîne.

### Çavkaniyên Statîk

- `setCdnOut(dir)` rêjeya derxistina çavkaniyan diyar dike.
- `setCdnPrefix(prefix)` pêşgirê nexşeyê çavkaniyan diyar dike, xeta xêş ya dawî temam dike.
- `setSuffix(suffix)` firehiya yekane diyar dike, `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` û `setBinSuffix` bi tena serê xwe cûreyê çavkaniyê têkildar biguherînin.
- `setEmit(emit)` nivîsandina çavkaniyê bi taybetî. `emit(buf, kind, ext, hash)` nûnerên çavkaniyê, hejmara cûreyê, firehiya û hasha nûnerê werdigire, eleya çavkaniyê vedigerîne. Dema tune be li rêjeya çavkaniyan dinivîse, modela `s3` her wiha `upload(key, buf, mime)` dibixwîne.
- `setConcurrency(n = 16)` hejmara nivîsandinên serbest ên çavkaniyan diyar dike.

### Pêşberdan û Vegerandina Fonksiyonê

- `setPreview(enable)` piştrê avakirinê xizmeta pêşberdanê ya navxweyî dest pê dike.
- `setHost(host)` û `setPort(port)` navnîşan û portê guhdarîkirina pêşberdanê diyar dikin; eger bên berdê kirin, `preview.host` û `preview.port` ên di sazûmanîyê de tên bikaranîn.
- `setTranslate(translate)` fonksiyona wergerandinê qeyd dike. Eger wergerandin çalak bûbe, berî avakirinê `translate(conf)` tê bixwendan.
- `setPublish(publish)` fonksiyona belavkirina komponentan qeyd dike. Di modê `page` de `publish(conf, cacheDir, version)` tê bixwendan.

## Encamên Avakirinê

`await job.build()` kurtasiya vê avakirinê vedigere:

- `mode`: moda niha ya avakirinê.
- `out_dir` û `cdn_out_dir`: rêyên mutleq ên pûlana bingehîn a malperê û pûlana çavkaniyên statîk.
- `comp_li`: lîsteya navên komponentên beşdarî avakirinê.
- `lang_li`: lîsteya zimanên avakirinê.
- `route_li`: lîsteya rêyên derketina rûpelan, bê pêşgotina ziman.
- `lang_hash_li`: lîsteya heşeyên çavkaniyan `[i18n_hash, data_hash]` ji bo her zimanî.
- `pfx_li`: çar cure pêşgotinên çavkaniyan `[asset, data, i18n, font]`.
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

- `url` navnîşana bingehîn a malperê ye; `name`, `author` ji bo meta-zanyariyên rûpelê tên bikaranîn.
- `from`, `out`, `ui_dir`, `ext` nirxên bingehîn ên avakirinê peyda dikin û bi metodên kar dikin bên şikandin.
- `pug`, `view`, `i18n`, `entry`, `history`, `public` cihgiranên têkildarî pûlana malperê an pûlana bingehîn a proyeyê ne.
- `doc_comp` komponentên belgeyên Markdown diyar dike; bi destpêkê `Code`, `H1`, `Md`, `O`.
- `css` lîsteya tafta stîlên giştî ye; modê `app` wê berdê dike.
- `math.font` şablona fênta e ku bi peyamên formulahewin tê barkirin; `md` bingeha lînkên belgeyê, nêrînan û wêneyan, her wekî tevgera lînkên derve di pencereya nû de kontrol dike.
- `favicon` çavkaniya pelê îkona siteyê, renga paşîn, valahî, nav û renga tema kontrol dike; di moda `app` de ikon nayên çêkirin.
- `preview.host` û `preview.port` nirxên binerastî yên xizmeta pêşbînînê ne.
- `not_found.view` dîtina peyama 404 diyar dike; dema nehatibe diyarkirin, tê kontrolkirin ku `pug/404.pug` heye an na.

### Rêzandina armanc û weşan

Beşên `page`, `app` û `s3` rêzandina moda wan serli digihêjin; `publish` modula JS nîşan dide ku exporta binerastî wateya `{ page, app, s3 }` ye û serli rêzandina armanca guncaw tê hevbeşkirin.

- `prefix` pêşbûna nava çavkaniyên statîk diyar dike; di `page` de binerastî `/a/` e, di `s3` de divê nava ji jêre siteyê cuda were diyarkirin.
- `cdn_out` goşta derdana çavkaniyên statîk diyar dike; `suffix` paşbûna çavkaniyê diyar dike; `ext` beşa rêza peyaman diyar dike.
- `extensionless` kontrol dike ku paşbûna çavkaniyê were rakirin an na.
- `importmap` nîvgirîya girêdayî derve diyar dike. Nav û nava pelan divê her du bi `/` biqedin an jî her du bi `/` nebiqedin. Di moda `app` de divê hemû girêdayî berê werin kombandin; nîvgirîya import nayê bihêstin.
- `s3.upload` koda çavkaniyê, naver û cureyê MIME wergirtiye; ji bo barandina çavkaniyên statîk tê bikaranîn. Dema nehatibe diyarkirin, tenê li goşta herêmî tê nivîsîn.

### Navigasyon û rêzkirin

`nav` beşên navigasyonê pênase dike; her beşek `key`, `href` û biserûbê `match` dihewîne. `key` li ser koda wergerê ye, `href` rahê derdana peyama armanc e, `match` ji bo destnîşankirina beşa rojandî tê bikaranîn.

`route` çavkanî û derdana peyaman pênase dike; qadên her beşê wiha ne:

- `src`: şablona pelê çavkanî; `{lang}`, `{name}` û `{path}` piştgirî dike. Dema nehatibe nivîsîn, wekî peyamek tenê derdan tê hesibandin.
- `out`: şablona rahê derdan; tê de heman cihgirtinên `src` tên bikaranîn.
- `view`: navê dîtina renderingê; binerastî `doc` e.
- `ignore`: lîsteya navên pelan an rahên nîsbi yên ku tên paşguhkirin.
- `rss`: dema `true` be, li RSS-a binerastî tê zêdekirin; navê kanala jî tê nivîsîn.
- `back`: armancê vegerandinê; `out`, koda wergera `label` û `mode` (`all` an `mob`) dihewîne.
- `href_base`, `dir_base`, `img_base`: bingeha lînkên belgeyê, nêrînan û wêneyan serli digihêjin.
- `ext_blank`: kontrol dike ku lînkên derve di pencereya nû de tên vekirin an na.

Peyamên Markdown ên ku di Frontmatter de `publish: false` tê, tên paşguhkirin. Peyam li gorî rahê derdanê bi rêza aram tên rêzkirin; ji bo heman derdanê tenê yemîn çavkaniya wekhev tê bihêstin.

## Pelên giştî

`public/` li koka projeyê li ser raha koka siteyê ye. Di dema pêşkeftinê de, Rsbuild pelan rasterast pêşkêş dike; dema `page` û `s3` tên sazkirin, li koka siteyê tên kopîkirin. `app`-a offline van pelan dihewîne nake.

- Îkona siteyê binerastî ji `site/logo.svg` tê xwendin; bi `favicon.src` raha li gorî pelê rêzandina siteyê dikare were diyarkirin. Di dema sazkirinê de, pelê çavkanî wekî ku ye li `public/favicon.svg` tê kopîkirin, û `favicon.ico`, PNG û manifesta appê tên çêkirin. Gerêk îkona tabê ji `/favicon.ico` dixwîne.
- Serverê pêşkeftinê serdana pelê çavkaniya îkonê dike. Piştî ku were peyda kirin, bixweber îkonan dîsa çêdike û peyama nûjenkirina peyamê dişîne. Heke SVG bi demkî neyê xwendin, îkona dîrokî tê bihêstin; piştî sererastkirinê nûjenkirin bêdema didome.
- Manifesta appê ji bo 192 û 512 pîkselan li gorî xwe îkonên şefal û qutkirî peyda dike. Îkonên qutkirî û îkona baskirina Apple `favicon.bg` wekî renga paşîn bikar tînin. `favicon.pad` valahiya aliyekî li ser kanvaseya 64 yekeyan nîşan dide; binerastî 12 e. Îkonên qutkirî herî kêm 14 valahî dihêlin da ku çekuyên çar ên şekla çargoşe di [qada ewle ya dorbestî](https://www.w3.org/TR/appmanifest/#icon-masks) de bin.
- Pelê çavkaniya îkonê, rêzandina siteyê û pelên giştî yên bi destan parastî hatine commitkirin. Îkonên bixweber hatine çêkirin û manifesta appê li `public/` nayên commitkirin; navên pelan li `.gitignore` ya li koka projeyê hene.
- Di destpêka yemîn de `robots.txt` ya ku nîne tê çêkirin; piştre guherînên destan tên bihêstin. Dema domena biguhere, nava nexşeya siteyê ya tê de heman demê bike nû.
- Pelê piştrastkirina domena dikare li `public/` were danîn. Nexşeya siteyê û RSS li gorî rêzan tên çêkirin; pêdivî bi parastina destan tune.

## Exportên alîkar

Dema bi raha were importkirin, interfaceyên alîkar ên sazkirinê yên jêr jî tên hûrgildarkirin:

- `confLoad(options)` ya `@webc.site/site/conf.js`: parametre `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap` dihewînin; rêzandina siteyê ya nîmalîkirî vedigerîne.
- `@webc.site/site/dev.js` fonksiyona destpêkirina serverê pêşkeftinê wekî exporta binerastî peyda dike; parametre `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host` dihewînin.
- `routeScan(conf)` ya `@webc.site/site/route.js`: `{ comp_li, lang_li, page_li }` vedigerîne.
- `publicCopy({ public_dir, out_dir, worker_file })` ya `@webc.site/site/public.js` pelên giştî dikopî dike û Service Worker çêdike; `faviconWatch(conf, cache_dir, reload)` serdana pelê çavkaniya îkonê dike.
- `historyRead(csv_path)` ya `@webc.site/site/history.js` dîroka peyaman dixwîne; `historySync(csv_path, item_li, cwd, now_iso?)` dîrokê hevbeş dike û dinivîse.
- [Amela rêza fermanê](https://www.npmjs.com/package/@webc.site/cli) callbackên werger û weşandina beşeyan bi rê ve hatiye avakirin.
