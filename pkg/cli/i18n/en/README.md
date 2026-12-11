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

Two-step build of zero-npm standalone components, then download to the target directory:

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

### `site`

Build a publishable static component demo site, outputting multilingual HTML, `/ls/<lang>.json`, per-component standalone demo language packs at `/i18n/demo/<Comp>/<lang>.js`, and the online component release package at `/c/`.

- `--ui-dir`: Component library root directory, default `ui`
- `--site-dir`: Showcase site source directory, default `site`
- `--conf, -c`: Path to the site configuration file; defaults to reading `<site-dir>/site.nt`
- `--from`: Source language code, default `zh`
- `--ext`: Route link extension (e.g., `.html` or an empty string)
- `--out`: Output directory, default `dist/site`
- `--suffix`: Content-hash language pack file name suffix, default `.js`
- `--s3`: Upload the main site's production language packs to object storage via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); defaults to `false`
- `--tran`: Run `tran` incremental translation before building (if a root `i18n.nt` exists, perform a full translation according to its rules); defaults to `false`
- `--preview`: Start a local HTTP preview service (including 404 fallback) after building; defaults to `false`
- `--port`: Local preview port, default `4173`
- `--host`: Local preview host address, default `127.0.0.1`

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

When `--s3` is enabled, uploads language packs by content hash via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); `--suffix` determines whether to write an object with an extension or without one.
