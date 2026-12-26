# @webc.site/rsbuild

A [Rsbuild](https://rsbuild.dev/) compilation plugin, style checker, and shared bootstrapper for webc.

Responsible for mounting Stylus compilation and cross-component style constraint checks, rewriting `$i18n` macros by component/demo boundaries, providing on-demand language packs and SSE hot-reload interfaces during development, and generating runtime path mappings and bootstrap code.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generate a configuration with WebC Stylus and $i18n compilation plugins
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Validate component style rules (cross-component @import in _.styl is prohibited)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## API

### rsbuildConf

`rsbuildConf(opts = {})` generates a complete Rsbuild configuration object:

- `cwd`: The project root directory, defaulting to `process.cwd()`.
- `entry`: The Rsbuild entry object, for example `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: The output directory relative to `cwd`, defaulting to `'dist'`.
- `html_template`: The page template path, effective only when the HTML plugin is not disabled.
- `asset_prefix`: The asset URL prefix; if omitted, the Rsbuild default is used.
- `clean_dist`: Whether to clean the output directory before building, enabled by default in production mode.
- `flat_hash`: When set to `true`, flattens assets into the output root directory using 12-character content hashes and the suffixes specified by `flat_ext_li`. This mode is used for demo previews and site builds.
- `single_bundle`: When set to `true`, disables async chunks and inline styles, and converts images and other assets into Data URLs to produce a single offline bundle.
- `imports`: External dependency mappings; keys are module names or prefixes ending with `/`, and matching imports are kept as native ESM external imports.
- `flat_ext_li`: The suffix list `[js, css, font, svg, png]` for `flat_hash` mode, defaulting to `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: The source language, defaulting to `zh`.
- `is_prod`: Whether to enable production mode, defaulting to `false`. When enabled, sets `mode: 'production'` and passes it to plugins.
- `manifest` and `demo_manifest`: Language pack manifests for production mode, used to generate `i18nReg` and `i18nDemo`.
- `define`: A table of compile-time constant replacements.
- `disable_html`: When set to `true`, disables the HTML plugin.
- `emit_manifest`: When set to `true`, generates an Rsbuild manifest file.
- `onI18n`: A dictionary update callback `onI18n(comp_key)`; if omitted, refreshes are broadcast via SSE.
- `extra_plugins`: A list of Rsbuild plugins appended after the WebC plugins.
- `extra_alias`: Path aliases appended after runtime aliases that can override built-in mappings.

The configuration always uses the `web` environment; when watching, it ignores `.git`, `node_modules`, and any `i18n` directory at any level.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` is exported from the default entry; all fields are optional, `cwd` defaults to `process.cwd()`, `from_lang` defaults to `zh`, `is_prod` defaults to `false`, and the manifests default to empty objects.

The development request prefix `DEV_I18N_PREFIX` and the event stream path `I18N_WATCH_PATH` are exported from `@webc.site/rsbuild/const.js`, with values `/_i18n/` and `/_i18n_watch`, respectively. The plugin behavior includes:

- Executes `stylCheck` before converting `.styl` files, then compiles them via `@1-/stylus`.
- Compiles `.pug` templates into browser-side DOM update modules.
- Uses `i18nFile` from `@webc.site/compile` to transform modules that import the `$i18n` macro; it locates the nearest `i18n/<from_lang>/_.nt` upward and automatically truncates at the `demo/` directory boundary to prevent demo files from crossing boundaries and misusing the component's own terms.
- In production mode, terms in the main bundle are compiled into `i18nReg` via `manifest`, while those in the demo bundle are compiled into `i18nDemo` via `demo_manifest`.
- The development server provides an on-demand compilation endpoint at `/_i18n/<comp_key>/<lang>.js` and SSE pushes at `/_i18n_watch`. After watching for changes to `.nt` files, it calls `onI18n(comp_key)`, or broadcasts to SSE clients if omitted.

### boot and runtimeMapBuild

Imported from `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: Resolves the real paths of `@webc.site/rsbuild/css.js` and `@webc.site/pugc/rt.js`, returning `{ alias, dl_map }`. `alias` is used by Rsbuild to resolve runtime imports, and `dl_map` maps module names to `[download filename, absolute path]`.
- `i18nBootCode(opts)`: Generates a language bootstrap code string. `opts` supports the following fields:
  - `ui_root`: The component directory, used to locate `ui/$i18n/_.js`.
  - `lang_li`: A list of available languages.
  - `from_lang`: The source language, defaulting to an empty string.
  - `lang_expr`: An expression string passed as the initial language; if omitted, it is detected at runtime.
  - `lang_hash_li`: A list of hashes for the entire site's language packs; when provided, generates `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: The language pack prefix, defaulting to `'/'`.
  - `dev_watch`: When set to `true`, imports `devWatch` from `$i18n/dev.js` and connects to the hot-update event stream.

### stylCheck and stylCompile

Imported from `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Checks all files ending with `/_.styl` for `@import` rules; when cross-component references are found, throws a structured error `[10, message]` and suggests importing them in `_.js`.
- `stylCompile(code, file_path)`: Executes `stylCheck` first, then compiles to a CSS string preserving native nesting via `@1-/stylus`. This entry point is shared by development previews, site builds, and component distribution.

### Style Injection and Event Streams

- `css(txt, root = globalThis.document)`: Imported from `@webc.site/rsbuild/css.js`. Injects the style text into the specified document or Shadow Root, deduplicates by container, and returns the injected `CSSStyleSheet` or `<style>` element; returns `null` on duplicate or invalid input.
- `cssLoad(url, doc = globalThis.document)`: Injects a stylesheet link pointing to `url` into the document, deduplicates by URL, and returns the `<link>` element or `null`.
- `sseHub()`: Imported from `@webc.site/rsbuild/sse.js`, returns `{ serve, broadcast, close }`. `serve(req, res)` takes over the SSE response, `broadcast(data = 'reload')` broadcasts a message, and `close()` terminates and clears all clients.
