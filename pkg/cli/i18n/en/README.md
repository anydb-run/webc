# @webc.site/cli

The `webc` CLI tool, responsible for component scaffolding generation, hot-update debugging, two-step standalone Web component builds, component synchronization via Git and relative-path symlinks, multi-locale translation compilation, and static showcase site builds.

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

Two-step build of standalone components, or symlink component synchronization from the `webc` repository in the parent directory.

```sh
# Step 1: Compile ui/ into readable, relative-path, zero-npm dependency downloadable components (dist/dl)
webc dl

# Step 2: Generate minified, online URL-importable artifacts for CDN/npm publishing from dist/dl (dist/pub)
webc pub

# Clone or update ../webc in the parent directory, scan project references, and symlink components and their transitive dependencies to ext/webc
webc add

# Explicitly symlink a specified component, or skip git pull to reuse the local repository
webc add Copy --no-pull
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

The first letter determines the scaffold type. Existing directories are not overwritten.

- `webc new motionCurve` uses camelCase naming, generating a plain-script entry `_.js` and a deferred `i18n/<from>/README.md`.
- `webc new Alert` uses PascalCase naming, generating a component entry, styles, documentation, a component glossary entry, and a standalone demo.

- `<name>`: required positional argument, the component name
- `--ui-dir`: component library root directory, defaults to `ui`
- `--from`: source language code, defaults to `zh`
- `--cat`: category name to write into `site/compGroup.js` (lowerCamelCase names default to `cat_js`)

### `check`

Runs style unit checks, repo static spec guards, `ext/webc` symlink validation (when present, validated against the parent directory `../webc/ui`), and `knip` in a unified pass. Exits with a non-zero status on failure.

### `dev [comp]`

Start an isolated debugging server for a single component or a demo site development server.

- `[comp]`: optional component name; when omitted, starts the full showcase service
- `--ui-dir`: component library root directory, defaults to `ui`
- `--site-dir`: Showcase site source directory, default `site`
- `--conf, -c`: Path to the site configuration file; defaults to reading `<site-dir>/site.nt`
- `--from`: source language code, defaults to `zh`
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

### `add [comp..]`

Automatically clones or fast-forward pulls the `webc` repository in the host project's parent directory (default `../webc`). After scanning project source code and built-in views enabled by `site.nt`, it symlinks the required components and their transitive dependencies to `ext/webc` via relative paths. If the workspace has uncommitted changes or is offline, the local copy is retained and symlink synchronization proceeds.

- `[comp..]`: optional positional argument; when omitted, project references are scanned automatically; when specified, symlinks are created for the given components and their transitive dependencies
- `--ext, --out`: target external component directory, default `ext/webc`
- `--from`: directly specify a local `ui` directory, skipping `git clone` and `git pull`
- `--repo`: Git repository URL used when cloning `webc`, default `https://atomgit.com/anydb/webc.git`
- `--site-dir`: site configuration and entry directory used to scan enabled built-in views, default `site`
- `--pull` / `--no-pull`: whether to run `git pull` when a `webc` repository already exists in the parent directory, default `true`
- `--list`: list symlinked components and their status
- `--check`: verify whether dangling, incorrect, or conflicting symlinks exist; exits with a non-zero status on anomalies
- `--prune`: remove symlinks no longer referenced by project source or transitive dependencies

Multi-locale components depend on `$i18n/_.js` via relative imports. `webc dl` compiles the component entry, auxiliary JS modules referenced by the entry, and the `$i18n` macro in `default.js`. `webc add` automatically links that module and its transitive dependencies; to link it on its own, use `webc add '$i18n'`. After publishing to a CDN it maps to `$i18n.js`.

### `site [mode]`

Use `webc site app`, `webc site page`, or `webc site s3` to select a build mode. Omitting one defaults to building `page`. Within a repo, `bun site` can be used in place of `webc site`.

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

- `app` is designed for mobile WebView. Entry routes use the `#/zh/doc/dev` format. Page data, demos, entries, and code dependencies are all bundled into a single JS file. Styles are embedded with the bundle, using system fonts. Business APIs are still provided by the application.
- `page` deploys the entire `page/` directory to the site root. The server must map `/zh/doc/dev` to `/zh/doc/dev.html`. Internal navigation loads JSON on demand. Preserve 404, RSS, the sitemap, icons, and the `/c/` component package.
- `s3` is constructed in memory only. The resource domain serves hashed assets and `<hash>.md` content; the main site serves pages, indexes, and sitemaps. The resource domain must allow cross-origin reads from the main site. The homepage uses `index.html`; other pages use object keys such as `zh` and `zh/doc/dev` directly. Legacy links like `/zh/` 301-redirect to `/zh`, preserving query parameters.

