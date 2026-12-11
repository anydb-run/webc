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

Dalawang hakbang na pagbuo ng standalone na komponente na walang npm dependency, at i-download sa target directory:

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

### `site`

Buuin ang isang publishable na static component demo site, na may output na multi-language HTML, `/ls/<lang>.json`, standalone na demo language pack ng component sa `/i18n/demo/<Comp>/<lang>.js`, at `/c/` online component release pack.

- `--ui-dir`: Root directory ng component library, default ay `ui`
- `--site-dir`: Source directory ng showcase site, default ay `site`
- `--conf, -c`: Path ng config file ng site; sa default, babasahin ang `<site-dir>/site.nt`
- `--from`: Source language code, default ay `zh`
- `--ext`: Extension ng route link (hal., `.html` o empty string)
- `--out`: Output directory, default ay `dist/site`
- `--suffix`: Suffix ng filename ng content-hash language pack, default ay `.js`
- `--s3`: I-upload ang production language pack ng pangunahing site sa object storage gamit ang [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); sa default, `false`
- `--tran`: Bago ang build, isagawa muna ang `tran` para sa incremental na pagsasalin (kung mayroong `i18n.nt` sa root directory, isasagawa ang full translation ayon sa mga rule nito); sa default, `false`
- `--preview`: Pagkatapos ng build, simulan ang lokal na HTTP preview service (kasama ang 404 fallback); sa default, `false`
- `--port`: Port ng local preview, default ay `4173`
- `--host`: Host address ng local preview, default ay `127.0.0.1`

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

Kapag naka-enable ang `--s3`, i-upload ang language pack ayon sa content hash gamit ang [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), gamit ang `--suffix` para tukuyin kung isusulat ang object na may extension o walang suffix.
