# Interfaco por konstruado de retejo

Konstruu la retejan agordon, la Markdown-dokumentojn, la komponentajn demonstraĵojn kaj la publikajn rimedojn en deponeblan statikan retejon, kaj samtempe eligu laŭbezone ŝarĝatajn interaktivajn insulojn, lingvopakaĵojn, retejmapojn kaj ikonojn. Subtenas la tri reĝimojn `page`, `app` kaj `s3`.

Importu `init` el `@webc.site/site` kaj pasigu al ĝi la radan direktorion de la projekto. Ĉiu voko de `init(cwd)` kreas sendependan taskon. Laŭbezone alvoku `setXxx`, poste plenumu `await job.build()`. Defaŭlte oni legas `site/site.nt` kaj la konstrureĝimo estas `page`. Ĉiuj agordaj metodoj redonas la aktualan taskon, do ili povas esti ĉenitaj.

## Uzo

La demonstraĵo devenas de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Konstruu eligon de statikaj paĝoj, sen plenumi tradukon aŭ skribadon de historio
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Taskaj metodoj

### Enigoj kaj konstrureĝimoj

- `init(cwd = process.cwd())` kreas sendependan konstrutaskon.
- `setConf(path)` specifas la retejan agorddosieron; se ĝi estas preterlasita, oni legas `site/site.nt`.
- `setSiteDir(dir)` specifas la retejan direktorion; defaŭlte ĝi estas `site`.
- `setUiDir(dir)` specifas la direktorion de komponentoj; se ĝi estas preterlasita, oni uzas `ui_dir` aŭ `ui` el la agordo.
- `setFromLang(lang)` specifas la fontlingvon; se ĝi estas preterlasita, oni uzas `from` aŭ `zh` el la agordo.
- `setMode(mode)` elektas `page`, `app` aŭ `s3`; defaŭlte ĝi estas `page`.
- `setOut(dir)` specifas la radan eligan direktorion; se ĝi estas preterlasita, oni uzas `out` el la agordo. La efektiva eligo troviĝas en `<out>/<mode>`, kaj en `s3` ankaŭ en `www` sub ĝi. La konstruado forigas la eligan direktorion de la nuna reĝimo.
- `setCacheDir(dir)` specifas la radan kason direktorion; defaŭlte ĝi estas `.cache/webc-site`.
- `setExt(ext)` agordas la etendaĵon de paĝaj vojrutoj; defaŭlte ĝi estas malplena ĉeno. En la reĝimo `app` etendaĵoj neniam estas aldonataj.
- `setImportmap(enable = true)` regas, ĉu uzi la importkartigon el la agordo; defaŭlte ĝi estas aktivigita.
- `setExtensionless(enable)` regas, ĉu preterlasi la etendaĵojn de statikaj rimedoj; se ĝi estas preterlasita, oni uzas la valoron el la agordo. En `s3` tio estas defaŭlte aktivigita.
- `setTran(enable)` regas, ĉu antaŭ la konstruado alvoki la tradukadan revenfunkcion; se ĝi estas preterlasita, oni uzas `tran` el la agordo.
- `setWriteHistory(enable = true)` regas, ĉu skribi la paĝan historion; se ĝi estas malaktivigita, oni nur legas la jam ekzistantan historion.

### Statikaj rimedoj

