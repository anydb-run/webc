# @webc.site/cli

`webc` command-line tool na may responsibilidad sa pagbuo ng component scaffolding, hot-update debugging, two-step na pagbuo ng standalone na Web component, pag-download at pag-install ng component nang walang npm, pagsasalin at pag-compile ng multi-language, at pagbuo ng static na demo site.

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

Patakbuhin ang `webc add api` para i-install ang default na configuration para sa site requests, verification code, at login popup. Bawat module na kasama sa initialization ay may sariling `default.js`; kapag inulit ang installation pagkatapos ng lokal na pagbabago, mananatili ang mga pagbabagong ito. Ang `--force` ay mag-o-overwrite ng mga lokal na pagbabago. Tingnan ang [Initialization ng Buong Site](https://webc.site/zh/ui/api) para sa detalye.

Dalawang hakbang ang pagbuo ng isang independent na component, at idedownload ito sa target na directory.

```sh
# Unang hakbang: i-compile ang ui/ bilang madaling basahin, relative-path, zero-npm dependency na downloadable na komponente (dist/dl)
webc dl

# Ikalawang hakbang: gumawa ng minified at online URL-importable na artifacts para sa CDN/npm publishing mula sa dist/dl (dist/pub)
webc pub

# I-download ang Copy at ang mga dependent na komponente nito mula sa default na npm CDN patungong src/ui (hindi ginagawa ang package.json)
webc add Copy

# I-download lamang ang tinutukoy na wika ayon sa pangangailangan at i-customize ang source o output directory
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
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

Bumuo ng pure functional component scaffolding sa tinukoy na component directory, at sabay na lumikha ng `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl`, at `demo/i18n/<from>/_.nt`.

- `<name>`: Kinakailangang positional argument, pangalan ng komponente
- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--from`: Source language code, default ay `zh`

### `dev [comp]`

Simulan ang isolated na debugging para sa isang component o ang development server ng demo site.

- `[comp]`: Opsyonal na pangalan ng komponente, kapag iniwan ay i-launch ang buong showcase service ng site
- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--site-dir`: Source directory ng showcase site, default ay `site`
- `--conf, -c`: Path ng config file ng site; sa default, babasahin ang `<site-dir>/site.nt`
- `--from`: Source language code, default ay `zh`
- `--ext`: Palitan ang extension ng site route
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

### `add <comp..>`

I-download ang zero-npm na komponente at transitive dependencies mula sa unang hakbang na `dl` artifacts patungong target directory, hindi ginagawa ang host `package.json`, at pinapanatili ang `cache.csv` sa output directory para protektahan ang local na manually modified na files (default ay i-skip kapag natagpuan ang local modifications, hindi i-overwrite).

- `<comp..>`: Kinakailangang positional argument, sumusuporta sa pangalan ng komponente (`Copy`), package qualified name (`@scope/pkg@ver/Comp`), o online URL
- `--from, --src`: Pinagmulan ng component; sinusuportahan ang npm package name, lokal na directory, o remote na HTTP address; sa default, `@webc.site/ui`
- `-o, --out`: Target write directory, default ay `src/ui`
- `--lang`: Tukuyin ang listahan ng language code na i-download (laging pinapanatili ang fallback source language; kapag iniwan, i-download ang lahat ng available na wika)
- `--force`: I-force ang overwrite kapag mayroong local na manually modified na files, default ay `false`

Ang mga component na gumagamit ng maraming wika ay umaasa sa pamamagitan ng relative import sa `$i18n/_.js`. Iko-compile ng `webc dl` ang entry ng component, ang mga auxiliary JS module na tinutukoy ng entry, at ang `$i18n` macro sa `default.js`. Awtomatikong i-install ng `webc add` ang module na ito; kapag hiwalay na i-install, gamitin ang `webc add '$i18n'`; pagkatapos i-publish sa CDN, ito ay tumutugma sa `$i18n.js`.

### `site [mode]`

Piliin ang build mode gamit ang `webc site app`, `webc site page`, o `webc site s3`. Kung hindi ito isasama, `page` ang i-build. Sa loob ng repo, maaaring gamitin ang `bun site` bilang kapalit ng `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- Ang `app` ay angkop para sa mobile WebView. Ang entry point ay gumagamit ng routing na sa format ng `#/zh/doc/dev`. Ang page data, demos, glossary entries, at code dependencies ay isinasama lahat sa iisang JS. Ang mga style ay naka-embed sa package at gumagamit ng system font. Ang mga business interfaces ay ibinibigay pa rin ng application.
- Ang `page` ay nagde-deploy ng buong `page/` sa root directory ng site. Bawat route ay default na nagpo-produce ng `index.html` sa kaukulang subdirectory; pag-access sa `/zh/doc/dev`, mababasa ang pre-rendered na dokumento. Ang mga in-site na transisyon ay naglo-load ng JSON ayon sa pangangailangan. Pinapanatili ang 404, RSS, sitemap, icons, at `/c/` component package.
- Ang `s3` ay una, ina-upload ang mga object sa ilalim ng `assets/` sa isang hiwalay na resource domain gamit ang Content-Type na tinukoy sa `mime.json`, pagkatapos ay ipinapublish ang `www/`. Dapat payagan ng resource domain ang cross-origin read mula sa main site, at dapat huwag isama ang resource domain sa scope ng mga Cookie ng main site. Ang HTML at SEO files ay nanatili sa main site.

Isulat ang mga publish settings sa `site/site.nt`; kapag nagpapalit ng mode, ipasa lamang ang pangalan ng mode.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- Ang `out` ay ang shared na output root directory para sa tatlong mode. Tinutukoy ng `ui_dir` ang directory ng component library, at tinutukoy ng `from` ang source language.
- Tinutukoy ng `page.prefix` ang resource path, na default na `/a/`. Kapag pinalitan ito sa `/static/`, isusulat din ang mga resource sa `page/static/`.
- Sa `s3.prefix`, ilagay ang hiwalay na resource domain at path. Bago mag-publish, palitan ang sample domain. Kapag itinakda ang `s3.extensionless` sa `false`, mapapanatili ang orihinal na extension ng bawat uri ng file.
- Sa parehong web mode, maaaring itakda ang `ext: .html` para mapanatili ang page extension, at itakda ang `cdn_out` para tukuyin ang hiwalay na resource output directory. Ang output directory ay nire-resolve kaugnay sa working directory; lilinisin ito sa panahon ng build, kaya gumamit ng nakalaang directory.
- Kapag itinakda ang `tran: true` sa top level, mapapatakbo ang incremental translation bago ang build; naka-off ito sa default.

Ang `publish` ay tumutukoy sa JS configuration file na nasa parehong directory ng `site.nt`, at nina-load ito sa panahon ng build. Sa halimbawa sa ibaba, pinapabuild ng Page ang mga dependency nito, habang kinukuha naman ng S3 ang partikular na bersyon ng `icode` mula sa jsDelivr. Kung gagamitin din ng Page ang parehong mapping, idagdag ang `page: { importmap }` sa exported object.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Ang mga key sa `importmap` ay maaaring eksaktong tumugma sa mga module, o gumamit ng package prefix na may `/` sa dulo para tumugma sa mga subpath. Ang value ng prefix mapping ay dapat ding magtapos sa `/`. Kung walang mapping, gagamitin ang local na dependency bundling. Palaging binubundling ng App ang mga dependency nito.
- Sa default, isinusulat lamang ito sa disk. Para i-upload habang nagbu-build, idagdag sa `s3` ng JS config ang `async upload(key, buf, mime)`. Isulat ang `buf` nang walang pagbabago sa object na tumutugma sa `prefix + key`, at itakda ang Content-Type sa `mime`. Hihintayin ng builder ang pagkumpleto ng upload; kung mabigo ito, dapat mag-throw ng exception. Hindi kasama sa naming ang return value.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, ang default na `comp` ay walang laman, ang `port` ay `3000`, at ang `host` ay `127.0.0.1`. Ibinabalik nito ang `{ web, url }`; sa full-site mode, kasama rin ang normalized na `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, ang default na output ay `dist/dl`, at ibinabalik nito ang `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, ang default na binabasa ay `dist/dl` at ang output ay `dist/pub`, ang pangalan ng package ay `@webc.site/ui`, at ibinabalik nito ang `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, ang default na source ay `@webc.site/ui` at ang output ay `src/ui`. Maaaring palitan ng `fetchFn` ang network request, at tinutukoy ng `cdn_li` ang listahan ng CDN host. Ibinabalik nito ang `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, ang default na ini-scan ay `['ui']`, ang mode ay `prod`, ang output ay `dist/i18n`, at ibinabalik nito ang `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Kapag totoo ang `clear`, ibinabalik nito ang `{ cleared }`; kung hindi, ibinabalik ang resulta ng pagsasalin ng SDK. Tinatanggap ng `on_progress(ev)` ang mga progress event; kasama sa mga field ng event ang `kind`, `done`, `total`, `hit`, `fail`, `out`, at `msg`. Nag-e-export din ang module ng `progressRender(plain, out)`, na nagbabalik ng progress rendering callback.
- `cmd/site.js`: `site(cwd)` ay nagbabalik ng site build task na may naka-configure nang translation callback at component publishing callback; maaari itong ipagpatuloy sa chain ng mga setting at tawagin ang `build()`.

Ang mga default value ng option ay nakasentro sa `@webc.site/cli/const.js`, kabilang ang `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX`, at `DEFAULT_RETRY`.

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
