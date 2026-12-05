# @webc.site/rsbuild

Unified [Rsbuild](https://rsbuild.dev/) plugin collection and dev server middleware for dual-target Web and [Lynx](https://lynxjs.org/) builds.

Responsible for mounting Stylus compilation and cross-component style constraint checks, real-time `$i18n` macro rewriting, development-phase language pack request endpoints with file-change hot reload, and the component showcase site resource index API.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Generate Web Rsbuild config with showcase site dev middleware
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Generate Lynx Rsbuild config with SSE reload channel
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Validate component style rules (cross-component @import in _.styl is prohibited)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## API

### rsbuildConf

`await rsbuildConf(opts)` generates a complete Rsbuild configuration object:

- Common options: `cwd`, `target` (`'web'` or `'lynx'`), `entry`, `out_dir` (default `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Web-specific options: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- When `target: 'lynx'` is selected, loads [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin) and automatically redirects `@webc.site/web`, `clip.js`, and `scroll.js` to their [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) counterparts, then configures the `all-in-one` chunking strategy

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` and the persistent event-stream path `I18N_WATCH_PATH` (`'/_i18n_watch'`) are exported from the default entry:

- Runs `stylCheck` before transforming `.styl` files
- When transforming `.js` modules containing `$i18n`, locates the component's `i18n/<from_lang>/_.nt` by walking up the directory tree and calls `i18nTransform`
- The dev server includes a built-in on-demand compilation endpoint at `/_i18n/<comp_key>/<lang>.js` and SSE push on `.nt` file changes

### stylCheck and stylCompile

Imported from `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: Checks all files ending with `/_.styl` for `@import` rules; when a cross-component reference is found, throws a structured error and suggests importing in `_.js` instead
- `stylCompile(code, file_path, compress = false)`: Runs `stylCheck` first, then compiles to a plain CSS string via [Stylus](https://stylus-lang.com/)

### pluginLynxReload and lanIpFind

Imported from `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: Registers the `RELOAD_PATH` (`'/_webc_reload'`) SSE endpoint; after each error-free incremental Lynx build, pushes `data: reload` to the host client
- `lanIpFind()`: Returns the first non-loopback IPv4 LAN address of the local machine for mobile devices to scan or enter the debug URL

### Showcase Site Utilities and Plugins

Imported from `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: In showcase site dev mode, intercepts `/ls/<lang>.json` and `/doc/<Comp>/<lang>.md` to dynamically return the component list and documentation
- Utility exports: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
