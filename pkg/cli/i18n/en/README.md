# @webc.site/cli

The `webc` CLI tool, responsible for component scaffolding, hot-reload debugging, two-step standalone web component builds, zero-npm component download and install, multi-language translation compilation, and Web & Lynx production bundling.

Each subcommand is also exported as a module by path, callable programmatically in Node or Bun scripts.

## Installation

Install the global CLI tool ([Bun](https://bun.sh/) must be installed first):

```sh
bun i -g @webc.site/cli
```

## Usage

Create and preview a single component or the full showcase site:

```sh
# Generate component, styles, i18n entries, and preview template under ui/Alert
webc new Alert

# Start the full showcase site dev server
webc dev

# Start a single-component debug server with the Lynx bundle service and desktop container
webc dev Copy --lynx --desktop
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
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Translate and build the full site or dual-target application:

```sh
# Validate .nt syntax and perform incremental translation via @i18n.site/sdk
webc tran

# Compile dual-target language packs to dist/i18n only
webc i18n --target all

# Compile language packs and build Web and Lynx production artifacts
webc build --target all

# Build a standalone showcase site (sync-exports /c/ online component packages), optionally starts a local preview service
webc site --preview
```

## CLI Arguments

### `new <name>`

Generate a pure functional component scaffold in the specified component directory.

- `<name>`: required positional argument, the component name
- `--ui-dir`: component library root directory, defaults to `ui`
- `--from`: source language code, defaults to `zh`

### `dev [comp]`

Start a single-component or full showcase site dev server.

- `[comp]`: optional component name; when omitted, starts the full showcase service
- `--ui-dir`: component library root directory, defaults to `ui`
- `--from`: source language code, defaults to `zh`
- `--port`: Web debug port, defaults to `3000` (Lynx service uses `port + 1`)
- `--host`: Listen host address, default `127.0.0.1`
- `--lynx`: Start Lynx compile dev server and `/_webc_reload` auto-refresh channel simultaneously, default `false`
- `--desktop`: Enable Lynx debug and start `desktop/lynxtron` desktop debug host, default `false`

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
- `--from`: Component source; supports npm package name, local directory, or remote HTTP address, default `@webc.site/ui`
- `-o, --out`: Target write directory, default `src/ui`
- `--lang`: Specify the list of language codes to download (the fallback source language is always retained; when omitted, downloads all available languages)
- `--force`: Force overwrite when locally modified files exist, default `false`

### `site`

Build a publishable static component showcase site, outputting component list JSON and Markdown docs under each language, and mounting an independent publish package at `/c/` (including `/c/dl/`).

- `--ui-dir`: Component library root directory, default `ui`
- `--site-dir`: Showcase site source directory, default `site`
- `--from`: Source language code, default `zh`
- `--out`: Output directory, default `dist/site`
- `--suffix`: Content-hash language pack file name suffix, default `.js`
- `--s3`: Upload production language packs to object storage via [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), default `false`
- `--tran`: Run `tran` incremental translation before build, default `false`
- `--preview`: Start a local HTTP preview server after build (with SPA fallback), default `false`
- `--port`: Local preview port, default `4173`
- `--host`: Local preview host address, default `127.0.0.1`

### `i18n`

Scan all component entries within the specified directories and compile to generate per-component module language packs in dev mode or content-hash aggregated language packs in prod mode.

- `--dir`: Scan directory array, default `['ui']`
- `--from`: Fallback source language code, default `zh`
- `--target`: Compile target; supports `web`, `lynx`, or `all`, default `web`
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

### `build`

Execute production language pack compilation, `$i18n` AST replacement, and Rsbuild dual-target build.

- `--entry`: Entry file path; when omitted, automatically locates the first component's `demo/_.js` or `_.js`
- `--dir`: Entry scan directory array, default `['ui']`
- `--from`: Source language code, default `zh`
- `--target`: Build target; supports `web`, `lynx`, or `all`, default `web`
- `--suffix`: Production language pack suffix, default `.js`
- `--out`: Output root directory, default `dist`
- `--s3`: Upload language packs to object storage and inject the online URL into the entry config, default `false`
- `--tran`: Auto-run `tran` before build, default `false`
- `--desktop`: Sync-build Lynx artifacts and copy `main.lynx.bundle` to `desktop/lynxtron`, default `false`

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