- `setCdnOut(dir)` agordas la eligan direktorion por rimedoj.
- `setCdnPrefix(prefix)` agordas la antaŭprefikson de la rimedaj adresoj kaj aldonas ĉe la fino oblikv strekon.
- `setSuffix(suffix)` specifas unuigitan sufikson. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` kaj `setBinSuffix` aparte superregas la respektivajn rimedtipojn.
- `setEmit(emit)` permesas personecigi la skribadon de rimedoj. `emit(buf, kind, ext, hash)` ricevas la enhavon, tipon, etendaĵon kaj enhavan hashon de rimedo, kaj redonas ĝian ŝlosilon. Se ĝi estas preterlasita, la rimedo estas skribata en la rimedan direktorion; en la reĝimo `s3` ankaŭ estas alvokata `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` agordas la nombron de samtempaj skribadoj de rimedoj.

### Antaŭrigardo kaj revenfunkcioj

- `setPreview(enable)` lanĉas lokan antaŭrigardan servon post la konstruado.
- `setHost(host)` kaj `setPort(port)` specifas la adreson kaj havenon, sur kiuj la antaŭrigardo aŭskultas; se ili estas preterlasitaj, oni uzas `preview.host` kaj `preview.port` el la agordo.
- `setTranslate(translate)` registras tradukfunkcion. Kiam traduko estas aktivigita, `translate(conf)` estas alvokata antaŭ la konstruado.
- `setPublish(publish)` registras publikigan funkcion por komponentoj. En la reĝimo `page` estas alvokata `publish(conf, cacheDir, version)`.

## Konstrurezultoj

`await job.build()` redonas resumon de la nuna konstruado:

- `mode`: la nuna konstrureĝimo.
- `out_dir` kaj `cdn_out_dir`: la absolutaj vojoj al la reteja radodirektorio kaj la direktorio de statikaj rimedoj.
- `comp_li`: listo de la nomoj de la komponentoj inkluzivitaj en la konstruado.
- `lang_li`: listo de la lingvoj uzataj en la konstruado.
- `route_li`: listo de la eligitaj paĝaj vojrutoj, sen la lingvaj antaŭprefiksoj.
- `lang_hash_li`: listo de rimedaj hashoj por ĉiu lingvo, en la formo `[i18n_hash, data_hash]`.
- `pfx_li`: la antaŭprefiksoj de la kvar rimedtipoj: `[asset, data, i18n, font]`.
- `font_math_key`: la adreso de la matematikaj tiparoj uzataj en paĝoj enhavantaj formulojn; se tiaj paĝoj ne ekzistas, ĝi estas malplena ĉeno.
- `emit_cnt` kaj `dedup_cnt`: la nombroj de skribitaj kaj post deduplikado konservitaj rimedoj.
- `page_count`: la nombro de normaligitaj paĝoj, sen lingvaj kopioj kaj rekuraj paĝoj.
- `any_math`: indikanto, ĉu ekzistas paĝoj bezonantaj ŝargi matematikajn tiparojn.
- `favicon_generated`: indikanto, ĉu la reteja ikono estis regenerita dum ĉi tiu konstruado.
- Kiam antaŭrigardo estas aktivigita, ankaŭ estas redonataj `url` kaj `server`; fermu la servon per `server.stop()`.

## Reteja agordo

La defaŭlta agordo devenas de `site/site.nt`. La bazaj kampoj estas:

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

- `url` estas la radadreso de la retejo; `name` kaj `author` estas uzataj por paĝaj metainformoj.
- `from`, `out`, `ui_dir` kaj `ext` donas defaŭltajn valorojn por la konstruado, kiuj povas esti superregataj de taskaj metodoj.
- `pug`, `view`, `i18n`, `entry`, `history` kaj `public` estas lokoj relative al la reteja direktorio aŭ la projekta radodirektorio.
- `doc_comp` specifas la komponentojn uzatajn por Markdown-dokumentoj; defaŭlte ili estas `Code`, `H1`, `Md` kaj `O`.
- `css` estas listo de tutmondaj stiltabuloj; en la reĝimo `app` ĝi estas ignorata.
- `math.font` estas la tipararo ŝarĝata por paĝoj enhavantaj formulojn, `md` regas la bazajn adresojn por dokumentaj ligiloj, enhavtabelo kaj bildoj, kaj la konduton de eksteraj ligiloj malfermitaj en nova fenestro.
- `favicon` regas la fontdosieron, fondon, blankspacon, nomon kaj temkoloron de la reteja ikono; reĝimo `app` ne generas ikonon.
- `preview.host` kaj `preview.port` estas la defaŭltaj valoroj de la antaŭrigarda servo.
- `not_found.view` specifas la vidon de la 404-paĝo; se ĝi estas preterlasita, oni kontrolas ĉu `pug/404.pug` ekzistas.

### Cella konfiguro kaj publikigo

`page`, `app`, `s3` sekcioj respektive superregas la konfigurojn de la samnomaj reĝimoj; la JS-modulo indikita de `publish` defaŭlte eksportas objekton `{ page, app, s3 }`, kiu estas kunfandita en la koncernan celan konfiguron.

- `prefix` starigas la antaŭsufikson de statikaj rimedoj; por `page` ĝi estas defaŭlte `/a/`, por `s3` ĝi devas esti adreso de alia fonto ol la retejo.
- `cdn_out` starigas la eligkatalogon por statikaj rimedoj, `suffix` starigas la sufikson de rimedoj, `ext` starigas la etendaĵon de paĝaj vojrutoj.
- `extensionless` regas ĉu la sufiksoj de rimedoj estas preterlasataj.
- `importmap` starigas mapadon de eksteraj dependaĵoj. Kaj nomoj kaj adresoj aŭ ĉiuj finiĝu per `/`, aŭ neniu el ili finiĝu per `/`. Reĝimo `app` devas antaŭe paki ĉiujn dependaĵojn; importaj mapoj ne povas resti.
- `s3.upload` akceptas la ŝlosilon, enhavon kaj MIME-tipon de rimedo por alŝuti statikajn rimedojn. Se ĝi estas preterlasita, oni skribas nur al la loka katalogo.

### Navigado kaj vojrutoj

`nav` difinas navigajn erojn; ĉiu enhavas `key`, `href` kaj opcan `match`. `key` respondas al tradukŝlosilo, `href` estas la eligvojruto de la celpaĝo, `match` servas por determini ĉu la nuna ero estas emfazita.

`route` difinas la fonton kaj eliron de paĝoj; la kampoj de ĉiu ero estas jenaj:

- `src`: ŝablono de la fontdosiero, subtenanta `{lang}`, `{name}` kaj `{path}`. Se preterlasita, la paĝo estas rigardata kiel nur havanta eliron.
- `out`: ŝablono de la eligvojruto, kiu povas uzi la samajn loktenilojn kiel `src`.
- `view`: nomo de la rendervido, defaŭlte `doc`.
- `ignore`: listo de dosiernomoj aŭ relativaj vojrutoj por ignori.
- `rss`: se metita al `true`, aldonita al la defaŭlta RSS; oni ankaŭ povas enskribi kanalnomon.
- `back`: revenocelo, enhavanta `out`, tradukŝlosilon `label` kaj `mode` (`all` aŭ `mob`).
- `href_base`, `dir_base`, `img_base`: superregas la bazajn adresojn por dokumentaj ligiloj, enhavtabelo kaj bildoj.
- `ext_blank`: superregas ĉu eksteraj ligiloj malfermiĝu en nova fenestro.

Markdown-paĝoj kun `publish: false` en Frontmatter estas preterlasataj. Paĝoj estas stabile ordigitaj laŭ iliaj eligvojrutoj; por sama eliro konserviĝas nur la unua kongrua fonto.

## Publikaj dosieroj

`public/` en la radiko de la projekto korespondas al la radika vojruto de la retejo. Dum disvolvo Rsbuild rekte liveras la dosierojn; dum konstruo de `page` kaj `s3` ili estas kopiataj al la radika katalogo de la retejo. Senreta `app` ne enhavas ĉi tiujn dosierojn.

- La reteja ikono estas defaŭlte legata el `site/logo.svg`; oni povas uzi `favicon.src` por indiki relativan vojruton al la reteja konfigurdosiero. Dum konstruo la fontdosiero estas senŝanĝe kopiata kiel `public/favicon.svg`, kaj generiĝas `favicon.ico`, PNG-versioj kaj aplikaĵa manifestejo. Retumilo legas la folselon ikonon el `/favicon.ico`.
- La disvolva servilo aŭskultas la fontdosieron de la ikono. Post konservado la ikono estas aŭtomate regenerata kaj la paĝo estas sciigita pri refreŝiĝo. Se la SVG provizore ne povas esti analizuota, la antaŭa versio de la ikono estas konservata; post korekto oni daŭrigas la ĝisdatigon.
- La aplikaĵa manifestejo providas je 192 kaj 512 pikseloj respektive travideblan ikonon kaj tranĉeblan ikonon. Tranĉeblaj ikonoj kaj Apple-tuŝekranaj ikonoj uzas `favicon.bg` kiel fondon. `favicon.pad` indikas unuflankan blankspacon sur kanvaso de 64 unuoj, defaŭlte 12. Tranĉeblaj ikonoj devas havi almenaŭ 14 da blankspaco, por ke la kvar anguloj de kvadrata bildo restu ene de la [cirkla sekureca zono](https://www.w3.org/TR/appmanifest/#icon-masks).
- Sendu al la deponejon la fontdosieron de la ikono, la retejan konfiguron kaj la permane prizorgatajn publikajn dosierojn. La aŭtomate generitaj ikonoj kaj aplikaĵaj manifestejoj sub `public/` ne bezonas esti sendataj; iliaj dosiernomoj estas listigitaj en `.gitignore` en la projektradiko.
- Je la unua startigo mankanta `robots.txt` estas kreata; poste permane faritaj ŝanĝoj estas konservataj. Ĉe domajna ŝanĝo bonvolu samtempe ĝisdatigi la adreson de la reteja mapo en ĝi。
- Dosieron por domajna kontrolo oni povas meti en `public/`. La reteja mapo kaj RSS estas generataj laŭ la vojrutoj kaj ne bezonas permane prizorgi.

## Helpaj eksportoj

Kiam oni importas laŭ vojruto, ankaŭ jenaj helpaj konstruaj interfacoj estas disponeblaj:

- `confLoad(options)` en `@webc.site/site/conf.js`: parametroj inkluzivas `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`; returnas normaligitan retejan konfiguron.
- `@webc.site/site/dev.js` defaŭlte eksportas funkcion por lanĉi la disvolvan servilon; parametroj inkluzivas `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` en `@webc.site/site/route.js`: returnas `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` en `@webc.site/site/public.js` kopias publikajn dosierojn kaj konstruas Service Worker; `faviconWatch(conf, cache_dir, reload)` aŭskultas la fontdosieron de la ikono.
- `historyRead(csv_path)` en `@webc.site/site/history.js` legas la paĝan historion; `historySync(csv_path, item_li, cwd, now_iso?)` kunfandas kaj skribas la historion.
- La [komandlinia ilo](https://www.npmjs.com/package/@webc.site/cli) jam estas agordita por revokoj pri tradukado kaj publikigo de komponantoj.
