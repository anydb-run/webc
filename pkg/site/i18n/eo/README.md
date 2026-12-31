# Interfaco por konstruado de retejo

Konstruu Markdown-dokumentojn kaj komponentajn demonstraĵojn al plurlingva statika retejo aŭ senretiga aplikaĵo. La reta retejo ofertas antaŭrenderitajn paĝojn, interaktivajn komponentojn ŝarĝatajn laŭbezone, dokumentaran indekson legeblan de modeloj kaj kunpremitan retejmapon.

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
- `setUiDir(dir)` specifas la komponentan katalogon; la defaŭlta valoro estas `ui`.
- `setFromLang(lang)` specifas la fontlingvon; se ĝi estas preterlasita, oni uzas `from` aŭ `zh` el la agordo.
- `setMode(mode)` elektas `page`, `app` aŭ `s3`; defaŭlte ĝi estas `page`.
- `setOut(dir)` agordas la eligan radikan direktorion de `page` kaj `app`. Dum konstruado enhavo skribatas en samnivelan provizoran direktorion; `<out>/<mode>` anstataŭatas nur post kiam paĝoj, rimedoj kaj komponentaj pakaĵoj ĉiuj estas prepartaj. La sendependa rimeda direktorio ŝaltatas kune; se la ŝaltilo malsukcesas, oni revenas al la antaŭa stato. En S3-reĝimo la eliga direktorio ne estas kreata aŭ purigata.
- `setCacheDir(dir)` specifas la radan kason direktorion; defaŭlte ĝi estas `.cache/webc-site`.
- `setImportmap(enable = true)` regas, ĉu uzi la importkartigon el la agordo; defaŭlte ĝi estas aktivigita.
- `setExtensionless(enable)` regas, ĉu preterlasi la etendaĵojn de statikaj rimedoj; se ĝi estas preterlasita, oni uzas la valoron el la agordo. En `s3` tio estas defaŭlte aktivigita.
- `setTran(enable)` regas, ĉu la traduka revenvoko estas alvokata antaŭ la konstruado. La reĝimo S3 defaŭlte preterlasas tradukadon; aliaj reĝimoj legas `tran` el la agordo.
- `setWriteHistory(enable = true)` regas, ĉu la paĝa historio estas skribata. La reĝimo S3 ĉiam uzas nurlegatan historion.

### Statikaj rimedoj

- `setCdnOut(dir)` agordas la eligan direktorion de rimedoj por loka konstruado.
- `setCdnPrefix(prefix)` agordas la antaŭprefikson de la rimedaj adresoj kaj aldonas ĉe la fino oblikv strekon.
- `setSuffix(suffix)` specifas unuigitan sufikson. `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` kaj `setBinSuffix` aparte superregas la respektivajn rimedtipojn.
- `setEmit(emit)` permesas personecigi la skribadon de statikaj rimedoj. La revenvoko ricevas `(buf, kind, ext, hash)` kaj redonas la rimedan ŝlosilon. Ŝlosiloj de Markdown devas konservi la sufikson `.md`.
- `setS3Hooks(false)` lasas eksternan publikigilon preni la du objekto-grupojn, preterlasante la publikigajn revenkukojn en la agordo.
- `setConcurrency(n = 16)` limigas la samtempecon de la skribaj revenkukoj por propraj rimedoj. La enkonstruitaj skriboj al memoro kaj disko plenumiĝas rekte.

### Antaŭrigardo kaj revenfunkcioj

- `setPreview(enable)` lanĉas lokan antaŭrigardan servon post la konstruado.
- `setHost(host)` kaj `setPort(port)` specifas la adreson kaj havenon, sur kiuj la antaŭrigardo aŭskultas; se ili estas preterlasitaj, oni uzas `preview.host` kaj `preview.port` el la agordo.
- `setTranslate(translate)` registras tradukfunkcion. Kiam traduko estas aktivigita, `translate(conf)` estas alvokata antaŭ la konstruado.
- `setPublish(publish)` registras la publikigan funkcion por komponentoj. Nur kiam `page` aktivigas komponentan vidon kaj ekzistas oficialaj komponentoj, alvokas `publish(conf, comp_li, version, dict_map)`. Skribu al `conf.out_dir` de ĉi-ta tasko. `dict_map` liveras jam analizitajn vortarojn laŭ komponentaj direktorioj.

