# webc

A framework-free functional component system and build toolchain spanning Web and Lynx.

Each component keeps its source, styles, multilingual entries, and preview entry in a self-contained directory; the build stage can emit native ESM artifacts with zero npm dependencies that can be downloaded and modified directly or `import`ed via an online URL.

Built on [oxc-parser](https://www.npmjs.com/package/oxc-parser), `$i18n` calls are rewritten at compile time into language-pack lookups indexed by position, so switching languages refreshes on-screen text in place without reloading the page.

During development, entries are loaded on demand per component with hot reload; standalone published packages load the matching language on demand per component; full-site builds merge by language into content-hashed files that can optionally be uploaded to object storage or written to a local directory.

## Development Guide

- [Component Development Workflow](./dev.md): four-layer reusable architecture, scaffolding creation, logic implementation, and acceptance process
- [Styling and Seamless Design Specification](./styl.md): `Lg`/`Bg`/`Btn` foundational system, class-name collision prevention, and liquid-glass specification
- [Demo Writing and Debugging Guide](./demo.md): zero-backend preview, hot updates, and browser acceptance checklist
- [Build-time Multilingualism and Documentation Specification](./i18n.md): entry format, `$i18n` macro, dynamic data-source reactive refresh, and translation
- [Lynx Cross-Platform Debugging Guide](./lynx.md): dual-platform primitive mapping, automatic CSS compatibility handling, SSE hot reload, and desktop/device preview

## Install

Install the command-line tool globally ([Bun](https://bun.sh/) must be installed first):

```sh
bun i -g @webc.site/cli
```

When developing from this repository's source, you can quickly run the following scripts after installing dependencies:

```sh
bun i
bun dev
bun test
```

## Usage

Create a component, start the showcase preview, build a standalone component package in two steps, and download it into a consuming project:

```sh
# Scaffold a new component
webc new Alert

# Start the full component showcase preview (browse at http://127.0.0.1:3000)
webc dev

# Start isolated debugging for a single component (browse at http://127.0.0.1:3000)
webc dev Copy

# Start a real-time build and debug pipeline for both Web and Lynx
webc dev Copy --lynx

# Launch the desktop Lynxtron window and enable hot reload simultaneously
webc dev Copy --desktop

# Build and preview the standalone static showcase locally
webc site --preview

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

## Lynx Preview and Debugging

After running `webc dev <component-name> --lynx`, the terminal starts both the Web dev server and the Lynx bundle service:

- `http://127.0.0.1:3000` is the Web preview page for this component; open it directly in a browser to inspect styles and interactions.
- `http://127.0.0.1:3001/main.lynx.bundle` is a binary artifact exclusive to the Lynx native rendering engine. Opening it in a regular browser will download the file directly; it must be loaded by a Lynx container for preview:
  - Desktop Lynxtron (supports auto-refresh via the SSE channel `/_webc_reload`; host entry point in [main.js](../../desktop/lynxtron/main.js)):
    - On first use, install the desktop host dependencies: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Then run `webc dev Copy --desktop` directly (or `bun dev Copy --desktop` within the repository) to automatically launch the desktop window
    - If the `--lynx` service is already running, you can also start and connect manually: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer on phone or emulator: open the LAN address printed in the terminal, `http://<LAN-IP>:3001/main.lynx.bundle` (`127.0.0.1` is not accessible on a physical device), or generate a QR code from the LAN address to scan and preview.
- When building to the `lynx` target, the toolchain dynamically loads adapters per target, automatically expanding the `inset` shorthand into four-sided positioning and stripping `-webkit-*` prefixes, Web progressive-enhancement properties, and `:focus-within` / `::-webkit-*` selectors unsupported by Lynx, producing zero-warning builds. See the [Lynx Cross-Platform Debugging Guide](./lynx.md) for details.

## Package structure

- [@webc.site/cli](../../pkg/cli/): CLI tool integrating scaffolding, debugging, translation, two-step builds, zero-npm downloads, and full-site packaging workflows
- [@webc.site/compile](../../pkg/compile/): `$i18n` AST compiler, import dependency scanner, and `.nt` language-package compiler/validator
- [@webc.site/i18n](../../pkg/i18n/): multilingual state management, global cross-instance bus, cross-tab broadcasting, and dual-platform runtime loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin unifying Web and [Lynx](https://lynxjs.org/) build configurations, target-based dynamic adapter loading, Lynx CSS compatibility processor, and showcase middleware
- [@webc.site/web](../../pkg/web/): browser-node primitives built on `classList`, native `<button>`, `AbortController`, and passive listeners, plus clipboard and virtual scrollbar
- [@webc.site/lynx](../../pkg/lynx/): dual-platform-aligned node primitives based on Lynx Element PAPI (including dual-platform state-class mapping) and main–background dual-thread bridge

## Component directory

- `ui/<module-name>/`: all first-class modules that can be independently referenced and downloaded are laid out flat under [ui/](../../ui/):
  - Pure JS utilities (camelCase naming, e.g. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): contain only `_.js` and `i18n/<language>/README.md`, with no `_.styl` or `demo/`; installation and docs are viewable directly in the showcase
  - Base styles (`Lg`, `Bg`, `Btn`): `_.js` imports only its own `_.styl` and the base styles it depends on, with no dependency on `@webc.site/web`
  - Interaction and layout components (PascalCase naming): include `_.js`, `_.styl`, `i18n/<language>/README.md`, and `demo/`; export a pure-function mount interface `(dom, ...args) => unmount`
  - `i18n/<lang>/_.nt`: single-level flat key-value entries, supporting [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
  - `demo/`: standalone preview entry; automatically excluded when building standalone download packages. Pure JS modules do not provide demos.
- `site/`: component showcase assembly layer; see [site/](../../site/). Retains only routing, `/ls` and `/doc` data fetching, and page skeletons; all general interactions and state are reused from `ui/`.

## Built-in components

### Base Styles

- [Bg](../../ui/Bg/): seamless silk-like soft-light canvas background
- [Btn](../../ui/Btn/): unified liquid-glass button system
- [Lg](../../ui/Lg/): liquid-glass base material and design tokens

### Interaction Components

- [Back](../../ui/Back/): circular frosted-glass back button
- [Box](../../ui/Box/): modal popup (supports overlay, close button, and Esc to dismiss)
- [Card](../../ui/Card/): seamless frosted-glass cards and lists
- [Copy](../../ui/Copy/): one-click copy icon button (with tooltip and auto-reset)
- [I18n](../../ui/I18n/): multilingual switch button with virtual-scroll selection popup
- [Nav](../../ui/Nav/): transparent floating sticky-top navigation bar
- [Pop](../../ui/Pop/): lightweight glass-style floating tooltip component
- [Scroll](../../ui/Scroll/): lightweight dual-platform virtual overlay scrollbar container
- [Search](../../ui/Search/): global command-palette search component (supports language switching without page refresh)
- [Select](../../ui/Select/): liquid-glass dropdown selector (supports dynamic option refresh)
- [Tab](../../ui/Tab/): tab-switching component (supports seamless concave corners and persistence)
- [Toast](../../ui/Toast/): stacked lightweight message notification bar (supports normal and error states)

### Content Layout

- [Code](../../ui/Code/): light-themed code display container with one-click copy
- [H1](../../ui/H1/): centered metallic-gradient heading
- [Md](../../ui/Md/): lightweight, secure Markdown rendering component
- [O](../../ui/O/): blue-ring section subheading

### Pure JS Utilities

- [key](../../ui/key/): keyboard-input state detection and accessibility trigger handling
- [outTap](../../ui/outTap/): outside-element click listener
- [route](../../ui/route/): lightweight History API single-page router
- [rx](../../ui/rx/): minimal reactive value container with derived subscriptions
- [scrollHide](../../ui/scrollHide/): hide on scroll down, show on scroll up
- [store](../../ui/store/): local persistent key-value read/write

## Testing and Validation

Run `bun test` in the repository root to execute the full test suite, covering:

- `$i18n` build-time rewriting, dependency scanning, and `.nt` validation
- Headless component runtime for both Web and Lynx (including cross-thread language switching and state-class persistence)
- Zero-warning build gate for the full `ui/` component suite in Lynx `main.lynx.bundle`
- Two-step distribution builds (`dl` -> `pub` -> `add`), CLI workflows, and standalone static showcase builds

## Translation configuration

Running `webc tran` or passing `--tran` to a build command translates `.nt` entries and documentation via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repository-root [i18n.nt](../../i18n.nt) example:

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

For interface descriptions of each subpackage and the full command-line parameter list, see the [CLI documentation](../../pkg/cli/i18n/zh/README.md).
