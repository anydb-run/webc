# Interfeys ng pag-build ng site

Gumawa ng multilingual static site o offline application mula sa mga dokumentong Markdown at demo ng component. Ang online na site ay naglalarawan ng mga pre-rendered na pahina, interactive na component na nalo-load nang kailangan, document index na nababasa ng mga model, at compressed na sitemap.

I-import ang `init` mula sa `@webc.site/site` at ipasa ang root directory ng proyekto. Ang bawat tawag sa `init(cwd)` ay lumilikha ng isang hiwalay na task. Pagkatapos tawagin ang `setXxx` ayon sa kailangan, isagawa ang `await job.build()`. Sa default, binabasa ang `site/site.nt` at ang build mode ay `page`. Ang lahat ng setting method ay nagbabalik ng kasalukuyang task, kaya maaari itong i-chain.

## Paggamit

Ang demo ay mula sa [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// I-build ang output ng static page nang hindi isinasagawa ang pagsasalin at pagsulat ng history
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Mga method ng task

### Input at build mode

- Ang `init(cwd = process.cwd())` ay lumilikha ng isang hiwalay na build task.
- Ang `setConf(path)` ay tumutukoy sa configuration file ng site; kung hindi ito ibinigay, babasahin ang `site/site.nt`.
- Ang `setSiteDir(dir)` ay tumutukoy sa site directory; ang default ay `site`.
- `setUiDir(dir)` ay tumutukoy sa directory ng component; ang default ay `ui`.
- Ang `setFromLang(lang)` ay tumutukoy sa source language; kung hindi ito ibinigay, gagamitin ang `from` o `zh` mula sa configuration.
- Ang `setMode(mode)` ay pumipili ng `page`, `app`, o `s3`; ang default ay `page`.
- `setOut(dir)` Itinatakda ang root output directory para sa `page` at `app`. Sa panahon ng build, isinusulat sa parehong antas na temporary directory, at papalitan lamang ang `<out>/<mode>` matapos makumpleto ang mga page, resource, at component package. Parehong pinapalitan ang independent resource directory; kung mabigo ang pagpapalit, i-roll back. Hindi gumagawa o naglilinis ang S3 mode ng output directory.
- Ang `setCacheDir(dir)` ay tumutukoy sa root cache directory; ang default ay `.cache/webc-site`.
- Ang `setImportmap(enable = true)` ay kumokontrol kung gagamitin ang import map mula sa configuration; naka-enable ito sa default.
- Ang `setExtensionless(enable)` ay kumokontrol kung aalisin ang suffix ng mga static resource; kung hindi ito ibinigay, gagamitin ang value mula sa configuration. Sa `s3`, naka-omit ito sa default.
- `setTran(enable)` Kinokontrol nito kung tatawagin ang translation callback bago ang build. Sa S3 mode, default na tinatali ang translation; binabasa ng ibang mode ang `tran` sa configuration.
- `setWriteHistory(enable = true)` Kinokontrol nito kung isusulat ang history ng page. Palaging read-only lang ang history sa S3 mode.

### Mga static resource

- `setCdnOut(dir)` Itinatakda nito ang output directory ng resource para sa lokal na build.
- Ang `setCdnPrefix(prefix)` ay nagtatakda ng prefix para sa mga address ng resource at nagpupuno ng trailing slash.
- Ang `setSuffix(suffix)` ay tumutukoy ng isang pangkalahatang suffix; ang `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, at `setBinSuffix` ay maaaring mag-overrite nang hiwalay para sa kaukulang uri ng resource.
- `setEmit(emit)` Nagbibigay-daan ng custom na pagpapasa ng static resource. Tinatanggap ng callback ang `(buf, kind, ext, hash)` at nagbabalik ng resource key. Kailangang panatilihin ng Markdown key ang `.md` suffix.
- `setS3Hooks(false)` para hayaan ang external na publisher na kumuha ng kontrol sa dalawang grupo ng object, at laktawan ang mga publish callback sa configuration.
- `setConcurrency(n = 16)` para limitahan ang concurrency ng mga custom na write callback para sa resource. Direktang ginagawa ang built-in na memory at disk writes.

### Preview at callback

- Ang `setPreview(enable)` ay naglulunsad ng lokal na preview service pagkatapos ng build.
- Ang `setHost(host)` at `setPort(port)` ay tumutukoy sa address at port na pinakikinggan ng preview; kung hindi ibinigay, gagamitin ang `preview.host` at `preview.port` mula sa configuration.
- Ang `setTranslate(translate)` ay nagre-rehistro ng translation function. Kapag naka-enable ang translation, tatawagin ang `translate(conf)` bago ang build.
- `setPublish(publish)` Nagrerehistro ng function para sa pag-publish ng component. Tatawagin lamang ang `publish(conf, comp_li, version, dict_map)` kung naka-enable ang component view sa `page` at mayroong production component. Pakisulat sa `conf.out_dir` ng kasalukuyang gawain. Ibinibigay ng `dict_map` ang na-parse na diksyonaryo ayon sa component directory.

## Panlabas na pag-publish

Import ang `release` mula sa `@webc.site/site`. Gamitin ang `const [url, compile] = release(cwd)` upang mabasa ang address ng site, at pagkatapos tumugma ang domain ng resource, tawagin ang `await compile(cdn_prefix, progress)`. Ang opsyonal na `progress` ay tumatanggap ng pangalan ng yugto at bilang nito.

Parehong ginagamit ng dalawang hakbang ang iisang pagbasa ng `site.nt`. Ang builder ay nagbabalik ng `[assets, pages, lang_li]`, at responsibilidad ng tumatawag na i-upload ang mga ito, habang nilalaktawan ang publish callback ng site.

## Resulta ng build

Parehong saklaw ng pag-publish ang ginagamit ng routing, demo, at diksyunaryo. Ang display site ay nag-i-scan mula sa mga opisyal na component at sa entry point ng site, habang ang business site ay nangongolekta lamang ng mga component sa kahabaan ng mga reference ng site. Ang direktang o hindi direktang pag-reference sa draft ay mag-uulat ng dependency chain. Ang server-side rendering at component distribution ay muling gumagamit ng iisang set ng diksyunaryo. Ang production build ay direktang nagbibigay ng entry source code sa packager, at binabasa ang mga script at style mula sa dependency graph ng entry. Tanging ang development service at `webc gen` lamang ang nagsusulat sa `site/.gen`.

Ang `page` at `s3` ay parehong gumagamit ng proseso ng pagbuo ng icon, static file, at service thread script. Ang mga static file ay sinusuri kasama ang mga style sa configuration; ang mga soft link na tumuturo sa mga draft resource ay maghahinto sa build. Ang disk build ay direktang kinokopya ang mga ordinaryong static file, at ang mga nabuong icon ay isinusulat lamang sa output directory. Ang component package ng `page` ay direktang gumagamit ng download list at mga file na nasa memorya. Ang mga ordinaryong business site ay hindi bumubuo ng component directory o demo entry. Ang `app` ay nagse-serialize ng data ng pahina bawat wika, at pagkatapos makumpleto ang pag-package, isinusulat nito ang data bilang parameter sa offline script upang maiwasan ang pag-parse ng packager sa buong data ng pahina ng site.

Ang `await job.build()` ay nagbabalik ng summary ng build na ito:

- `mode`: ang kasalukuyang build mode.
- Ang `page` at `app` ay nagbabalik ng `out_dir` at `cdn_out_dir`.
- Ang S3 mode ay nagbabalik ng `s3: [assets, pages]`. Ang dalawang ito ay tumutugma sa magkahiwalay na resource domain at sa pangunahing site, at iniimbak ayon sa object key bilang `[Buffer, MIME type, kumpletong digest?]`. Ang built-in resource writer ay nagbibigay ng kumpletong digest para magamit muli ng publisher; ang mga digest para sa mga pahina at custom write result ay kinakalkula ng publisher. Ang key ng homepage ay `index.html`, habang ang mga key para sa language homepage at dokumento ay tulad ng `zh` at `zh/doc/dev`, na may uri na `text/html; charset=utf-8`.
- `comp_li`: isang listahan ng mga pangalan ng component na kasama sa build.
- `lang_li`: Ang listahan ng mga wika ng site na nakaayos ayon sa pagkakasunod-sunod ng menu ng wika.
- `route_li`: isang listahan ng mga output path ng page, nang walang language prefix.
- `lang_hash_li`: isang listahan ng mga resource hash sa format na `[i18n_hash, data_hash]` para sa bawat language.
- `cdn_prefix` ang pinagsasamang prefix ng address ng resource para sa script, data, diksyonaryo, at font.
- `font_math_key`: ang address ng math font na ginagamit sa mga page na may formula; empty string kung walang formula.
- `emit_cnt` at `dedup_cnt`: ang bilang ng mga resource na naisulat at matapos ang deduplication.
- `page_count`: ang bilang ng mga standard na page, hindi kasama ang mga language copy at redirect page.
- `any_math`: kung mayroong mga page na nangangailangan ng pag-load ng math font.
- `favicon_generated`: kung muling ginawa ang site icon sa build na ito.
- Kapag naka-enable ang preview, magbabalik din ng `url` at `server`; gamitin ang `server.stop()` para itigil ang service.

## Configuration ng site

Ang default na configuration ay mula sa `site/site.nt`. Mga pundamental na field:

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

- `url` ang root address ng site; ang `name` at `author` ay para sa page metadata.
- `from` ay tumutukoy sa source language. Hanapin ng builder ang mga pahina sa directory ng wikang iyon, basahin ang publish status, at itala ang oras ng pagbabago ng original na teksto.
- Ang `lang.default` ay nagtatakda ng wika na gagamitin kapag walang katumbas na wika ang bisita. Ang default ay `en`, at dapat nasa listahan ng wika ng site. Kapag in-access ang mga pahinang walang language prefix, unang sinusuri ang na-imbak na pagpili, sunod ang wika ng browser, at huling ginagamit ang `lang.default`.
- Ang `lang.order` ay nagtatakda ng mga naka-pin na wika ayon sa pagkakasunod ng listahan. Sa nakababang halimbawa, ang English at Simplified Chinese ang naka-pin; ang isang wika ay maaaring i-specify ng isang beses lamang, at ang mga hindi-enabled na wika ay lalaktad.
- Ang mga ibang wika ay naka-ayos ayon sa built-in na order, at ang mga custom na wika ay nasa huli ayon sa code. Kapag hinintulban ang `lang.order`, ang lahat ng wika ay sumusunod sa built-in na order. Ang builder ay direktang nagagawa ng naka-ayos na `LANG_LI`; ang pag-ayos ay hindi nagbabago sa `lang.default`.
- `out` ay tumutukoy sa output root directory.
- Ginagamit ang `li` upang i-configure ang mga panlabas na link sa itaas na bar ayon sa pagkakasunod-sunod ng pagsulat. Nagsisimula ang pangalan ng key sa maliit na titik at maaaring maglaman ng mga maliit na titik, numero, gitling, at underscore, na tumutugma sa pangalan ng icon class ng [LinkMenu](https://webc.site/zh/ui/LinkMenu). Ang value ay dapat na kumpletong HTTP o HTTPS address. Kapag blangko, itatago ang entry; kapag iisa lang ang item, direktang bubuksan ang link.
- Ang mga template, diksyunaryo, entry, at history ay nasa `pug/`, `i18n/`, `entry/`, at `history.csv` sa loob ng site directory.
- `doc_comp` ay tumutukoy sa mga component na ginagamit para sa mga dokumentong Markdown; ang default ay `Code`, `H1`, `Md`, at `O`.
- `css` ay isang listahan ng mga global stylesheet; hindi ito sinusama sa `app` mode.
- Ang `math.font` ay ang font stylesheet na kinakarga sa mga pahinang may formula; kinokontrol ng `md` ang base address ng mga link sa dokumento, directory, at mga larawan, at ang pag-uugali ng mga external link sa pagbubukas sa bagong window.
- Kinokontrol ng `favicon` ang source file, background color, padding, pangalan, at theme color ng icon ng site; hindi gumagawa ng icon ang `app` mode.
- Ang `preview.host` at `preview.port` ay ang mga default value para sa preview service.
- By default, ginagamit ang built-in na `pug/404.pug` at `view/http404.js` para i-render ang 404 page. Maaari itong i-override gamit ang local na `site/pug/404.pug` o `site/view/http404.js`, o i-disable sa pamamagitan ng `not_found: false` sa `site.nt`.

### Target na configuration at pag-publish

Ang mga seksyon na `page`, `app`, at `s3` ay nag-override ng configurasyon ng bawat mode. Ang `publish.js` sa site directory ay nag-export sa default ng object na `{ page, app, s3 }`, na pinagsasama sa corresponding target configuration.

- Itinatakda ng `prefix` ang prefix ng address para sa static resources; ang default para sa `page` ay `/a/`, habang dapat itakda ang `s3` sa isang address na nasa ibang source kaysa sa site.
- Itinatakda ng `cdn_out` ang lokal na resource directory at ginagamit lamang para sa lokal na output. Itinatakda ng `suffix` ang resource suffix. Palaging pinapanatili ng Markdown ang `.md`.
- `extensionless` Kinokontrol kung ipapaliliit ang suffix ng resource.
- `importmap` Itinatakda ang mapping ng mga external dependency. Ang pangalan at address ay parehong dapat magtapos sa `/`, o parehong hindi dapat magtapos sa `/`. Sa `app` mode, kailangang i-bundle nang maaga ang lahat ng dependency; hindi maaaring panatilihin ang import mapping.
- I-configure ang `s3.publish(assets, pages)` sa `publish.js`. Kinokolekta ng builder ang kumpletong manifest sa memory at naghihintay na tapusin ang mga publish callback. Parehong ginagamit ng dalawang grupo ng object ang path bilang key at `[Buffer, MIME type]` bilang value. Kapag walang naka-configure na callback, pagbuo lamang ang gagawin.
- Ayon sa wika, ginagawa at pinipigil (compress) ng S3 ang HTML. Isinusulat ang mga multilingual link sa sitemap.
- Ang unang graphic ay nasa [wait.svg](../../src/svg/wait.svg). Tuwing pagbuo, iisang SVG lamang ang inlined, at ang `.W:before` at `.W:after` ay nagbabahagi ng iisang `data:` address — walang kailangang karagdagang hilingan ng larawan. Ang dalawang singsing ay umiiikot sa iba't ibang bilis, na nagbibigay ng damdaming pumadala sa inner edge. Ang pagbagay sa graphic ay magbubunga ng pagbabago sa lahat ng HTML na gumagamit nito.
- Ang fixed entry point `/B.js` ay unang nagre-register ng import map, bago ang concurrent paglo-load ng mga style at module script. Pagkatapos ng lahat ng request, aalisin ang `W` class sa `body`. Kapag naka-set ang system para sa pagbawas ng motion effects, tahimik ang graphic; kapag naka-disable ang script, direkta ring ipapakita ang static na text.
- Sa bawat pagpapalabas, itakda ang `Content-Type` ayon sa uri ng object. I-upload muna ang resource na may hash. Sa una pang pagkakagana, isulat muna ang `B.js`, tapos ang mga regular na page at homepage. Sa mga sunod na pagpapalabas, palitan ang `B.js` pagkatapos ng homepage. Itakda ang `Cache-Control: no-store` para sa `/B.js`, at hayaang i-skip ng CDN at service worker ang cache.
- Ang `webc site s3 --preview` ay direktang nagsisilbi ng mga page at static resource mula sa memory at nilalaktawan ang mga publish callback. Maliban sa root path, ang mga address na may trailing slash ay nagre-redirect gamit ang 301 patungo sa address na walang trailing slash, habang pinapanatili ang mga query parameter.

### Navigasyon at routing

Sa paglipat sa loob ng site, tinutukoy ng ruta ang kailangang sidebar, at sabay na binabasa ang pangunahing nilalaman at sidebar. Ang sidebar at search para sa parehong address ay magkasamang gumagamit ng mga request na nasa proseso pa; ititigil lamang ang request kapag umalis na ang huling nagbabasa. Direktang binabasa ng offline na application ang naka-embed na data.

`nav` at `route` ay parehong gumagamit ng output path na `out` bilang key; ang mga entry sa `nav` ay lumalabas sa top bar ayon sa pagkakasunod ng pagsulat, ang active highlight ay nakabatay sa static prefix ng `out` (hal. `doc/{path}` ay tumutugma sa `doc` at `doc/*`). Ang mga `nav` entry na may placeholder ay dapat na malinaw na tukuyin ang `href` (hal. `href: doc`).

Ang mga field na suportado bawat item:

- `i18n`: gamit lamang sa `nav`, tumutukoy sa translation key, default ay `out`.
- `href`: gamit lamang sa `nav`, target output path ng navigation link, default ay `out`.
- `src`: source file template, tumutulong `{lang}`, `{name}`, at `{path}`. Kung walang tinukoy, itinuturing na virtual page na output lang.
- `view`: Pangalan ng view na ire-render; default ay `doc`.
- `ignore`: Listahan ng mga filename o relative path na hindi isasama.
- `rss`: Kapag itinakda sa `true`, idadagdag ang default na RSS; maaari ring ilagay ang pangalan ng channel.
- `back`: return target, kinababawasan ng `out`, translation key na `i18n`, at `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: Pinapalitan ang base address ng mga link sa dokumento, directory, at larawan.
- `ext_blank`: Pinapalitan kung dapat buksan sa bagong window ang mga external link.

Ang document routes ay pantay na gumagamit ng `doc/{path}` at `href: doc`:

- Ang `README.md` ay naibabaluktot sa directory route (ang `README.md` sa root ay output ay `doc`, ang `<dir>/README.md` sa subdirectory ay output ay `doc/<dir>`).
- Kung ang site ay may naka-define na `doc/*` route na may `{lang}`, dapat naka-declare ang non-empty sidebar order sa `<doc_root>/index.nt` (tumutulong ang flat list o nested map, ang mga entry ay maaaring kalimtan ang `.md` extension). Kung walang nakalagay o wala, agad na pinipigil ang build.
- Kung ang `index.nt` ay walang `README`, ang document homepage `doc` ay mananatiling naka-isa sa pinakauna; ang mga page na hindi nakalista ay idadagdag sa dulo ayon sa alphabetical order ng path.
- Ang `name.md` sa subdirectory na pagtanggal ng frontmatter ay may isang h1 heading lamang (`# Heading`), ginagawang group label ng directory, hindi ginagawa ng separate page; kung wala ang translation, bumabalik sa source language heading. Ang `name.md` na may content ay itinuturing pa rin na regular page.

Ang mga pahina ay may stable sort ayon sa output path; sa bawat output, ang unang matching source lamang ang pinapanatili.

- Kapag nag-publish, ang `publish: false` sa header ng source text ay mag-e-exclude sa kaukulang route, component, diksyonaryo, at multilingual index. Kapag ang pampublikong component o demo nito ay direktang o hindi direktang tumutukoy sa draft, ililista ng build ang dependency chain at hihinto.
- Kapag ang salin ng na-publish na page ay kulang, walang laman, o hiwalay na minarkahan bilang draft, iiponin ng build ang mga error at pananatilihin ang orihinal na publish directory. Ang mga kulang na salita sa diksyonaryo ay pipigil din sa pag-publish.
- Dev mode (`webc dev`): Ang mga pahina at component na may `publish: false` ay nagpapakita pa rin ng intro, body, at demo, na may "Not Published" label sa card at title, ngunit hindi naipapasok sa `llms.txt`, `sitemap.xml`, at RSS. Ang kulang na translation ay hindi aapektuhan ang pagbasa ng mga existing language; kapag binisita ang untransated document o blog language path, ang 404 ang ibabalik.

## Multilingual na index

Sa `site.nt`, itakda ang `url` sa kumpletong address ng production site, halimbawa, `https://webc.site`. Parehong naglalabas ang `page` at `s3` ng language index at sitemap sa pangunahing site. Ang development server ay gumagamit ng mga path ng `page`. Ang offline application ay naglalabas lamang ng `index.html` at `app.js`.

- `/llms.txt` ay naghahatid ng mga index entry ayon sa wika; ang default na language ng pagbisita ang nasa unahan.
- `/zh/llms.txt` ay naka-group ayon sa dokumento, blog, at component, at naglilista ng pamagat, buod, at Markdown address. Para sa ibang wika, palitan ang `zh` ng korresponding language code.
- `/sitemap.xml` ay ang pangkalahatang index na isusumite sa mga search engine. Para sa bawat wika, magsisimula ito sa file tulad ng `/zh/sitemap.xml.gz`. Kapag lumampas sa 50,000 na URL o 50 MiB pagkatapos ng decompress, patuloy na bubuo ng mga shard tulad ng `sitemap-2.xml.gz`. Sa deployment, i-provide ang gzip file nang waling pagbabago upang maiwasan ang muling pag-compress.
- Bawat record sa site map ay naglalaman lamang ng canonical na web page URL; nakalista ang mga available na translation at ang `x-default` na tumutukoy sa `lang.default`. Kapag may history ang source text, isinasaad ang `lastmod`. Walang independent na modification record ang mga translation, kaya hinintulutan ang field na ito.

### Pangunahing Nilalaman ng Markdown

Ang mga page na may source file lamang ang nag-e-export ng pangunahing nilalaman. Aalisin ng build ang header metadata, at muling gagamitin ng mga repository file at larawan ang base address ng `md`.

- Direktang naglalahat ang `page` ng mga file tulad ng `/zh/index.md`, `/zh/doc/dev.md`, atbp. Maaaring mag-cross-link ang mga pangunahing nilalaman sa bawat isa gamit ang mga path na ito.
- Sa S3 mode, inilalagay ang body sa loob ng resource collection, na may key name na `<hash>.md` at content type na `text/markdown; charset=utf-8`. Tinutukoy muna ng builder ang address ng body, pagkatapos ay bumubuo ng mga page at index na tumutukoy sa address na iyon.
- Sa `s3` mode, ang mga cross-link sa dokumento sa loob ng pangunahing nilalaman ay tumuturo sa mga web page ng kaukulang wika upang hindi magdepende ang filename ng dalawang dokumento sa isa't isa. Nagbibigay ang web page ng address ng Markdown para sa kasalukuyang bersyon.

Ang unang view at ang mga sumusunod na nabigasyon ay nagbabahagi ng mga task sa pagloload ng module batay sa numero ng view. Kapag nagpalit ng artikulo, inuulit ang paggamit ng naka-load nang view code; ang nilalaman ng pahina at ang mount status ay patuloy na pinangasiwaan ng kasalukuyang pahina. Kung nabigo ang pagloload, hihilingin ulit ang module sa susunod na nabigasyon.

Ang mga web page ay tinuturo ang language index gamit ang `rel="describedby"`, at ang main content gamit ang `rel="alternate" type="text/markdown"`. Kapag nagpapalit ng pahina o wika, sabay na ina-update ang canonical address, mga inter-language link, share summary, at structured data. Ang 404 page ay minarkahan bilang `noindex`.

Para sa format, sumangguni sa [llms.txt proposal](https://llmstxt.org/), [sitemap protocol](https://www.sitemaps.org/protocol.html), at [Google guidelines para sa multilingual na web pages](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Mga Pampublikong File

Ang `public/` sa root directory ng proyekto ay tumutugma sa root path ng website. Sa development, ibinibigay ito ng Rsbuild; kinokopya nito ng `page` sa output directory, habang binabasa nito ng S3 mode papunta sa main site object collection. Hindi kasama ang mga file na ito sa offline app.

- Kinukuha ng site icon ang `logo.svg` mula sa site directory. Sa lokal na build, kinokopya nito ang source file bilang `public/favicon.svg`. Sa S3 mode, gumagawa nito ng object na may parehong pangalan sa memory. Sa parehong mode, gumagawa rin ng `favicon.ico`, PNG, at application manifest. Kinukuha ng browser ang tab icon mula sa `/favicon.ico`.
- Kapag ini-scan ng development server ang mga ruta, source text lamang ang binabasa nito. Binabasa lang ang salin sa kaukulang wika kapag in-access na ang pahina, direktoryo, o index. Parehong ini-cache ang salin at ang resulta ng kulang na salin hanggang sa susunod na pag-scan. Bago i-release, susuriin pa rin ang salin ng lahat ng pahina.
- Ang dev server ay pinagsasama ang mga pag-save sa loob ng maikling sandali sa mga directory ng site, component, at extension bilang isang scan. Ginagawa nang may pagkakasunod-sunod ang mga scan; kapag tagumpay, pinipalit ang route. Kapag may pagkakamali sa configuration, pinapanatili ang kasalukuyang pahina; pagkatapos itama, ang pag-save ulit ay sapat na upang mag-retry.
- Pinapabantayan ng development server ang source file ng icon. Pag-save, awtomatikong muling ginagawa ang icon at ipinapaalam sa page na mag-refresh. Kung pansamantalang hindi ma-parse ang SVG, pananatilihin ang nakaraang bersyon ng icon at ipagpatuloy ang pag-update pagkatapos iwasan.
- Ang application manifest ay nagbibigay ng transparent na icon at cropable na icon para sa 192 at 512 pixels. Ginagamit ang `favicon.bg` bilang background color para sa cropable icon at Apple touch icon. Ang `favicon.pad` ay kumakatawan sa one-sided padding sa 64-unit na canvas, na default na 12. Dapat ang cropable icon ay may hindi bababa sa 14 na padding, upang matiyak na nasa loob din ng [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks) ang apat na sulok ng parisukat na pattern.
- I-commit ang source file ng icon, site configuration, at mga pampublikong file na manu-manong inaalagaan. Hindi kailangang i-commit ang mga icon at application manifest na awtomatikong nabuo sa ilalim ng `public/`; tingnan ang `.gitignore` sa root directory ng proyekto para sa mga pangalan ng file.
- Sa unang pag-start, lalagtan ang kulang na `robots.txt`; pagkatapos nito, pananatilihin ang anumang manu-manong pagbabago. Kapag nagbago ang domain, pakisabay na i-update ang sitemap address nasa loob nito.
- Maaaring ilagay ang domain verification file sa `public/`. Ang sitemap at RSS ay awtomatikong nabubuo batay sa routing, kaya hindi na kailangang manu-manong alagaan.

## Mga Pantulong na Export

Kapag nag-i-import ayon sa path, ilalantad din ang mga sumusunod na build helper interface:

- Ang `confLoad(options)` sa `@webc.site/site/conf.js`: kasama sa mga parameter ang `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, at `importmap`; nagbabalik ito ng normalized na site configuration.
- Ang `@webc.site/site/dev.js` ay nagde-default na nag-e-export ng function para simulan ang development server; kasama sa mga parameter ang `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, at `host`.
- `routeScan(conf)` ng `@webc.site/site/route.js`: nagbabalik ng `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Para sa mga pahinang may source file, binabasa ang pangunahing nilalaman gamit ang `page.source.text(lang)`. Ang mga dating tumatawag sa `text.get(lang)` ay papalitan na ng pagtawag sa function na ito; kapag tinitingnan kung may salin, ikukumpara ito sa `undefined`.
- Ang [command-line tool](https://www.npmjs.com/package/@webc.site/cli) ay naka-configure na sa translation at component publishing callback.