## Ekstera publikigo

Importu `release` el `@webc.site/site`. Uzu `const [url, compile] = release(cwd)` por legi la adreson de la reto; post kiam la rimeda domajno kongruas, alvoku `await compile(cdn_prefix, progress)`. La opcia `progress` ricevas la nomon kaj nombron de la etapo.

Ambaŭ paŝoj uzas la saman unufojan legadon de `site.nt`. La konstruilo returnas `[assets, pages, lang_li]`; la alvokanto respondecas pri la alŝuto kaj preterlasas la publikigan revenokalon de la reto.

## Konstrurezultoj

Rutado, demonstrado kaj vortaroj uzas la saman publikigan amplekson. La montra reto skanas la oficialajn komponantojn kaj la enirejon de la reto; la negoca reto kolektas komponantojn nur laŭ la referencoj de la reto. Rekta aŭ nerekta referenco al bretaĵo raportas la dependan ĉenon. Servila rendado kaj distribuado de komponantoj reuzas la saman vortaron. Produktada konstruado rekte liveras la eniran fontkodon al la pakilo kaj legas skriptojn kaj stilojn el la dependa diagramo de la enirejo. Nur la disvolva servo kaj `webc gen` skribas al `site/.gen`.

`page` kaj `s3` uzas la saman procezon por generi ikonojn, statikajn dosierojn kaj servfadskriptojn. Statikaj dosieroj estas kontrolataj kune kun la stiloj en la agordo; mola ligo kiu celas bretaĵan rimedon interrompas la konstruadon. Diska konstruado rekte kopias ordinarajn statikajn dosierojn, kaj la generitaj ikonoj estas skribataj nur en la eligan katalogon. La komponanta pakaĵo de `page` rekte konsumas la elŝutan liston kaj dosierojn en la memoro. Ordinara negoca reto ne generas komponantan katalogon nek demonstran enirejon. `app` serias paĝajn datumojn laŭ lingvoj kaj, post la fino de la pakado, skribas la datumojn kiel parametrojn en la eksterretan skripton, evitante ke la pakilo analizu la tutretajn paĝajn datumojn.

`await job.build()` redonas resumon de la nuna konstruado:

- `mode`: la nuna konstrureĝimo.
- `page` kaj `app` redonas `out_dir` kaj `cdn_out_dir`.
- La reĝimo S3 returnas `s3: [assets, pages]`. Ili respektive korespondas al sendependa rimeda domajno kaj al la ĉefa reto, kaj estas konservataj laŭ objekta ŝlosilo kiel `[Buffer, MIME-tipo, kompleta resumo?]`. La enkonstruita rimed-skribilo liveras kompletan rezumon por reuzo de la publikigilo; la rezumojn de paĝoj kaj de propraj skribrezultoj kalkulas la publikigilo. La ŝlosilo de la ĉefpaĝo estas `index.html`; la ŝlosiloj de lingvaj ĉefpaĝoj kaj dokumentoj havas formon kiel `zh` aŭ `zh/doc/dev`, kaj la tipo estas `text/html; charset=utf-8`.
- `comp_li`: listo de la nomoj de la komponentoj inkluzivitaj en la konstruado.
- `lang_li`：Listo de la lingvoj de ĉi tiu retejo, ordigita laŭ la sinsekvo de la lingva menuo.
- `route_li`: listo de la eligitaj paĝaj vojrutoj, sen la lingvaj antaŭprefiksoj.
- `lang_hash_li`: listo de rimedaj hashoj por ĉiu lingvo, en la formo `[i18n_hash, data_hash]`.
- `cdn_prefix` estas la komuna antaŭmetaĵo de rimedaj adresoj por skriptoj, datumoj, vortaroj kaj tiparoj.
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

