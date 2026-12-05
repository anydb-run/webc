# webc

A framework-free functional component system and build toolchain spanning Web and Lynx.

Each component keeps its source, styles, multilingual entries, and preview entry in a self-contained directory; the build stage can emit native ESM artifacts with zero npm dependencies that can be downloaded and modified directly or `import`ed via an online URL.

Built on [oxc-parser](https://www.npmjs.com/package/oxc-parser), `$i18n` calls are rewritten at compile time into language-pack lookups indexed by position, so switching languages refreshes on-screen text in place without reloading the page.

During development, entries are loaded on demand per component with hot reload; standalone published packages load the matching language on demand per component; full-site builds merge by language into content-hashed files that can optionally be uploaded to object storage or written to a local directory.

## Install

Install the command-line tool globally ([Bun](https://bun.sh/) must be installed first):

```sh
bun i -g @webc.site/cli
```

## Usage

Create a component, start the showcase preview, build a standalone component package in two steps, and download it into a consuming project:

```sh
# Scaffold a new component
webc new Alert

# Start the showcase preview with all components
webc dev

# Start isolated debugging for a single component (optionally enable the Lynx debug stream)
webc dev Copy --lynx

# Step 1: build readable, zero-npm-dependency downloadable components into dist/dl
webc dl

# Step 2: build dual-layer packages (online URL imports + npm publishing) from dist/dl into dist/pub
webc pub

# Download components and their dependencies with zero npm from a CDN or local directory into src/ui (without touching package.json)
webc add Copy Toast -o src/ui

# Build full-site production assets and content-hashed language packs
webc build --target all
```

You can also import the Step 2 build artifacts directly in the browser or in front-end code via an online URL:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Package structure

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): command-line tool integrating scaffolding, debugging, translation, two-step build, zero-npm download, and full-site bundling workflows
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` AST compiler, import dependency scanner, and `.nt` language-pack compilation validator
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): multilingual state management, global cross-instance bus, cross-tab broadcasting, and dual-platform runtime loader
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) plugin and showcase middleware that unify Web and [Lynx](https://lynxjs.org/) build configuration
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): browser-native node operations, style injection, event binding, clipboard, and virtual scrollbar primitives
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): node primitives aligned across both platforms on top of Lynx Element PAPI, plus main/background dual-thread bridging
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimal pure-function reactive value container and derived subscription primitives

## Component directory

Each component lives under `ui/<component-name>/` and is self-contained with all runtime and documentation resources:

- `_.js`: component main entry, exports the mount function `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) styles, written within the scope of the component root class name, with no cross-component `@import`
- `i18n/<lang>/_.nt`: single-level flat key-value entries, supporting [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
- `i18n/<lang>/README.md`: component documentation; the first-line title is used as the showcase index summary
- `demo/`: standalone preview entry, automatically ignored when building standalone download packages

## Built-in components

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): container card with a label and multi-line description
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): one-click copy button with status feedback and automatic reset
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): dropdown language selector
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): cross-platform container with a custom floating scrollbar
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): state-switching tab panel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): lightweight top toast supporting auto-dismiss, queue replacement, and exiting with Esc

## Translation configuration

Running `webc tran` or passing `--tran` to a build command translates `.nt` entries and documentation via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Example `i18n.nt` at the repository root:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: glob of directories to scan and translate
- `from`: source language code
- `to`: list of target language codes; when omitted, translates into all target languages built into the tool

See the [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) documentation for each sub-package's API and the full list of command-line options.
