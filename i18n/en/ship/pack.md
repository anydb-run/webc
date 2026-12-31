# Two-Step Distribution and Online Import for Components

The standalone component library uses a two-step build that serves both distribution scenarios: downloading source for on-demand modification and direct import from an online URL.

## Step 1: `webc dl` downloads the source package

```sh
webc dl
```

The default output directory is `dist/dl`. Outputs are zero-npm-dependency, human-readable native ESM modules:

- `<Comp>/_.js` and `<Comp>/_.css`: script and styles for a single component, preserving relative path references
- `<Comp>/i18n/<lang>.js`: standalone term package for the component, split by language
- `<Comp>/svg/`: SVG source files referenced by the component
- `_/`: lightweight runtime primitives shared across components
- `manifest.json`: records output filenames and content digests for strict validation in Step 2

Publishing filter rules:

- Reads the source language's `i18n/<from>/README.md` to determine publishing status; draft components marked `publish: false` are automatically excluded.
- If a public component directly or indirectly depends on a draft, the command terminates before clearing the output directory and prints the full dependency chain.

Common flags: `--ui-dir` (default `ui`), `--from` (default: inherits site config or `zh`), `--out` (default `dist/dl`), `--tran` (runs incremental translation before the build).

## Step 2: `webc pub` publishing and online import package

```sh
webc pub
```

Strictly reads Step 1 outputs per the manifest and digests in `dist/dl/manifest.json` (missing files, invalid paths, or digest mismatches cause immediate termination), and writes a two-tier package to `dist/pub`:

- Root-level minified single file `<Comp>.js`: styles are inlined, suitable for direct online import via CDN or npm.
- Shared graphic deduplication: `svg/<hash>.js` stores SVGs referenced by multiple components; graphics used by a single component are inlined directly into styles.
- Term sub-packages: `i18n/<Comp>/<lang>.js` loaded on demand per component and language.
- `dl/` subdirectory: preserves the full uncompressed, readable source package generated in Step 1.

Common flags: `--dl` (default `dist/dl`), `--out` (default `dist/pub`), `--name` (package name in `package.json`, default `@webc.site/ui`), `--ver` (version; if omitted, reads the current `package.json` or falls back to `0.1.0`).

## Direct import via online URL

After publishing to npm or a CDN, browsers and frontend apps can import directly by URL:

```js
// Interactive component
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'

// Style-only component imported for side effects only
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Standalone multilingual package compilation: `webc i18n`

Use `webc i18n` when you need to compile or upload language dictionaries separately:

```sh
# Outputs the production package to dist/i18n by default
webc i18n

# Compile component-level dictionaries or upload to object storage
webc i18n --mode comp
webc i18n --s3
```

Three modes are supported:

- `prod`: default; excludes draft components and generates a language-merged production package.
- `comp`: outputs dictionaries split by component.
- `dev`: outputs to `.cache/i18n`; allows draft components but prohibits uploading.

Use `--suffix` to control whether the `.js` extension is retained (pass an empty string to output bare hash names); use `--include-demo` to include demo terms. For all CLI options, see the [command-line reference](../../../pkg/cli/i18n/zh/README.md).