- `url` estas la radadreso de la retejo; `name` kaj `author` estas uzataj por paĝaj metainformoj.
- `from` specifas la fontan lingvon. La konstruilo trovas paĝojn en la katalogo de tiu lingvo, legas la publikigan staton kaj registras la modifotempojn de la originalaj tekstoj.
- `lang.default` difinas la lingvon uzatan, kiam vizitanto ne havas kongruan lingvon; la defaŭto estas `en`, kaj ĝi devas troviĝi en la lokuma lingvolisto. Kiam oni aliras paĝon sen lingva antaŭsufikso, unue kongruas al la konservita elekto, poste al la lingvo de la retumilo, kaj fine al `lang.default`.
- `lang.order` difinas la lingvojn metitajn supre laŭ la ordo de la listo. En la supra ekzemplo, angla kaj simpla ĉina estas metitaj supre; la saman lingvon oni povas indiki nur unufoje, kaj neaktivigitaj lingvoj estas saltitaj.
- La ceteraj lingvoj estas ordigitaj laŭ la endehavita ordigo, kaj propraj lingvoj laŭ siaj kodoj estas metitaj fine. Kiam `lang.order` estas forlasita, ĉiuj lingvoj sekvas la endehavitan ordigon. La konstruilo rekte generas la ordigitan `LANG_LI`; la ordigo ne ŝanĝas `lang.default`.
- `out` specifas la eligan radikan katalogon.
- `li` Konfiguru la supran baron per eksteraj ligiloj laŭ la skriba sinsekvo. La ŝlosilnomoj komenciĝas per minuskla litero kaj povas enhavi minusklajn literojn, ciferojn, strekojn kaj subtirojn; ili respondas al la ikonklasoj de [LinkMenu](https://webc.site/zh/ui/LinkMenu). La valoro estas kompleta HTTP- aŭ HTTPS-adreso. Se ĝi estas lasata malplena, la enirejo estas kaŝata; se ekzistas nur unu elemento, la ligilo estas malfermita rekte.
- Ŝablonoj, vortaroj, enirpunktoj kaj historiaj registroj troviĝas respektive en `pug/`, `i18n/`, `entry/` kaj `history.csv` sub la reteja katalogo.
- `doc_comp` specifas la komponentojn uzatajn por Markdown-dokumentoj; defaŭlte ili estas `Code`, `H1`, `Md` kaj `O`.
- `css` estas listo de tutmondaj stiltabuloj; en la reĝimo `app` ĝi estas ignorata.
- `math.font` estas la tipararo ŝarĝata por paĝoj enhavantaj formulojn, `md` regas la bazajn adresojn por dokumentaj ligiloj, enhavtabelo kaj bildoj, kaj la konduton de eksteraj ligiloj malfermitaj en nova fenestro.
- `favicon` regas la fontdosieron, fondon, blankspacon, nomon kaj temkoloron de la reteja ikono; reĝimo `app` ne generas ikonon.
- `preview.host` kaj `preview.port` estas la defaŭltaj valoroj de la antaŭrigarda servo.
- Defaŭte la endehavita `pug/404.pug` kaj `view/http404.js` estas uzataj por rendi la paĝon 404; oni povas superŝradi ĉe `site/pug/404.pug` aŭ `site/view/http404.js`, aŭ malŝalti per `not_found: false` en `site.nt`.

### Cella konfiguro kaj publikigo

La sekcioj `page`, `app`, `s3` respektive kovras la agordaĵojn de la respektivaj reĝimoj; la dosiero `publish.js` en la reteja dosierujo perdefaŭlte eksportas la objekton `{ page, app, s3 }`, kiu kunfandas kun la kongrua celagordaĵo.

- `prefix` starigas la antaŭsufikson de statikaj rimedoj; por `page` ĝi estas defaŭlte `/a/`, por `s3` ĝi devas esti adreso de alia fonto ol la retejo.
- `cdn_out` agordas la lokan rimedan direktorion, uzatan nur por loka eligo. `suffix` agordas la rimedan sufikson. Markdown ĉiam konservas `.md`.
- `extensionless` regas ĉu la sufiksoj de rimedoj estas preterlasataj.
- `importmap` starigas mapadon de eksteraj dependaĵoj. Kaj nomoj kaj adresoj aŭ ĉiuj finiĝu per `/`, aŭ neniu el ili finiĝu per `/`. Reĝimo `app` devas antaŭe paki ĉiujn dependaĵojn; importaj mapoj ne povas resti.
- En `publish.js` agordu `s3.publish(assets, pages)`. La konstruilo kolektas la kompletan liston en memoro kaj atendas la finon de la publikigaj revenkukoj. Ambaŭ objekto-grupoj uzas vojojn kiel ŝlosilojn kaj `[Buffer, MIME-tipo]` kiel valorojn. Se revenkukoj ne estas agorditaj, okazas nur konstruado.
- S3 generas kaj kunpremas HTML-on laŭ lingvoj. Ligiloj al pluraj lingvoj estas skribataj en la retejmapon.
- La grafikaĵo de la unua ekrano estas konservita en [wait.svg](../../src/svg/wait.svg). Dum la konstruado nur unu SVG estas enliniigita; `.W:before` kaj `.W:after` kune uzas la saman `data:`-adreson, do neniu plia bildopeto estas bezonata. Du ringoj rotacias je malsamaj rapidecoj, tiel ke la interna rando aspektas fluanta. Ŝanĝo de la grafikaĵo influos ĉiujn HTML-dokumentojn, kiuj uzas ĝin.
- La fiksa enirpunkto `/B.js` unue registras la importan mapadon, poste samtempe ŝargas la stilojn kaj modulajn skriptojn. Post kiam ĉiuj petoj finiĝas, ĝi forigas la klason `W` de `body`. Kiam la sistemo estas agordita por redukti dinamajn efikojn, la grafikaĵo restas senmova; kiam skriptoj estas malŝaltitaj, ĝi rekte montras la statikan ĉeftekston.
- Publikante, agordu `Content-Type` laŭ la objekta tipo. Unue alŝutu la hachajn rimedojn. Dum la unua konekto, unue skribu `B.js`, poste ordinarajn paĝojn kaj la ĉefpaĝon. Dum postaj publikigoj, post la ĉefpaĝo ŝanĝu al `B.js`. Por `/B.js` agordu `Cache-Control: no-store` kaj igu la CDN-on kaj la laborajn fadenon de la servo preteriri la bufradon.
- `webc site s3 --preview` liveras paĝojn kaj statikajn rimedojn rekte el memoro, preterlasante la publikigajn revenkukojn. Krom la radika vojo, adresoj finiĝantaj per obuso 301-reorientas al la sama adreso sen la fina obuso, konservante la serĉparametrojn.

### Navigado kaj vojrutoj

Por interna navigado laŭ la ruteno oni determinas la bezonatan flankpanelon; la ĉefa enhavo kaj la flankpanelo legatas paralele. Por la sama adreso la flankpanelo kaj la serĉo kunuzas la subvojan peton, kiu ĉesiĝas nur post la foriro de la lasta leganto. Senkonektaj aplikaĵoj rekte legas la enkorpigitajn datumojn.

`nav` kaj `route` ambaŭ uzas la eldonvojon `out` kiel ŝlosilon; la eroj en `nav` aperas en la supra baro laŭ sia skriba ordo, kaj la elstarigado prenas la statan antaŭsufikson de `out` (ekz. `doc/{path}` kongruas kun `doc` kaj `doc/*`). La `nav`-eroj kun lokomarkiloj devas eksplike indiki `href` (ekz. `href: doc`).

La eroj subtenas la jenajn kampojn:

- `i18n`: uzata nur de `nav`, korespondanta tradukŝlosilo, defaŭlte prenas `out`.
- `href`: uzata nur de `nav`, celvojo de la navigilinko, defaŭlte prenas `out`.
- `src`: fonta dosiertemplomo, subtenas `{lang}`, `{name}` kaj `{path}`. Se omite, konsiderata kiel virtuala paĝo nur kun eldono.
- `view`: nomo de la rendervido, defaŭlte `doc`.
- `ignore`: listo de dosiernomoj aŭ relativaj vojrutoj por ignori.
- `rss`: se metita al `true`, aldonita al la defaŭlta RSS; oni ankaŭ povas enskribi kanalnomon.
- `back`: revena celo, enhavanta `out`, tradukŝlosilon `i18n` kaj `mode` (`all` aŭ `mob`).
- `href_base`, `dir_base`, `img_base`: superregas la bazajn adresojn por dokumentaj ligiloj, enhavtabelo kaj bildoj.
- `ext_blank`: superregas ĉu eksteraj ligiloj malfermiĝu en nova fenestro.

La dokumentaj vojoj uniforme uzas `doc/{path}` kun `href: doc`:

- `README.md` kunfundiĝos en la dosieruman vojon (la radika `README.md` eldoniĝos kiel `doc`, la subdosieruma `<dir>/README.md` eldoniĝos kiel `doc/<dir>`).
- Se la sitajo difinas `doc/*`-vojon enhavantan `{lang}`, ĝi devas deklari flankan panelan ordojn en `<doc_root>/index.nt`, kiu ne estu malplena (subtenante platajn listojn aŭ enmetitajn mapojn; eroj povas forlasi la `.md`-sufikson). Manke aŭ malplene ĝi rekte ĉesigos la konstruadon.
- Se `index.nt` omitas `README`, la dokumenta ĉefpaĝo `doc` daŭre fiksitas je la komenco; ne-listigitaj paĝoj aldoniĝos laŭ voja alfabeto ĉe la fino.
- Se `name.md` en subdosierujo, post forigo de frontmatter, enhavas nur unu unu-nivelan titolon (`# 标题`), ĝi funkcios kiel la grupa etikedo de tiu dosierujo kaj ne generos sendependan paĝon; se la traduko mankas, oni revenos al la fonta lingva titolo. `name.md` kun teksta enhavo daŭre traktatas kiel ordinara paĝo.

Paĝoj estas stabile ordigitaj laŭ la elira vojo; por sama eliro nur la unua kongrua fonto estas retenata.

- Dum publikigo, `publish: false` en la kapo de la fonta teksto ekskludas la koncernajn vojojn, komponentojn, vortarojn kaj multlingvajn indeksojn. Se publika komponento aŭ ĝia demonstrado rekte aŭ nerekte citas drafton, la konstruado listigas la dependecan ĉenon kaj haltas.
- Kiam la traduko de jam publikigita paĝo mankas, estas malplena aŭ aparte markita kiel drafto, la konstruado kolektas erarojn kaj konservas la antaŭan publikigan direktorion. Ankaŭ manko de vortoj en la vortaro malpermesas la publikigon.
- Evolua reĝimo (`webc dev`): paĝoj kaj komponentoj markitaj per `publish: false` daŭre montras la priskribon, la korpon kaj la demonstracion, kaj portetas la etikedon «Nepublikigita» sur la kartoj kaj en la titoloj, sed ne eniras en `llms.txt`, `sitemap.xml` kaj RSS. Mankantaj tradukoj ne malhelpas la rulumadon de la ekzistantaj lingvoj; aliro al netradukita dokumenta aŭ bloga lingva vojo rezultas en 404.

## Plurlingva indekso

En `site.nt` metu `url` al la plena adreso de la oficiala retejo, ekzemple `https://webc.site`. Kaj `page` kaj `s3` publikigas lingvajn indeksojn kaj retejmapojn en la ĉefretejo. La disvolva servilo uzas la vojojn de `page`. Senkonektaj aplikaĵoj eldonas nur `index.html` kaj `app.js`.

- `/llms.txt` listigas la indeksajn enirpunktojn laŭ lingvoj, kun la defaŭlte alirata lingvo ĉe la komenco.
- `/zh/llms.txt` grupigas enhavon laŭ dokumentoj, blogoj kaj komponentoj, kaj listigas titolojn, resumo kaj Markdown-adresojn. Por aliaj lingvoj, anstataŭigu `zh` per la koncerna lingvokodo.
- `/sitemap.xml` estas la ĝenerala indekso submetata al serĉiloj. Por ĉiu lingvo la generado komenciĝas per dosiero kiel `/zh/sitemap.xml.gz`; kiam la nombro de URL-oj superas 50,000 aŭ la malkunpremita grandeco superas 50 MiB, oni plu generas fragmentojn kiel `sitemap-2.xml.gz`. Dum deplojo la gzip-dosieroj estas provizataj senŝanĝe por eviti plian kunpremadon.
- Ĉiu registro en la lokummapo enhavas nur la kanonikan URL-adreson, listas disponeblajn tradukojn kaj `x-default` direktitan al `lang.default`. Se la fonta teksto havas historion, `lastmod` estas enskribita. Ĉar tradukoj ne havas sendependajn modifregistrojn, tiu kampo estas forlasita.

### Markdown-korpo

Nur paĝoj kun fontdosieroj eksportas la korpon. La konstruado forigas la ĉefajn metadatojn; repositoriadosieroj kaj bildoj reuzas la bazadreson de `md`.

- `page` rekte disponigas dosierojn kiel `/zh/index.md` kaj `/zh/doc/dev.md`. La korpoj povas interligi sin per tiuj vojoj.
- La S3-reĝimo metas la ĉefan enhavon en la rimedkolekton, kun la ŝlosilo `<hash>.md` kaj la tipo `text/markdown; charset=utf-8`. La konstruilo unue determinas la adreson de la ĉefa enhavo, poste generas paĝojn kaj indeksojn, kiuj referencas tiun adreson.
- En la reĝimo `s3`, la dokumentinterligoj en la korpo indikas al la retpaĝoj de la koncerna lingvo, evitante ke la dosiernomoj de du dokumentoj dependu unu de la alia. La retpaĝoj provizas la adresojn de la Markdown-dokumentoj de la nuna versio.

La unua ekrano kaj la postaj navigoj dividan komunan modulŝarĝtaskon laŭ la vid-nombroj. Ĉe ŝanĝo de artikolo, la jam ŝarĝita vidoskribo estas reuzata; la paĝenhavo kaj la ŝtato de ŝovigo restas sub administrado de la nuna paĝo. Post malsukceso de ŝarĝo, la sekva navigo denove petos la modulon.

Retapaĝoj per `rel="describedby"` ligas al la lingva indekso, kaj per `rel="alternate" type="text/markdown"` ligas al la ĉefa enhavo. Kiam paĝo aŭ lingvo estas ŝanĝata, la normigita adreso, reciprokaj lingvaj ligiloj, kundivida resumo kaj strukturitaj datumoj estas ĝisdatigitaj samtempe. La 404-paĝo estas markita kiel `noindex`.

Por formato, konsultu la [proponon pri llms.txt](https://llmstxt.org/), la [protokolon pri retejmapoj](https://www.sitemaps.org/protocol.html) kaj la [gvidlinion de Google pri plurlingvaj retapaĝoj](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Publikaj dosieroj

La `public/` en la radika direktorio de la projekto respondas al la radika vojo de la retejo. Dum disvolvado Rsbuild liveras la dosierojn; `page` kopias ilin al la eliga direktorio, kaj la reĝimo S3 legas ilin en la objektkolekton de la ĉefa retejo. Senkonektaj aplikaĵoj ne enhavas ĉi tiujn dosierojn.

- La reteja ikono estas legata el `logo.svg` en la reteja direktorio. Lokala konstruado kopias la fontdosieron kiel `public/favicon.svg`. La reĝimo S3 generas en memoron objekton kun la sama nomo. Ambaŭ reĝimoj ankaŭ generas `favicon.ico`, PNG-dosierojn kaj aplikan manifeston. La retumilo legas la foliumilan ikonon el `/favicon.ico`.
- Dum la skanado de la rutenoj la disvolva servilo legas nur la fontan tekston; la tradukon de la koncerna lingvo ĝi legas nur ĉe aliro al paĝo, katalogo aŭ indiko. Tradukoj kaj rezultoj pro mankanta traduko kaŝmemoriĝas ĝis la sekva skanado. Antaŭ la publikigo daŭre kontrolatas la tradukoj de ĉiuj paĝoj.
- La disvolva servilo fandas en unu skanon la konservojn, faritajn en mallonga tempo, en la direktorioj de la retejo, komponentoj kaj etendoj. La skano plenumiĝas laŭorde; post sukceso la ŝirmo ŝanĝiĝas. Se la agordo enhavas eraron, la ekzistantaj paĝoj restas; post korekto kaj denova konservado oni povas riprovi.
- La disvolva servilo aŭskultas la fontdosieron de la ikono. Post konservado la ikono estas aŭtomate regenerata kaj la paĝo estas sciigita pri refreŝiĝo. Se la SVG provizore ne povas esti analizuota, la antaŭa versio de la ikono estas konservata; post korekto oni daŭrigas la ĝisdatigon.
- La aplikaĵa manifestejo providas je 192 kaj 512 pikseloj respektive travideblan ikonon kaj tranĉeblan ikonon. Tranĉeblaj ikonoj kaj Apple-tuŝekranaj ikonoj uzas `favicon.bg` kiel fondon. `favicon.pad` indikas unuflankan blankspacon sur kanvaso de 64 unuoj, defaŭlte 12. Tranĉeblaj ikonoj devas havi almenaŭ 14 da blankspaco, por ke la kvar anguloj de kvadrata bildo restu ene de la [cirkla sekureca zono](https://www.w3.org/TR/appmanifest/#icon-masks).
- Sendu al la deponejon la fontdosieron de la ikono, la retejan konfiguron kaj la permane prizorgatajn publikajn dosierojn. La aŭtomate generitaj ikonoj kaj aplikaĵaj manifestejoj sub `public/` ne bezonas esti sendataj; iliaj dosiernomoj estas listigitaj en `.gitignore` en la projektradiko.
- Je la unua startigo mankanta `robots.txt` estas kreata; poste permane faritaj ŝanĝoj estas konservataj. Ĉe domajna ŝanĝo bonvolu samtempe ĝisdatigi la adreson de la reteja mapo en ĝi。
- Dosieron por domajna kontrolo oni povas meti en `public/`. La reteja mapo kaj RSS estas generataj laŭ la vojrutoj kaj ne bezonas permane prizorgi.

## Helpaj eksportoj

Kiam oni importas laŭ vojruto, ankaŭ jenaj helpaj konstruaj interfacoj estas disponeblaj:

- `@webc.site/site/conf.js` havas `confLoad(options)`: la parametroj inkluzivas `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless` kaj `importmap`; la funkcio returnas normaligitan retejan konfiguron.
- `@webc.site/site/dev.js` defaŭlte eksportas funkcion por lanĉi la disvolvan servilon; la parametroj inkluzivas `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port` kaj `host`.
- En `@webc.site/site/route.js`, `routeScan(conf)` returnas `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Paĝoj havantaj fontan dosieron legas la ĉefan enhavon per `page.source.text(lang)`. Lokoj, kiuj antaŭe vokis `text.get(lang)`, nun vokas tiun funkcion; por determini la ekziston aŭ mankon de traduko, komparu kun `undefined`.
- La [komandlinia ilo](https://www.npmjs.com/package/@webc.site/cli) jam estas agordita por revokoj pri tradukado kaj publikigo de komponantoj.
