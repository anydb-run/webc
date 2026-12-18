# @webc.site/cli

`webc` command-line tool, responsible for component scaffolding generation, hot-update debugging, two-step standalone Web component building, zero-npm component download and installation, multilingual translation and compilation, and static demo site construction.

Each subcommand is also exported as a module by path, callable programmatically in Node or Bun scripts.

## Installation

Install the global CLI tool ([Bun](https://bun.sh/) must be installed first):

```sh
bun i -g @webc.site/cli
```

## Usage

Create and preview a single component or the full showcase site:

```sh
# Generate component, styles, entries, and demo template under ui/Alert
webc new Alert

# Start the full showcase site dev server
webc dev

# Start a single-component dev server
webc dev Copy
```

Run `webc add api` to install the default configurations for site requests, CAPTCHA, and login modals. Each module participating in initialization retains its own `default.js`; reinstallation after local modifications will preserve those changes. Using `--force` will overwrite local modifications. See [Site-wide Initialization](https://webc.site/zh/ui/api).

Build standalone components in two steps and download them to the target directory.

```sh
# Step 1: Compile ui/ into readable, relative-path, zero-npm dependency downloadable components (dist/dl)
webc dl

# Step 2: Generate minified, online URL-importable artifacts for CDN/npm publishing from dist/dl (dist/pub)
webc pub

# Download Copy and its dependency components from the default npm CDN to src/ui (without modifying package.json)
webc add Copy

# Download only specified languages on demand with a custom source or output directory
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Translate and build a demo site or language pack:

```sh
# Validate .nt syntax and perform incremental translation via @i18n.site/sdk
webc tran

# Compile language packs to dist/i18n only
webc i18n

# Build a standalone demo site (synchronously exports the online component package at /c/ and per-component lazily-loaded demo language packs); local preview can be started
webc site --preview
```

## CLI Arguments

### `new <name>`

Generate a purely functional component scaffold under the specified component directory, while creating `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl`, and `demo/i18n/<from>/_.nt`.

- `<name>`: required positional argument, the component name
- `--ui-dir`: component library root directory, defaults to `ui`
- `--from`: source language code, defaults to `zh`

### `dev [comp]`

Start an isolated debugging server for a single component or a demo site development server.

- `[comp]`: optional component name; when omitted, starts the full showcase service
- `--ui-dir`: component library root directory, defaults to `ui`
- `--site-dir`: Showcase site source directory, default `site`
- `--conf, -c`: Path to the site configuration file; defaults to reading `<site-dir>/site.nt`
- `--from`: source language code, defaults to `zh`
- `--ext`: Override the site route extension
- `--port`: Web debugging port, defaults to `3000`
- `--host`: Listen host address, default `127.0.0.1`

### `dl`

First build step: compile component directories into a readable, zero-npm-dependency standalone ESM directory (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, shared runtime `_/` and `manifest.json`).

- `--ui-dir`: Component library root directory, default `ui`
- `--from`: Source language code, default `zh`
- `--out`: Output directory, default `dist/dl`
- `--tran`: Run `tran` incremental translation before build, default `false`

### `pub`

Second build step: reads only the `dl` output directory and generates a two-layer publish package with a root containing minified `<Comp>.js` (inlined CSS, deduplicated split `svg/<hash>.js`, single-component directory `i18n/<Comp>/<lang>.js`) plus a `dl/` subdirectory.

- `--dl`: First build step result directory, default `dist/dl`
- `--out`: Publish package output directory, default `dist/pub`
- `--name`: Generated `package.json` package name, default `@webc.site/ui`
- `--ver`: Specify package version; when omitted, reads the current working directory `package.json` or falls back to `0.1.0`

### `add <comp..>`

Download zero-npm components and transitive dependencies from first-step `dl` artifacts to the target directory. Does not modify the host `package.json` and maintains `cache.csv` in the output directory to protect locally modified files (skips by default when local modifications are detected; no overwrite).

- `<comp..>`: Required positional argument; supports component name (`Copy`), package-qualified name (`@scope/pkg@ver/Comp`), or an online URL
- `--from, --src`: Component source, supporting npm package names, local directories, or remote HTTP addresses; defaults to `@webc.site/ui`
- `-o, --out`: Target write directory, default `src/ui`
- `--lang`: Specify the list of language codes to download (the fallback source language is always retained; when omitted, downloads all available languages)
- `--force`: Force overwrite when locally modified files exist, default `false`

Multilingual components depend on `$i18n/_.js` via a relative import. `webc dl` compiles the component entry point, the helper JS modules referenced by the entry, and the `$i18n` macros in `default.js`. `webc add` automatically installs this module; to install it standalone, use `webc add '$i18n'`. Once published to a CDN, the corresponding file is `$i18n.js`.

### `site [mode]`

Use `webc site app`, `webc site page`, or `webc site s3` to select a build mode. Omitting one defaults to building `page`. Within a repo, `bun site` can be used in place of `webc site`.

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

- `app` is designed for mobile WebView. Entry routes use the `#/zh/doc/dev` format. Page data, demos, entries, and code dependencies are all bundled into a single JS file. Styles are embedded with the bundle, using system fonts. Business APIs are still provided by the application.
- `page` deploys the entire `page/` to the site root. Each route defaults to generating an `index.html` in its directory; visiting `/zh/doc/dev` loads the pre-rendered document. In-site navigation loads JSON on demand. 404, RSS, sitemap, icons, and `/c/` component packages are preserved.
- `s3` first uploads objects under `assets/` to a dedicated asset domain with Content-Type set per `mime.json`, then publishes `www/`. The asset domain must allow cross-origin reads from the main site, and the main site's Cookie scope should exclude the asset domain. HTML and SEO files remain on the main site.

Write publish settings to `site/site.nt`; when switching modes, pass only the mode name.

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

- `out` is the shared output root for all three modes. `ui_dir` specifies the component library directory, and `from` specifies the source language.
- `page.prefix` sets the asset path, defaulting to `/a/`. Changing it to `/static/` also writes assets to `page/static/`.
- Set `s3.prefix` to the dedicated asset domain and path. Replace the example domain before publishing. Setting `s3.extensionless` to `false` preserves each file's original extension.
- Both web modes support `ext: .html` to retain the page extension, and `cdn_out` to specify a separate asset output directory. The output directory is resolved relative to the working directory and is cleared during build; use a dedicated directory.
- Setting `tran: true` at the top level enables incremental translation before the build; it is off by default.

`publish` points to a JS config file in the same directory as `site.nt`, loaded at build time. The example below bundles dependencies for Page and loads a pinned version of `icode` from jsDelivr for S3. If Page uses the same mapping, add `page: { importmap }` to the export object.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- `importmap` keys can match a module exactly or use a package prefix ending in `/` to match sub-paths. Prefix mapping values must also end in `/`. When no mapping is specified, local dependencies are bundled. App always bundles dependencies.
- By default, only writes to disk. To upload at build time, add `async upload(key, buf, mime)` to the JS config's `s3`. Write `buf` as-is to the object at `prefix + key` with Content-Type set to `mime`. The builder waits for uploads to complete; a failed upload should throw. The return value does not participate in naming.
- Asset names are derived from the final content hash. The builder processes referenced files first, then rewrites references and computes the hash for the upper-level file. If chunks form a cycle, the build fails and lists the reference chain.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` or `-c` specifies the site config file, defaulting to `site/site.nt`.
- `--preview` starts a preview server after the build; the listen address is determined by `preview.host` and `preview.port`.

### `i18n`

Scan all component entries within the specified directories and compile to generate per-component module language packs in dev mode or content-hash aggregated language packs in prod mode.

- `--dir`: Scan directory array, default `['ui']`
- `--from`: Fallback source language code, default `zh`
- `--mode`: Compile mode; supports `prod` and `dev`, default `prod`
- `--suffix`: Production package file name suffix; when set to an empty string, outputs a bare hash name, default `.js`
- `--out`: Local output directory, default `dist/i18n`
- `--s3`: Upload production language packs to object storage and write returned links into `lang_map`, default `false`
- `--tran`: Call `tran` to translate entries before compiling, default `false`
- `--include-demo`: Whether to include entries under the `demo` directory, default `false`

### `tran`

First validates single-layer `.nt` syntax and interpolation variables using [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), then calls [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) to translate entries and docs.

- `--dir`: Array of directories to translate; when empty and `i18n.nt` exists, executes per the config file rules
- `-c, --conf`: Specify the task config file path
- `--from`: Source language code, default `zh`
- `-t, --to`: Specify target language code array; supports comma-separated values or repeated arguments
- `--api-conf`: Model API config file path (defaults to reading `I18N_API_CONF` or the system config directory `i18n.site/api.nt`)
- `-j, --jobs`: Global translation concurrency limit
- `--theirs`: When Git conflict markers exist, prefer the incoming side, default `false`
- `--purge`: Clear the target directory translation cache and exit without requesting the translation API, default `false`
- `--check`: Run `.nt` structure validation before translation; can be skipped with `--no-check`, default `true`
- `--plain`: Force per-line translation progress output; by default the terminal auto-refreshes the progress bar, default `false`
- `--quiet`: Disable real-time translation progress output, default `false`
- `--retry`: Number of automatic retry rounds to fill in missing translations when some files fail; defaults to `3`

## Programming Interface

Each subcommand module is located in `@webc.site/cli/cmd/`. The default exported function accepts an options object or positional arguments, with parameter names in the snake_case form of the corresponding command-line options.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')` generates a component directory and returns its absolute path.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })` defaults `comp` to empty, `port` to `3000`, and `host` to `127.0.0.1`. Returns `{ web, url }`; in full-site mode, it also includes the normalized `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` defaults the output to `dist/dl` and returns `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` reads from `dist/dl` by default and outputs to `dist/pub`. The package name is `@webc.site/ui`. Returns `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })` defaults the source to `@webc.site/ui` and the output to `src/ui`. `fetchFn` can replace the network request; `cdn_li` specifies a list of CDN hosts. Returns `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` defaults the scan targets to `['ui']`, the mode to `prod`, and the output to `dist/i18n`. Returns `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. If `clear` is true, returns `{ cleared }`; otherwise, returns the SDK translation results. `on_progress(ev)` receives progress events with fields including `kind`, `done`, `total`, `hit`, `fail`, `out`, and `msg`. The module also exports `progressRender(plain, out)`, which returns a progress-rendering callback.
- `cmd/site.js`: `site(cwd)` returns a site-build task with translation and component-publishing callbacks already configured. You can continue chaining settings and call `build()`.

Default option values are centralized in `@webc.site/cli/const.js`, including `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX`, and `DEFAULT_RETRY`.

## Config File

### Translation task config `i18n.nt`

When running `webc tran` without specifying `--dir`, looks for `i18n.nt` in the working directory:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: `i18n` directory path or wildcard pattern to scan
- `from`: Source language code
- `to`: Target language code list; when omitted, translates to all supported languages

The model API config `api.nt`, glossary `i18n.term.nt`, and translation cache mechanism are managed centrally by [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Object Storage Upload Environment Variables

When running `webc i18n --s3`, language packs are uploaded via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) using content-hash naming; `--suffix` determines whether to write an object with or without an extension.
