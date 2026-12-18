# Interfeys ng pag-build ng site

Binubuo ang site configuration, mga dokumentong Markdown, mga demo ng component, at mga pampublikong resource upang maging isang ma-deploy na static site, habang inaagaw din ang mga interactive island, language pack, sitemap, at icon na nalo-load ayon sa pangangailangan. Sinusuportahan ang tatlong mode: `page`, `app`, at `s3`.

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
- Ang `setUiDir(dir)` ay tumutukoy sa component directory; kung hindi ito ibinigay, gagamitin ang `ui_dir` o `ui` mula sa configuration.
- Ang `setFromLang(lang)` ay tumutukoy sa source language; kung hindi ito ibinigay, gagamitin ang `from` o `zh` mula sa configuration.
- Ang `setMode(mode)` ay pumipili ng `page`, `app`, o `s3`; ang default ay `page`.
- Ang `setOut(dir)` ay tumutukoy sa root output directory; kung hindi ito ibinigay, gagamitin ang `out` mula sa configuration. Ang aktwal na output ay nasa `<out>/<mode>`, at para sa `s3`, nasa ilalim pa nito ang `www`. Nililinis ng build ang output directory ng kasalukuyang mode.
- Ang `setCacheDir(dir)` ay tumutukoy sa root cache directory; ang default ay `.cache/webc-site`.
- Ang `setExt(ext)` ay nagtatakda ng extension para sa page routing; ang default ay empty string. Sa `app` mode, hindi kailanman nagdadagdag ng extension.
- Ang `setImportmap(enable = true)` ay kumokontrol kung gagamitin ang import map mula sa configuration; naka-enable ito sa default.
- Ang `setExtensionless(enable)` ay kumokontrol kung aalisin ang suffix ng mga static resource; kung hindi ito ibinigay, gagamitin ang value mula sa configuration. Sa `s3`, naka-omit ito sa default.
- Ang `setTran(enable)` ay kumokontrol kung tatawagin ang translation callback bago ang build; kung hindi ito ibinigay, gagamitin ang `tran` mula sa configuration.
- Ang `setWriteHistory(enable = true)` ay kumokontrol kung isusulat ang page history; kapag naka-off, babasahin lamang ang umiiral na history.

### Mga static resource

