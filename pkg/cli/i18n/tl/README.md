# @webc.site/cli

`webc` command-line tool na responsable sa pagbuo ng component scaffolding, hot-reload debugging, two-step na standalone Web component build, component sync batay sa Git at relative-path symlinks, multi-language translation compilation, at static showcase site build.

Bawat subcommand ay isinama rin bilang module sa pamamagitan ng path, at maaaring tumawag nito nang programmatically sa mga script ng Node o Bun.

## Pag-install

I-install ang global na command-line tool (kailangan munang i-install ang [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Paggamit

Lumikha at i-preview ang isang komponente o ang buong showcase site:

```sh
# Bumuo ng component, style, mga entry, at demo template sa ilalim ng ui/Alert
webc new Alert

# I-launch ang development server ng buong showcase site ng library
webc dev

# I-start ang debug server para sa isang component
webc dev Copy
```

Two-step na pagbuo ng standalone component, o pag-sync ng mga naka-symlink na component mula sa `webc` repo sa parent directory.

```sh
# Unang hakbang: i-compile ang ui/ bilang madaling basahin, relative-path, zero-npm dependency na downloadable na komponente (dist/dl)
webc dl

# Ikalawang hakbang: gumawa ng minified at online URL-importable na artifacts para sa CDN/npm publishing mula sa dist/dl (dist/pub)
webc pub

# I-clone o i-update ang ../webc sa parent directory, i-scan ang mga project reference at i-symlink ang mga component at ang kanilang transitive dependencies sa ext/webc
webc add

# Tahasang i-symlink ang tinukoy na component, o laktawan ang git pull at gamitin muli ang local repo
webc add Copy --no-pull
```

Isalin at buuin ang demo site o language pack:

```sh
# I-validate ang .nt syntax at gawing incremental na pagsasalin gamit ang @i18n.site/sdk
webc tran

# I-compile lang ang language pack pabalik sa dist/i18n
webc i18n

# Buuin ang standalone na demo site (sabay na i-export ang /c/ online component pack at ang per-component lazy-loaded na demo language pack); maaaring simulan ang lokal na preview
webc site --preview
```

## Mga command-line argument

### `new <name>`

Ang unang titik ang nagtutukoy sa uri ng scaffold. Ang umiiral na direksoryo ay hindi maaaring ma-overwrite.

- Ginagamit ng `webc new motionCurve` ang camelCase naming; nagpapaturo ng pure script entry na `_.js` at ng `i18n/<from>/README.md` na nakatitigil sa paglalabas.
- Ginagamit ng `webc new Alert` ang PascalCase naming; nagpapaturo ng component entry, mga style, dokumentasyon, glossary ng component, at standalone demo.

- `<name>`: Kinakailangang positional argument, pangalan ng komponente
- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--from`: Source language code, default ay `zh`
- `--cat`: ang pangalan ng kategoryang isinulat sa `site/compGroup.js` (ang small camelCase ay naka-default sa `cat_js`)

### `check`

Pinagsasamang ginaganap ang style unit check, repo static spec guard, `ext/webc` symlink validation (kung umiiral, sinusuri ayon sa magulang direktoryo `../webc/ui`), at `knip`. Kung may exception, lumalabas ito gamit ang non-zero status.

### `dev [comp]`

Simulan ang isolated na debugging para sa isang component o ang development server ng demo site.

- `[comp]`: Opsyonal na pangalan ng komponente, kapag iniwan ay i-launch ang buong showcase service ng site
- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--site-dir`: Source directory ng showcase site, default ay `site`
- `--conf, -c`: Path ng config file ng site; sa default, babasahin ang `<site-dir>/site.nt`
- `--from`: Source language code, default ay `zh`
- `--port`: Web debugging port, default ay `3000`
- `--host`: Listen host address, default ay `127.0.0.1`

### `dl`

Unang hakbang na pagbuo: I-compile ang component directory bilang madaling basahin, zero-npm dependency na standalone na ESM directory (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, shared runtime `_/` at `manifest.json`).

- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--from`: Source language code, default ay `zh`
- `--out`: Output directory, default ay `dist/dl`
- `--tran`: Gawing `tran` incremental na pagsasalin bago mag-build, default ay `false`

### `pub`

Ikalawang hakbang na pagbuo: Basahin lamang ang `dl` output directory, at gumawa ng two-layer na publishing package na may root directory na naglalaman ng minified na `<Comp>.js` (inlined CSS, deduplicated split na `svg/<hash>.js`, single component directory na `i18n/<Comp>/<lang>.js`) at `dl/` subdirectory.

- `--dl`: Result directory ng unang hakbang na pagbuo, default ay `dist/dl`
- `--out`: Output directory ng publishing package, default ay `dist/pub`
- `--name`: Pangalan ng `package.json` package na lilikha, default ay `@webc.site/ui`
- `--ver`: Tukuyin ang package version number, kapag iniwan ay mababasa ang current working directory `package.json` o muling `0.1.0`

### `add [comp..]`

Awtomatikong mag-clone o mag-fast-forward pull ng `webc` repo (default `../webc`) sa parent directory ng host project, pagkatapos i-scan ang source code ng project at ang mga built-in view na naka-enable sa `site.nt`, i-symlink ang mga kailangang component at ang kanilang transitive dependencies gamit ang relative path papunta sa `ext/webc`. Kapag may mga uncommitted na pagbabago sa workspace o offline, pananatilihin ang local na kopya at magpapatuloy sa pag-sync ng mga symlink.

- `[comp..]`: opsyonal na positional argument; kapag inalis, awtomatikong mag-scan ng mga project reference; kapag tinukoy, gagawa ng symlink ayon sa mga ibinigay na component at ang kanilang transitive dependencies
- `--ext, --out`: target na external component directory, default `ext/webc`
- `--from`: direktang tukuyin ang local na `ui` directory, laktawan ang `git clone` at `git pull`
- `--repo`: address ng Git repository na ginagamit kapag kino-clone ang `webc`, default `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktoryo ng site config at entry na ginagamit sa pag-scan ng mga naka-enable na built-in view, default `site`
- `--pull` / `--no-pull`: kung isasagawa ang `git pull` kapag mayroon nang `webc` repository sa parent directory, default `true`
- `--list`: ilista ang mga naka-symlink na component at ang kanilang status
- `--check`: i-validate kung may dangling, mali, o magkasalungat na symlink, at mag-exit na may non-zero status kapag may anomalya
- `--prune`: linisin ang mga symlink na hindi na referenced ng project source o transitive dependency

Ang mga component na gumagamit ng maraming wika ay umaasa sa `$i18n/_.js` sa pamamagitan ng relative import. Iko-compile ng `webc dl` ang component entry, ang mga auxiliary JS module na referenced ng entry, at ang `$i18n` macro sa `default.js`. Awtomatikong ikokonekta ng `webc add` ang module na ito at ang mga transitive dependency nito; kapag ikokonekta nang hiwalay, gamitin ang `webc add '$i18n'`; pagkatapos i-publish sa CDN, tumutugma ito sa `$i18n.js`.

### `site [mode]`

Piliin ang build mode gamit ang `webc site app`, `webc site page`, o `webc site s3`. Kung hindi ito isasama, `page` ang i-build. Sa loob ng repo, maaaring gamitin ang `bun site` bilang kapalit ng `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- Ang `app` ay angkop para sa mobile WebView. Ang entry point ay gumagamit ng routing na sa format ng `#/zh/doc/dev`. Ang page data, demos, glossary entries, at code dependencies ay isinasama lahat sa iisang JS. Ang mga style ay naka-embed sa package at gumagamit ng system font. Ang mga business interfaces ay ibinibigay pa rin ng application.
- `page` ang buong `page/` ay idedeploy sa ugat ng site. Kailangang i-map ng serwer ang `/zh/doc/dev` patungong `/zh/doc/dev.html`. Ang in-site na navigation ay naglo-load ng JSON nang ayon sa kailangan. Panatilihin ang 404, RSS, sitemap, mga icon, at `/c/` component package.
- Ang `s3` ay nagbabuo lamang sa loob ng memorya. Ang domain ng resource ang naglalahat ng mga hashed resources at nilalaman ng `<hash>.md`, samantalang ang pangunahing site ang naglalahat ng mga web page, index, at site map. Kailangang payagan ng domain ng resource ang cross-origin na pagbabasa mula sa pangunahing site. Ang homepage ay gumagamit ng `index.html`, habang ang ibang mga pahina ay gumagamit direkta ng mga object key tulad ng `zh`, `zh/doc/dev`, atbp. Ang lumang link na `/zh/` ay naa-redirect sa `/zh` gamit ang 301, na nagpapanatili ng mga query parameter.

Ang dalawang online mode ay piparalabas ng [llms.txt](https://llmstxt.org/) at `sitemap.xml` sa root directory ng site. Ang model ay pipili ng wika mula sa `/llms.txt`, at pagkatapos ay hahanapin ang katumbas na Markdown body sa `/zh/llms.txt`. Sapat na isumite ng search engine ang `/sitemap.xml`, dahil ililista nito ang mga gzip fragment para sa bawat wika. Ang body address ng `page` ay may format na `/zh/doc/dev.md`, habang ang body address ng `s3` ay binubuo ng `s3.prefix` at ng filename. Tiyaking maaaring basahin ng publiko ang body.

Isulat ang mga publish setting sa `site/site.nt`, kung saan ang `url` ay ginagamit para sa pag-generate ng canonical address at absolute link sa index.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Ang `out` ay tumutukoy sa output root directory ng `page` at `app`. Ang `from` ay tumutukoy sa source language na gagamitin sa pag-scan ng mga page at pagwawasto.
- Ang `lang.default` ang wika na ginagamit kapag hindi makasundo ang wika ng bisita; default ay `en`, at dapat na suportado ng site; ang `lang.order` ang nagtatakda ng pagkakasunod sa menu ng wika.
- Kapag ang translation ng mga published na page ay nawala, blangko, o markado bilang draft, ang build ay naglilista ng lahat ng missing items sa isang beses, at pinapanatili ang naunang publish directory.
- Tinutukoy ng `page.prefix` ang resource path, na default na `/a/`. Kapag pinalitan ito sa `/static/`, isusulat din ang mga resource sa `page/static/`.
- Sa `s3.prefix`, ilagay ang hiwalay na resource domain at path. Bago mag-publish, palitan ang sample domain. Kapag itinakda ang `s3.extensionless` sa `false`, mapapanatili ang orihinal na extension ng bawat uri ng file.
- Maaaring itakda ng `page` ang `cdn_out` para sa hiwalay na resource output directory. Inuuri ang output directory kumpara sa working directory at liliyuan tuwing build, kaya gamitan ng dedikadong directory.
- Pagsisilbi ng `tran: true` sa top level ay magpapatupad ng incremental translation bago ang local build. Sa S3 mode, babasagin lamang ang umiiral na mga translation.

`publish.js` at `site.nt` ay nasa parehong directory at isinasama sa pagbuo. Sa halimbawa sa ibaba, binubundling ng Page ang mga dependency, at nilalawad ng S3 ang `lang` mula sa jsDelivr sa tiyak na bersyon. Kung ginagamit din ng Page ang parehong mapping, dagdagan ang exported object ng `page: { importmap }`.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Ang mga key sa `importmap` ay maaaring eksaktong tumugma sa mga module, o gumamit ng package prefix na may `/` sa dulo para tumugma sa mga subpath. Ang value ng prefix mapping ay dapat ding magtapos sa `/`. Kung walang mapping, gagamitin ang local na dependency bundling. Palaging binubundling ng App ang mga dependency nito.
- Sa `publish.js`, i-configure ang `s3.publish(assets, pages)`. Ang builder ay nagkokolekta ng kumpletong manifest sa memory at naghihintay matapos ang publish callback. Ang parehong grupo ng objects ay gumagamit ng path bilang key at `[Buffer, MIME type]` bilang value. Kapag walang na-configure na callback, babuild lamang.
- Ang S3 ay lumilikha at nagkumokompresa ng HTML ayon sa wika. Ang mga page ay naglo-load ng style, import map, at business script gamit ang fixed na `/B.js`. Ang mga multi-language link ay isusulat sa sitemap.
- Sa pagpapalabas, itakagay ang `Content-Type` ayon sa uri ng object. I-upload muna ang mga hashed resources. Sa unang integration, isulat muna ang `B.js`, tapos ang mga karaniwang pahina at ang homepage. Sa mga sunod-sunod na pagpapalabas, i-switch ang `B.js` pagkatapos ng homepage. Itakagay ang `Cache-Control: no-store` sa `/B.js`, at i-skip ang cache ng CDN at service worker.
- Ang `webc site s3 --preview` ay nagse-serve ng mga page at static assets direkta sa memory, laktawan ang publish callback. Maliban sa root path, ang mga address na may trailing slash ay nagse-redirect sa 301 papunta sa address na walang trailing slash, habang napanatili ang query parameters.
- Ang pangalan ng resource ay nagmumula sa hash ng final na content. Pinoproseso muna ng builder ang mga file na nirerefer, pagkatapos ay isinusulat muli ang mga reference at kinakalkula ang hash ng mga mas mataas na file. Kung magkaroon ng cycle dahil sa chunking, mabibigo ang build at ililista ang reference chain.

```sh
webc site app
webc site page --preview
webc site s3
```

- Ang `--conf` o `-c` ay tumutukoy sa site configuration file; sa default, binabasa nito ang `site/site.nt`.
- Ang `--preview` ay naglulunsad ng preview service pagkatapos ng build; ang listen address ay tinutukoy ng `preview.host` at `preview.port`.

### `i18n`

I-scan ang lahat ng component entries sa directory, at i-compile para gumawa ng dev-mode na per-component module o production-mode na content-hash aggregated language packs.

- `--dir`: Scan directory array, default ay `['ui']`
- `--from`: Fallback source language code, default ay `zh`
- `--mode`: Compile mode, sumusuporta sa `prod` at `dev`, default ay `prod`
- `--suffix`: Suffix ng filename ng production pack, kapag naka-set na empty string ay ilalabas ang bare hash name, default ay `.js`
- `--out`: Local output directory, default ay `dist/i18n`
- `--s3`: I-upload ang production language pack sa object storage at i-write ang returned links sa `lang_map`, default ay `false`
- `--tran`: Tumawag ng `tran` para salain ang mga entries bago mag-compile, default ay `false`
- `--include-demo`: Kung kasama ang mga entries sa `demo` directory, default ay `false`

### `tran`

Muna i-validate ang single-layer `.nt` syntax at interpolation variables gamit ang [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), pagkatapos tumawag sa [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) para salain ang mga entries at documentation.

- `--dir`: Directory array na sasalinin, kapag walang laman at mayroong `i18n.nt`, isasagawa ayon sa mga rules ng config file
- `-c, --conf`: Tukuyin ang path ng task config file
- `--from`: Source language code, default ay `zh`
- `-t, --to`: Tukuyin ang target language code array, sumusuporta sa comma-separated o repeated na pagpapasa ng argument
- `--api-conf`: Path ng model API config file (default ay mababasa ang `I18N_API_CONF` o system config directory na `i18n.site/api.nt`)
- `-j, --jobs`: Limit ng global na translation concurrency
- `--theirs`: Kapag mayroong Git conflict markers, i-prioritize ang merge side, default ay `false`
- `--purge`: Burahin ang translation cache ng target directory at lumabas, hindi humihingi ng translation API, default ay `false`
- `--check`: Isagawa ang `.nt` structure validation bago ang pagsasalin, maaaring i-skip gamit ang `--no-check`, default ay `true`
- `--plain`: Pilitin ang linya-sa-linyang output ng progreso ng pagsasalin; awtomatikong nire-refresh ang progress bar sa terminal bilang default; default `false`
- `--quiet`: I-disable ang real-time na output ng progreso ng pagsasalin, default `false`
- `--retry`: Bilang ng mga awtomatikong pagsusubok sa muling pagsasalin kapag nabigo ang ilang file, default ay `3`

## Programming interface

Ang bawat subcommand module ay matatagpuan sa `@webc.site/cli/cmd/`; ang default export na function ay tumatanggap ng options object o ng mga argumento ayon sa posisyon, at ang mga pangalan ng parameter ay nasa snake_case na anyo ng kaukulang command-line option.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, gumagawa ng component directory at ibinabalik ang absolute path nito.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, default na `comp` ay blangko, `port` ay `3000`, `host` ay `127.0.0.1`. Nagre-return ng `{ web, url }`, ang full-site mode ay may kasamang normalized na `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, ang default na output ay `dist/dl`, at ibinabalik nito ang `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, ang default na binabasa ay `dist/dl` at ang output ay `dist/pub`, ang pangalan ng package ay `@webc.site/ui`, at ibinabalik nito ang `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, kino-clone o hinahatak ang `webc` repository sa parent directory at nagsasagawa ng symlink sa mga component at transitive dependency ayon sa relative path, at ibinabalik ang `{ created, skipped, repo, action }`; sabay na ine-export ang `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)`, at ang mga status constant na `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, ang default na ini-scan ay `['ui']`, ang mode ay `prod`, ang output ay `dist/i18n`, at ibinabalik nito ang `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kapag totoo ang `clear`, ibinabalik nito ang `{ cleared }`; kung hindi, ibinabalik ang resulta ng pagsasalin ng SDK. Tinatanggap ng `on_progress(ev)` ang mga progress event; kasama sa mga field ng event ang `kind`, `done`, `total`, `hit`, `fail`, `out`, at `msg`. Nag-e-export din ang module ng `progressRender(plain, out)`, na nagbabalik ng progress rendering callback.
- `cmd/site.js`: `site(cwd)` ay nagbabalik ng site build task na may naka-configure nang translation callback at component publishing callback; maaari itong ipagpatuloy sa chain ng mga setting at tawagin ang `build()`.

Naka-centralize ang mga default value ng option sa `@webc.site/cli/const.js`, kabilang ang `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX`, at `DEFAULT_RETRY`.

## Config file

### Config ng translation task `i18n.nt`

Kapag ginagawa ang `webc tran` na walang tinukoy na `--dir`, hanapin ang `i18n.nt` sa working directory:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Path ng `i18n` directory o wildcard pattern na i-scan
- `from`: Source language code
- `to`: Listahan ng target language code, kapag iniwan ay sasalinin sa lahat ng supported na wika

Ang model API config `api.nt`, terminology list `i18n.term.nt`, at translation cache mechanism ay pinangangasiwaan ng [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Mga environment variable para sa object storage upload

Kapag pinapatakbo ang `webc i18n --s3`, ia-upload ang mga language pack ayon sa content hash gamit ang [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Gamitin ang `--suffix` para tukuyin kung isusulat ang mga ito bilang mga object na may extension o bilang mga object na walang extension.
