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

`rsbuildConf(opts)` generates a complete Rsbuild configuration object:

- Common options: `cwd`, `entry`, `out_dir` (default `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Output and page options: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` and the event stream path `I18N_WATCH_PATH` (`'/_i18n_watch'`), along with helper functions `compDirFind` and `devLangLoad`, are exported from the default entry:

- Runs `stylCheck` before transforming `.styl` files
- When converting `.js` modules containing `$i18n`, locate the nearest `i18n/<from_lang>/_.nt` upward (automatically truncated at `demo/` directory boundaries to prevent demo files from mistakenly using component body terms across boundaries)
- In production mode, main bundle terms are compiled into `i18nReg` via `manifest`, and demo bundle terms are compiled into `i18nComp` via `demo_manifest`; the dev server includes an on-demand compilation endpoint at `/_i18n/<comp_key>/<lang>.js` and SSE push for `.nt` file watching.

### boot and runtimeMapBuild

Imported from `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：Parses the actual paths of `@webc.site/i18n` and the built-in CSS injector, then synchronously returns Rsbuild `alias` and the `dl_map` for `dl` builds.
- `i18nBootCode(opts)`: Generates shared `langConf` and `/_i18n_watch` dev-watch bootstrap code.

### stylCheck and stylCompile

Imported from `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Checks all files ending with `/_.styl` for `@import` rules; when a cross-component reference is found, throws a structured error and suggests importing in `_.js` instead
- `stylCompile(code, file_path, compress = false)`: Runs `stylCheck` first, then compiles to a plain CSS string via [Stylus](https://stylus-lang.com/)