- Ang `setCdnOut(dir)` ay nagtatakda ng output directory para sa mga resource.
- Ang `setCdnPrefix(prefix)` ay nagtatakda ng prefix para sa mga address ng resource at nagpupuno ng trailing slash.
- Ang `setSuffix(suffix)` ay tumutukoy ng isang pangkalahatang suffix; ang `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, at `setBinSuffix` ay maaaring mag-overrite nang hiwalay para sa kaukulang uri ng resource.
- Ang `setEmit(emit)` ay nagpapahintulot na i-customize ang pagsulat ng resource. Tinatanggap ng `emit(buf, kind, ext, hash)` ang nilalaman ng resource, type number, extension, at content hash, at nagbabalik ng resource key. Kung hindi ito ibinigay, isusulat sa resource directory; sa `s3` mode, tatawagin din ang `upload(key, buf, mime)`.
- Ang `setConcurrency(n = 16)` ay nagtatakda ng bilang ng sabay-sabay na pagsulat ng resource.

### Preview at callback

- Ang `setPreview(enable)` ay naglulunsad ng lokal na preview service pagkatapos ng build.
- Ang `setHost(host)` at `setPort(port)` ay tumutukoy sa address at port na pinakikinggan ng preview; kung hindi ibinigay, gagamitin ang `preview.host` at `preview.port` mula sa configuration.
- Ang `setTranslate(translate)` ay nagre-rehistro ng translation function. Kapag naka-enable ang translation, tatawagin ang `translate(conf)` bago ang build.
- Ang `setPublish(publish)` ay nagre-rehistro ng component publishing function. Sa `page` mode, tatawagin ang `publish(conf, cacheDir, version)`.

## Resulta ng build

Ang `await job.build()` ay nagbabalik ng summary ng build na ito:

- `mode`: ang kasalukuyang build mode.
- `out_dir` at `cdn_out_dir`: ang mga absolute path ng root directory ng site at ng static resource directory.
- `comp_li`: isang listahan ng mga pangalan ng component na kasama sa build.
- `lang_li`: isang listahan ng mga language na binuo.
- `route_li`: isang listahan ng mga output path ng page, nang walang language prefix.
- `lang_hash_li`: isang listahan ng mga resource hash sa format na `[i18n_hash, data_hash]` para sa bawat language.
- `pfx_li`: ang mga prefix para sa apat na uri ng resource: `[asset, data, i18n, font]`.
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

- `url` ang root address ng site; ang `name` at `author` ay para sa page metadata.
- `from`, `out`, `ui_dir`, at `ext` ay nagbibigay ng mga default value para sa build na maaaring i-overwrite ng mga task method.
- `pug`, `view`, `i18n`, `entry`, `history`, at `public` ay mga lokasyon na relative sa site directory o sa root directory ng proyekto.
- `doc_comp` ay tumutukoy sa mga component na ginagamit para sa mga dokumentong Markdown; ang default ay `Code`, `H1`, `Md`, at `O`.
- `css` ay isang listahan ng mga global stylesheet; hindi ito sinusama sa `app` mode.
- Ang `math.font` ay ang font stylesheet na kinakarga sa mga pahinang may formula; kinokontrol ng `md` ang base address ng mga link sa dokumento, directory, at mga larawan, at ang pag-uugali ng mga external link sa pagbubukas sa bagong window.
- Kinokontrol ng `favicon` ang source file, background color, padding, pangalan, at theme color ng icon ng site; hindi gumagawa ng icon ang `app` mode.
- Ang `preview.host` at `preview.port` ay ang mga default value para sa preview service.
- Tinatukoy ng `not_found.view` ang view ng 404 na pahina; kung hindi ito isasama, titingnan kung umiiral ang `pug/404.pug`.

### Target na configuration at pag-publish

Ang mga seksyong `page`, `app`, at `s3` ay nag-i-override sa configuration ng kaukulang mode. Ang JS module na tinutukoy ng `publish` ay nagde-default na nag-e-export ng `{ page, app, s3 }` object, na isinasama sa kaukulang target na configuration.

- Itinatakda ng `prefix` ang prefix ng address para sa static resources; ang default para sa `page` ay `/a/`, habang dapat itakda ang `s3` sa isang address na nasa ibang source kaysa sa site.
- `cdn_out` Itinatakda ang output directory ng mga static resource; `suffix` Itinatakda ang suffix ng resource; `ext` Itinatakda ang extension ng page route.
- `extensionless` Kinokontrol kung ipapaliliit ang suffix ng resource.
- `importmap` Itinatakda ang mapping ng mga external dependency. Ang pangalan at address ay parehong dapat magtapos sa `/`, o parehong hindi dapat magtapos sa `/`. Sa `app` mode, kailangang i-bundle nang maaga ang lahat ng dependency; hindi maaaring panatilihin ang import mapping.
- `s3.upload` Tumatanggap ng key, content, at MIME type ng resource para sa pag-upload ng mga static resource. Kapag inihintulat, isusulat lamang sa lokal na directory.

### Navigasyon at routing

`nav` Nagtatakda ng mga nav item; bawat item ay may `key`, `href`, at opsyonal na `match`. Ang `key` ay tumutugma sa translation key, ang `href` ay output path ng target na page, at ang `match` ay ginagamit para malaman kung dapat bang ma-highlight ang kasalukuyang item.

`route` Nagtatakda ng pinagmulan at output ng page; ang mga field ng bawat item ay ang mga sumusunod:

- `src`: Template ng source file, na sumusuporta sa `{lang}`, `{name}`, at `{path}`. Kapag inihintulat, ituturing na output-only ang page.
- `out`: Template ng output path; maaaring gamitin ang parehong placeholder tulad ng sa `src`.
- `view`: Pangalan ng view na ire-render; default ay `doc`.
- `ignore`: Listahan ng mga filename o relative path na hindi isasama.
- `rss`: Kapag itinakda sa `true`, idadagdag ang default na RSS; maaari ring ilagay ang pangalan ng channel.
- `back`: Target ng pagbalik, na kinabibilangan ng `out`, translation key na `label`, at `mode` (`all` o `mob`).
- `href_base`, `dir_base`, `img_base`: Pinapalitan ang base address ng mga link sa dokumento, directory, at larawan.
- `ext_blank`: Pinapalitan kung dapat buksan sa bagong window ang mga external link.

Ang mga Markdown page na may

## Mga Pampublikong File

Ang `public/` sa root directory ng proyekto ay tumutugma sa root path ng website. Sa development, direktang ibinibigay ng Rsbuild ang mga file; kapag nagbuo para sa `page` at `s3`, kinokopya ito sa root directory ng site. Hindi kasama ang mga file na ito sa offline na `app`.

- Default na kinukuha ng site icon ang `site/logo.svg`; maaaring gamitin ang `favicon.src` para tukuyin ang path na relative sa site configuration file. Sa build, kinokopya nang buo ang source file bilang `public/favicon.svg`, at ginagawa rin ang `favicon.ico`, PNG, at application manifest. Kinukuha ng browser ang tab icon mula sa `/favicon.ico`.
- Pinapabantayan ng development server ang source file ng icon. Pag-save, awtomatikong muling ginagawa ang icon at ipinapaalam sa page na mag-refresh. Kung pansamantalang hindi ma-parse ang SVG, pananatilihin ang nakaraang bersyon ng icon at ipagpatuloy ang pag-update pagkatapos iwasan.
- Ang application manifest ay nagbibigay ng transparent na icon at cropable na icon para sa 192 at 512 pixels. Ginagamit ang `favicon.bg` bilang background color para sa cropable icon at Apple touch icon. Ang `favicon.pad` ay kumakatawan sa one-sided padding sa 64-unit na canvas, na default na 12. Dapat ang cropable icon ay may hindi bababa sa 14 na padding, upang matiyak na nasa loob din ng [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks) ang apat na sulok ng parisukat na pattern.
- I-commit ang source file ng icon, site configuration, at mga pampublikong file na manu-manong inaalagaan. Hindi kailangang i-commit ang mga icon at application manifest na awtomatikong nabuo sa ilalim ng `public/`; tingnan ang `.gitignore` sa root directory ng proyekto para sa mga pangalan ng file.
- Sa unang pag-start, lalagtan ang kulang na `robots.txt`; pagkatapos nito, pananatilihin ang anumang manu-manong pagbabago. Kapag nagbago ang domain, pakisabay na i-update ang sitemap address nasa loob nito.
- Maaaring ilagay ang domain verification file sa `public/`. Ang sitemap at RSS ay awtomatikong nabubuo batay sa routing, kaya hindi na kailangang manu-manong alagaan.

## Mga Pantulong na Export

Kapag nag-i-import ayon sa path, ilalantad din ang mga sumusunod na build helper interface:

- Ang `confLoad(options)` sa `@webc.site/site/conf.js`: kasama sa mga parameter ang `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, at nagbabalik nito ng normalized na site configuration.
- Ang `@webc.site/site/dev.js` ay default na nag-e-export ng function para simulan ang development server; kasama sa mga parameter ang `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- Ang `routeScan(conf)` sa `@webc.site/site/route.js`: nagbabalik ng `{ comp_li, lang_li, page_li }`.
- Ang `publicCopy({ public_dir, out_dir, worker_file })` sa `@webc.site/site/public.js` ay kumokopya ng mga pampublikong file at nagbuo ng Service Worker; ang `faviconWatch(conf, cache_dir, reload)` ay nagbabantay sa source file ng icon.
- Ang `historyRead(csv_path)` sa `@webc.site/site/history.js` ay nagbabasa ng page history; ang `historySync(csv_path, item_li, cwd, now_iso?)` ay nagsasama-sama at nagsusulat ng history.
- Ang [command-line tool](https://www.npmjs.com/package/@webc.site/cli) ay naka-configure na sa translation at component publishing callback.
