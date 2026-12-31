# WebC · Web Component Framework

A minimal, framework-free functional web component system and multilingual static site-building toolchain.

Each module lives in its own directory containing source code, styles, multilingual entries, and a preview entry point, and can be built into native ESM artifacts with zero npm dependencies that can be downloaded and modified directly or imported via an online URL.

Uses [oxc-parser](https://www.npmjs.com/package/oxc-parser) to rewrite `$i18n` calls at compile time: in development, words are looked up by key name; in production, by index; switching language refreshes UI text in place.

## Quick Start

Install the global CLI tool (requires [Bun](https://bun.sh/) to be installed first):

```sh
bun i -g @webc.site/cli
```

Initialize a site, create components, preview locally, import shared components on demand, and build a static site:

```sh
# Initialize a new site in the workspace directory (concurrently clone/update webc and skill, and automatically create relative symlinks)
webc init my-site

# Scaffold a new component
webc new Alert

# Start the showcase site or a single-component preview (visit http://127.0.0.1:3000)
webc dev
webc dev Copy

# Download shared components and their dependencies to ext/webc (does not modify package.json)
webc add Copy Toast

# Two-step build of standalone component packages (dist/dl for downloadable source, dist/pub for online import and npm package)
webc dl
webc pub

# Build and preview the static site
webc site --preview
```

You can also import the second-step build artifacts directly in a browser or frontend code (pure-style components are imported as side effects only):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

When developing inside the WebC source repository:

```sh
bun i
bun dev
bun test
```

## Documentation Navigation

Getting started:

- [Create and develop a site](./start/init.md): install the tool, initialize a site, directory responsibilities, and local development commands
- [Site configuration and documentation organization](./start/site.md): `site.nt` routing, `index.nt` and `name.md` grouping, and template overrides
- [Component reuse and symlink management](./start/add.md): reuse shared components and transitive dependencies via `webc add` symlinks

Component development:

- [Component development workflow](./guide/dev.md): four-layer reuse architecture, scaffolding creation, logic authoring, and acceptance process
- [Styling and seamless design specification](./guide/styl.md): `Lg`/`Bg`/`Btn` base system, class-name conflict prevention, and liquid glass specification
- [Demo writing and debugging guide](./guide/demo.md): zero-backend preview, on-demand i18n, hot reload, and browser acceptance checklist
- [Compile-time i18n and documentation specification](./guide/i18n.md): entry format, `$i18n` macro, dynamic data source updates, and `webc tran` auto-translation
- [Component page](../../ui/): browse all published modules with live interactive demos

Build and collaboration:

- [Two-Step Distribution and Online Import of Components](./ship/pack.md): `webc dl`, `webc pub`, online URL import, and standalone entry compilation
- [Static Site Building and Deployment](./ship/deploy.md): three modes—`page`, `s3`, and `app`—index generation, and pre-commit gate
- [AI Collaboration and Skill Specifications](./ship/skill.md): auto-integration of `webc.skill`, specification checklist, and closed-loop collaboration

## Package Structure and Directories

- [@webc.site/3d](../../pkg/3d/): WGSL shader compressor, Rspack loader, and WebGPU validation tools; see [3D tool documentation](../../pkg/3d/i18n/zh/README.md) for details
- [@webc.site/cli](../../pkg/cli/): scaffolding, debugging, translation, two-step distribution, component download, and site-building CLI; see [CLI documentation](../../pkg/cli/i18n/zh/README.md) for details
- [@webc.site/compile](../../pkg/compile/): `$i18n` syntax tree compiler, dependency scanner, and `.nt` language pack validator
- [@webc.site/pugc](../../pkg/pugc/): Pug isomorphic template compiler that generates server-side HTML and browser-side incremental DOM modules
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin integrating Stylus validation, bootstrapper generation, and `$i18n` compile transforms
- [@webc.site/site](../../pkg/site/): static site and multilingual sub-packaging engine based on Pug and Markdown; see [site build API](../../pkg/site/i18n/zh/README.md) for details

Directory responsibilities:

- `ui/<module-name>/`: all first-class modules that can be independently referenced and downloaded, categorized into pure JS utilities (lowerCamelCase naming), base styles (UpperCamelCase pure-style side-effect entry), and interactive/typography/3D components (UpperCamelCase, containing `demo/` and `i18n/<language>/`). See the [component page](../../ui/) for the full list.
- `site/`: showcase-site assembly layer that builds the full site skeleton and interactive islands from [site.nt](../../site/site.nt) and Pug templates.

## AI-Oriented Skill Specification

The shared standards repository `webc.skill` contains refined rules for programming agents; running `webc init my-site` or executing `bun i` in a downstream site (which triggers `webc hook install`) will concurrently clone/update the parent directories `../webc` and `../skill`, and automatically create relative symlinks. For the complete specification list and collaboration workflow, see [AI Collaboration and Skill Specifications](./ship/skill.md); before development, refer directly to the [Built-in Components Quick Reference](../../skill/ls.md).

## Testing and Validation

Run `bun test` and `bun run check` at the repository root to cover `$i18n` compile-time rewrite, dependency boundary isolation, headless component runtime, Markdown/MathML parsers, two-step distribution builds, and static site builds. For translation and deployment usage, see [Compile-Time Multilingual and Documentation Specifications](./guide/i18n.md), [Static Site Building and Deployment](./ship/deploy.md), and [Command-Line Documentation](../../pkg/cli/i18n/zh/README.md).