Both online modes publish [llms.txt](https://llmstxt.org/) and `sitemap.xml` at the site root. The model selects a language from `/llms.txt`, then locates the corresponding Markdown content via `/zh/llms.txt`. Search engines only need to submit `/sitemap.xml`, which lists gzip shards per language. Content URLs for `page` take the form `/zh/doc/dev.md`, while those for `s3` are composed of `s3.prefix` and the filename. Ensure content is publicly readable.

Write the publishing settings to `site/site.nt`, where `url` is used to generate canonical addresses and absolute links in the index.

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

- `out` specifies the output root directory for `page` and `app`. `from` specifies the source language used for scanning pages and translation.
- `lang.default` is the language used when the visitor's language does not match, defaulting to `en` and must be a language supported by the site; `lang.order` specifies the priority order of the language menu.
- When translations for published pages are missing, empty, or marked as drafts, the build lists all missing items at once and keeps the previous publish directory.
- `page.prefix` sets the asset path, defaulting to `/a/`. Changing it to `/static/` also writes assets to `page/static/`.
- Set `s3.prefix` to the dedicated asset domain and path. Replace the example domain before publishing. Setting `s3.extensionless` to `false` preserves each file's original extension.
- `page` can set `cdn_out` to specify a separate output directory for resources. The output directory is resolved relative to the working directory and is cleared on build; use a dedicated directory.
- Setting `tran: true` at the top level runs an incremental translation pass before the local build. In S3 mode, only existing translations are read.

`publish.js` and `site.nt` are in the same directory and are loaded during the build. The example below makes Page bundle the dependency, allowing S3 to load a specified version of `lang` from jsDelivr. If Page also uses the same mapping, add `page: { importmap }` to the exported object.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- `importmap` keys can match a module exactly or use a package prefix ending in `/` to match sub-paths. Prefix mapping values must also end in `/`. When no mapping is specified, local dependencies are bundled. App always bundles dependencies.
- Configure `s3.publish(assets, pages)` in `publish.js`. The builder collects the complete manifest in memory and waits for the publish callback to complete. Both objects are keyed by path with values of `[Buffer, MIME type]`. If no callback is configured, only the build runs.
- S3 generates and compresses HTML per language. Pages load styles, import maps, and application scripts through a fixed `/B.js`. Multilingual links are written to the sitemap.
- Set the `Content-Type` based on the object type during deployment. Upload the hash resource first. For the initial integration, write `B.js` first, followed by the regular page and the homepage. For subsequent deployments, switch `B.js` after the homepage. Set `Cache-Control: no-store` for `/B.js` and ensure the CDN and service worker skip caching.
- `webc site s3 --preview` serves pages and static assets directly from memory, skipping the publish callback. For all paths except the root, URLs ending with a trailing slash are 301-redirected to the version without it, preserving query parameters.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`. Defaults: `comp` is empty, `port` is `3000`, `host` is `127.0.0.1`. Returns `{ web, url }`; the full-site mode also includes a normalized `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })` defaults the output to `dist/dl` and returns `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })` reads from `dist/dl` by default and outputs to `dist/pub`. The package name is `@webc.site/ui`. Returns `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` — clones or pulls the `webc` repository in the parent directory and symlinks components and transitive dependencies via relative paths; returns `{ created, skipped, repo, action }`. Also exports `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)`, and status constants `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })` defaults the scan targets to `['ui']`, the mode to `prod`, and the output to `dist/i18n`. Returns `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. If `clear` is true, returns `{ cleared }`; otherwise, returns the SDK translation results. `on_progress(ev)` receives progress events with fields including `kind`, `done`, `total`, `hit`, `fail`, `out`, and `msg`. The module also exports `progressRender(plain, out)`, which returns a progress-rendering callback.
- `cmd/site.js`: `site(cwd)` returns a site-build task with translation and component-publishing callbacks already configured. You can continue chaining settings and call `build()`.

Option defaults are centralized in `@webc.site/cli/const.js`, including `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX`, and `DEFAULT_RETRY`.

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
