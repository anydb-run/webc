# Site Build API

Build site configuration, Markdown documentation, component demos, and public resources into a deployable static site, while outputting on-demand interactive islands, language packs, a sitemap, and icons. Supports three modes: `page`, `app`, and `s3`.

Import `init` from `@webc.site/site` and pass in the project root directory. Each call to `init(cwd)` creates an independent task. Call `setXxx` as needed, then execute `await job.build()`. By default, it reads `site/site.nt`, and the build mode is `page`. All setter methods return the current task, so they can be chained.

## Usage

Demo from [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Build static page output without performing translation or history writing
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Task Methods

### Input and Build Mode

- `init(cwd = process.cwd())` creates an independent build task.
- `setConf(path)` specifies the site configuration file; if omitted, it reads `site/site.nt`.
- `setSiteDir(dir)` specifies the site directory, defaulting to `site`.
- `setUiDir(dir)` specifies the component directory; if omitted, it uses `ui_dir` or `ui` from the configuration.
- `setFromLang(lang)` specifies the source language; if omitted, it uses `from` or `zh` from the configuration.
- `setMode(mode)` selects `page`, `app`, or `s3`, defaulting to `page`.
- `setOut(dir)` specifies the output root directory; if omitted, it uses `out` from the configuration. The actual output is located at `<out>/<mode>`, and for `s3`, additionally under its `www` subdirectory. The build cleans the output directory for the current mode.
- `setCacheDir(dir)` specifies the cache root directory, defaulting to `.cache/webc-site`.
- `setExt(ext)` sets the page route extension, defaulting to an empty string; `app` mode never adds an extension.
- `setImportmap(enable = true)` controls whether to use the import map from the configuration; enabled by default.
- `setExtensionless(enable)` controls whether to omit static resource suffixes; if omitted, it uses the value from the configuration, and `s3` omits them by default.
- `setTran(enable)` controls whether to call the translation callback before building; if omitted, it uses `tran` from the configuration.
- `setWriteHistory(enable = true)` controls whether to write page history; when disabled, only existing history is read.

### Static Assets

- `setCdnOut(dir)` sets the resource output directory.
- `setCdnPrefix(prefix)` sets the resource address prefix and appends a trailing slash if missing.
- `setSuffix(suffix)` specifies a unified suffix; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, and `setBinSuffix` individually override the corresponding resource types.
- `setEmit(emit)` customizes resource writing. `emit(buf, kind, ext, hash)` receives the resource content, type code, suffix, and content hash, and returns the resource key. If omitted, resources are written to the resource directory; in `s3` mode, `upload(key, buf, mime)` is also called.
- `setConcurrency(n = 16)` sets the number of concurrent resource writes.

### Preview and Callbacks

- `setPreview(enable)` starts a local preview server after the build.
- `setHost(host)` and `setPort(port)` specify the preview listen address and port; if omitted, they use `preview.host` and `preview.port` from the configuration.
- `setTranslate(translate)` registers a translation function. When translation is enabled, `translate(conf)` is called before building.
- `setPublish(publish)` registers a component publishing function. In `page` mode, `publish(conf, cacheDir, version)` is called.

## Build Results

`await job.build()` returns a summary of this build:

- `mode`: The current build mode.
- `out_dir` and `cdn_out_dir`: The absolute paths of the site root directory and the static resource directory.
- `comp_li`: The list of component names included in the build.
- `lang_li`: The list of languages built.
- `route_li`: The list of page output paths, without language prefixes.
- `lang_hash_li`: The list of `[i18n_hash, data_hash]` resource hashes for each language.
- `pfx_li`: The prefixes for the four resource types `[asset, data, i18n, font]`.
- `font_math_key`: The address of the math font used by pages containing formulas; an empty string if there are no such pages.
- `emit_cnt` and `dedup_cnt`: The number of resources written and after deduplication.
- `page_count`: The number of canonical pages, excluding language copies and redirect pages.
- `any_math`: Whether any page requires loading math fonts.
- `favicon_generated`: Whether the site icon was regenerated in this build.
- When preview is enabled, `url` and `server` are also returned; use `server.stop()` to shut down the server.

## Site Configuration

The default configuration comes from `site/site.nt`. Basic fields:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is the site root address; `name` and `author` are used for page metadata.
- `from`, `out`, `ui_dir`, and `ext` provide build defaults that can be overridden by task methods.
- `pug`, `view`, `i18n`, `entry`, `history`, and `public` are locations relative to the site directory or project root.
- `doc_comp` specifies the components used by Markdown documentation, defaulting to `Code`, `H1`, `Md`, and `O`.
- `css` is a list of global stylesheets; `app` mode ignores it.
- `math.font` is the font stylesheet loaded by pages containing formulas; `md` controls document links, table of contents and image base addresses, and whether external links open in new windows.
- `favicon` controls the source file, background color, padding, name, and theme color of the site icon; the `app` mode does not generate an icon.
- `preview.host` and `preview.port` are the default values for the preview service.
- `not_found.view` specifies the view for the 404 page. If omitted, it checks whether `pug/404.pug` exists.

### Target Configuration and Publishing

The `page`, `app`, and `s3` sections override the configuration for their respective modes. The JS module referenced by `publish` exports an object `{ page, app, s3 }` by default, which is merged into the corresponding target configuration.

- `prefix` sets the URL prefix for static resources. The default for `page` is `/a/`; `s3` must be set to a URL with a different origin from the site.
- `cdn_out` sets the output directory for static resources, `suffix` sets the resource suffix, and `ext` sets the file extension for page routes.
- `extensionless` controls whether to omit resource suffixes.
- `importmap` sets up mappings for external dependencies. Both names and URLs must end with `/`, or neither may end with `/`. The `app` mode must bundle all dependencies ahead of time and cannot keep import mappings.
- `s3.upload` receives the resource key, content, and MIME type, and is used to upload static resources. If omitted, resources are only written to the local directory.

### Navigation and Routing

`nav` defines navigation items. Each item contains `key`, `href`, and an optional `match`. `key` corresponds to a translation key, `href` is the output path of the target page, and `match` determines whether the current item is highlighted.

`route` defines page sources and outputs. The fields of each item are as follows:

- `src`: The source file template, supporting `{lang}`, `{name}`, and `{path}`. If omitted, the page is treated as having only an output.
- `out`: The output path template, which can use the same placeholders as `src`.
- `view`: The name of the view to render, defaulting to `doc`.
- `ignore`: A list of filenames or relative paths to ignore.
- `rss`: When set to `true`, includes the default RSS feed; a channel name can also be specified.
- `back`: The return target, containing `out`, the translation key `label`, and `mode` (`all` or `mob`).
- `href_base`, `dir_base`, `img_base`: Override the base URLs for document links, directories, and images.
- `ext_blank`: Overrides whether external links open in a new window.

Markdown pages with `publish: false` in their Frontmatter are skipped. Pages are stably sorted by output path, and only the first matching source is kept for the same output.

## Public files

The `public/` directory in the project root maps to the site root path. During development, Rsbuild serves these files directly; when building `page` and `s3`, they are copied to the site root. The offline `app` does not include these files.

- The site icon is read from `site/logo.svg` by default; you can use `favicon.src` to specify a path relative to the site configuration file. At build time, the source file is copied as-is to `public/favicon.svg`, and `favicon.ico`, PNGs, and the app manifest are generated. Browsers read the tab icon from `/favicon.ico`.
- The dev server watches the icon source file. After a save, it automatically regenerates the icons and notifies the page to refresh. If the SVG cannot be parsed temporarily, the previous version of the icons is kept and updating resumes once it is fixed.
- The app manifest provides transparent and maskable icons for 192 and 512 pixels respectively. Maskable icons and the Apple touch icon use `favicon.bg` as the background color. `favicon.pad` is the padding on each side of a 64-unit canvas, defaulting to 12. Maskable icons should have at least 14 to ensure the four corners of a square graphic also fall within the [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks).
- Commit the icon source file, the site configuration, and manually maintained public files. Auto-generated icons and the app manifest under `public/` do not need to be committed; see `.gitignore` in the project root for their file names.
- On first startup, a missing `robots.txt` is created; afterwards, manual modifications are preserved. When the domain changes, be sure to update the sitemap URL in it accordingly.
- Domain verification files can be placed in `public/`. The sitemap and RSS are generated from routes and do not need manual maintenance.

## Auxiliary Exports

When importing by path, the following build helper interfaces are also exposed:

- `confLoad(options)` in `@webc.site/site/conf.js`: The parameters include `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, and `importmap`; it returns the normalized site configuration.
- `@webc.site/site/dev.js` default-exports the development server startup function. Its parameters include `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, and `host`.
- `routeScan(conf)` in `@webc.site/site/route.js`: Returns `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` in `@webc.site/site/public.js` copies public files and builds the Service Worker; `faviconWatch(conf, cache_dir, reload)` watches the icon source files.
- `historyRead(csv_path)` in `@webc.site/site/history.js` reads page history; `historySync(csv_path, item_li, cwd, now_iso?)` merges and writes history.
- The [command-line tool](https://www.npmjs.com/package/@webc.site/cli) has been configured with translation and component-publishing callbacks.
