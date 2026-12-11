# webc

Minimalist framework-free functional Web component system and build toolchain。

Each component keeps its source, styles, multilingual entries, and preview entry in a self-contained directory; the build stage can emit native ESM artifacts with zero npm dependencies that can be downloaded and modified directly or `import`ed via an online URL.

Built on [oxc-parser](https://www.npmjs.com/package/oxc-parser), `$i18n` calls are rewritten at compile time into language-pack lookups indexed by position, so switching languages refreshes on-screen text in place without reloading the page.

During development, i18n entries are loaded on demand per component with hot-update support; the standalone release package and component demos each lazy-load their corresponding language bundles on demand per component; the main-site copy is merged per language into content-hash files, optionally uploaded to object storage or written to a local directory.

## Development Guide

- [Component Development Workflow](./dev.md): four-layer reusable architecture, scaffolding creation, logic implementation, and acceptance process
- [Styling and Seamless Design Specification](./styl.md): `Lg`/`Bg`/`Btn` foundational system, class-name collision prevention, and liquid-glass specification
- [Demo authoring & debugging guide](./demo.md): zero-backend preview, on-demand multi-language, hot updates, and browser acceptance checklist
- [Build-time Multilingualism and Documentation Specification](./i18n.md): entry format, `$i18n` macro, dynamic data-source reactive refresh, and translation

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

# Build and locally preview the standalone static site (HTML + Islands + demo lazy-loaded language bundles)
webc site --preview

# Step 1: build readable, zero-npm-dependency downloadable components into dist/dl
webc dl

# Step 2: build dual-layer packages (online URL imports + npm publishing) from dist/dl into dist/pub
webc pub

# Download components and their dependencies with zero npm from a CDN or local directory into src/ui (without touching package.json)
webc add Copy Toast -o src/ui
```

You can also import the artifacts built in Step 2 directly in the browser or in frontend code via online URLs (style-only components are imported for side effects only):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Package structure

- [@webc.site/cli](../../pkg/cli/): CLI tool integrating scaffolding, debugging, translation, two-step build, zero npm downloads, and static-site packaging workflows
- [@webc.site/compile](../../pkg/compile/): `$i18n` AST compiler, import dependency scanner, and `.nt` language-package compiler/validator
- [@webc.site/i18n](../../pkg/i18n/): Multilingual state management, global cross-instance bus, cross-tab broadcasting, and runtime on-demand loader
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin integrating Stylus validation, common bootstrap generator, and `$i18n` compile transforms
- [@webc.site/site](../../pkg/site/): static-site and demo sub-bundle engine based on Pug and zero-regex Markdown (with sitemap, RSS, RealFavicon, and historical timeline)

## Component directory

- `ui/<module-name>/`: all first-class modules that can be independently referenced and downloaded are laid out flat under [ui/](../../ui/):
  - Pure JS utilities (named in camelCase, such as [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), and [store](../../ui/store/)): By default, they contain only `_.js` and `i18n/<language>/README.md` (modules that require interactive demos, such as `dom`, may also include `demo/`), with no `_.styl`
  - Base style components (`style` category, named in PascalCase): Contain only `_.styl` and a side-effect entry point `_.js` with no JS exports (which imports the component's own styles and the base styles it depends on), and can be imported directly using `import 'https://.../Load.js'`
  - Interactive and typography components (`ui` category, named in PascalCase): Contain `_.js`, `_.styl`, `i18n/<language>/README.md`, and `demo/`, and export pure-function mounting APIs
  - `i18n/<lang>/_.nt`: single-level flat key-value entries, supporting [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation
  - `demo/`: standalone preview entry and demo-specific `demo/i18n/<language>/_.nt` entries, automatically isolated when building `dl`/`pub` component bundles and main-site language bundles, not bundled into the homepage
- `site/`: component showcase site assembly layer, see [site/](../../site/), assembling the full-site skeleton and interaction islands from [site.nt](../../site/site.nt) and Pug templates

## Built-in components

### Base Styles

- [Badge](../../ui/Badge/): liquid-glass badge/tag
- [Bg](../../ui/Bg/): seamless silk-like soft-light canvas background
- [Btn](../../ui/Btn/): unified liquid-glass button system
- [DocGrid](../../ui/DocGrid/): two-column and three-column document grid layout styles
- [Lg](../../ui/Lg/): liquid-glass base material and design tokens
- [Load](../../ui/Load/): A pure-CSS circular loading animation and placeholder container

### Interaction Components

- [Back](../../ui/Back/): circular frosted-glass back button
- [Box](../../ui/Box/): modal popup (supports overlay, close button, and Esc to dismiss)
- [Captcha](../../ui/Captcha/): dependency-free binary visual interactive CAPTCHA and modal flow
- [Card](../../ui/Card/): seamless frosted-glass cards and lists
- [CmdTab](../../ui/CmdTab/): command-line and install-source tab-switching container
- [Copy](../../ui/Copy/): one-click copy icon button (with tooltip and auto-reset)
- [I18n](../../ui/I18n/): multilingual switch button with virtual-scroll selection popup
- [Input](../../ui/Input/): floating-label liquid-glass input field (supports RTL and error states)
- [Menu](../../ui/Menu/): frosted-glass sidebar navigation menu
- [Nav](../../ui/Nav/): transparent floating sticky-top navigation bar
- [NavMenu](../../ui/NavMenu/): responsive top navigation bar and mobile drawer menu
- [Pop](../../ui/Pop/): lightweight glass-style floating tooltip component
- [Scroll](../../ui/Scroll/): Lightweight virtual overlay scrollbar container
- [Search](../../ui/Search/): global command-palette search component (supports language switching without page refresh)
- [Select](../../ui/Select/): liquid-glass dropdown selector (supports dynamic option refresh)
- [Side](../../ui/Side/): left/right slide-out frosted-glass drawer panel
- [Tab](../../ui/Tab/): tab-switching component (supports seamless concave corners, label updates, and persistence)
- [Timeline](../../ui/Timeline/): year-grouped blog timeline sidebar and mobile drawer
- [Toast](../../ui/Toast/): stacked lightweight message notification bar (supports normal and error states)
- [Toc](../../ui/Toc/): floating table-of-contents panel with scroll-following highlight

### Content Layout

- [Code](../../ui/Code/): light-themed code display container with one-click copy
- [H1](../../ui/H1/): centered metallic-gradient heading
- [Md](../../ui/Md/): lightweight, secure Markdown rendering component (with hydrated code-block copy button)
- [O](../../ui/O/): blue-ring section subheading

### Pure JS Utilities

- [key](../../ui/key/): keyboard-input state detection and accessibility trigger handling
- [lazyMount](../../ui/lazyMount/): intersection-observer lazy mounting for high-cost demos or modules
- [link](../../ui/link/): same-origin link interception and external link `_blank` marking
- [markdown](../../ui/markdown/): zero-regex state-machine Markdown parser and security filter
- [math](../../ui/math/): on-demand zero-regex TeX-to-MathML compiler
- [outTap](../../ui/outTap/): outside-element click listener
- [pjax](../../ui/pjax/): zero-full-page-reload smooth main-content switcher
- [rx](../../ui/rx/): minimal reactive value container with derived subscriptions
- [scrollHide](../../ui/scrollHide/): hide on scroll down, show on scroll up
- [scrollSpy](../../ui/scrollSpy/): document heading position scroll monitoring
- [store](../../ui/store/): local persistent key-value read/write

## Testing and Validation

Run `bun test` in the repository root to execute the full test suite, covering:

- `$i18n` compile-time rewriting, dependency scanning, `demo/` entry boundary isolation, and `.nt` validation
- Headless component runtime, zero-regex Markdown/MathML parsers, and real-time multi-language switching
- Two-step distribution builds (`dl` -> `pub` -> `add`), CLI workflows, and standalone static showcase builds

## Translation configuration

Running `webc tran` or passing `--tran` to a build command translates `.nt` entries and documentation via [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Repository-root [i18n.nt](../../i18n.nt) example:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: glob of directories to scan and translate
- `from`: source language code
- `to`: list of target language codes; when omitted, translates into all target languages built into the tool

For interface descriptions of each subpackage and the full command-line parameter list, see the [CLI documentation](../../pkg/cli/i18n/zh/README.md).
