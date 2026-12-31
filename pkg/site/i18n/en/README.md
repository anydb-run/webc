# Site Build API

Build Markdown docs and component demos into a multilingual static site or offline app. The online site provides prerendered pages, on-demand interactive components, model-readable documentation indexes, and compressed sitemaps.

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
- `setUiDir(dir)` sets the component directory; defaults to `ui`.
- `setFromLang(lang)` specifies the source language; if omitted, it uses `from` or `zh` from the configuration.
- `setMode(mode)` selects `page`, `app`, or `s3`, defaulting to `page`.
- `setOut(dir)` sets the root output directories for `page` and `app`. During the build, files are written to a sibling temporary directory, and `<out>/<mode>` is replaced only after pages, resources, and component packages are all generated. The independent resource directory is switched atomically; if the switch fails, it rolls back. S3 mode neither creates nor cleans the output directory.
- `setCacheDir(dir)` specifies the cache root directory, defaulting to `.cache/webc-site`.
- `setImportmap(enable = true)` controls whether to use the import map from the configuration; enabled by default.
- `setExtensionless(enable)` controls whether to omit static resource suffixes; if omitted, it uses the value from the configuration, and `s3` omits them by default.
- `setTran(enable)` controls whether the translation callback is invoked before building. S3 mode skips translation by default; other modes read the `tran` field from the configuration.
- `setWriteHistory(enable = true)` controls whether page history is written. S3 mode always treats history as read-only.

### Static Assets

- `setCdnOut(dir)` sets the output directory for resources in local builds.
- `setCdnPrefix(prefix)` sets the resource address prefix and appends a trailing slash if missing.
- `setSuffix(suffix)` specifies a unified suffix; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix`, and `setBinSuffix` individually override the corresponding resource types.
- `setEmit(emit)` customizes how static resources are written. The callback receives `(buf, kind, ext, hash)` and returns a resource key. Markdown keys must retain the `.md` extension.
- `setS3Hooks(false)` lets an external publisher take over the two object groups and skips the publish callbacks in the config.
- `setConcurrency(n = 16)` caps the concurrency of custom asset write callbacks. Built-in memory and disk writes run directly.

### Preview and Callbacks

- `setPreview(enable)` starts a local preview server after the build.
- `setHost(host)` and `setPort(port)` specify the preview listen address and port; if omitted, they use `preview.host` and `preview.port` from the configuration.
- `setTranslate(translate)` registers a translation function. When translation is enabled, `translate(conf)` is called before building.
- `setPublish(publish)` registers a component publishing function. It calls `publish(conf, comp_li, version, dict_map)` only when `page` has component views enabled and production components exist. Write the output to `conf.out_dir` for the current task. `dict_map` provides resolved dictionaries organized by component directory.

## External publishing

Import `release` from `@webc.site/site`. Use `const [url, compile, prefix] = release(cwd)` to read the site URL and `s3.prefix`, then call `await compile(prefix, progress)`. The optional `progress` accepts a phase name and a count.

The new site's `dist.js` invokes the [standalone release package](https://atomgit.com/anydb/webc/tree/main/pkg/s3). Running `./dist.js --dry-run` in the site root verifies the manifest without requiring private configuration. For a production release, `./dist.js` reads this site's bucket configuration from `.webc-dist.js` at the root and validates the domain.

Both steps share the same read of `site.nt`. The builder returns `[assets, pages, lang_li]`, and the caller is responsible for uploading, skipping the site's publish callback.

## Build Results

Routing, demos, and dictionaries share the same publish scope. Showcase sites scan official components and site entry points; business sites collect components only along site references. Direct or indirect references to drafts report the dependency chain. Server-side rendering and component distribution reuse the same set of dictionaries. Production builds pass entry-point source code directly to the packager, reading scripts and styles from the entry-point dependency graph. Only the dev server and `webc gen` write to `site/.gen`.

`page` and `s3` share the same generation pipeline for icons, static files, and service-thread scripts. Static files are checked alongside styles in the configuration, and symlinks pointing to draft resources abort the build. Disk builds copy regular static files directly, and generated icons are written only to the output directory. The `page` component package consumes in-memory download manifests and files directly. Regular business sites do not generate component directories or demo entry points. `app` serializes page data per language and, after packaging, writes the data as arguments to offline scripts, avoiding the packager parsing the full site's page data.

`await job.build()` returns a summary of this build:

- `mode`: The current build mode.
- `page` and `app` return `out_dir` and `cdn_out_dir`.
- S3 mode returns `s3: [assets, pages]`. The two correspond to the independent resource domain and the main site respectively, saved under object keys as `[Buffer, MIME type, full hash?]`. The built-in resource writer provides the full hash for the publisher to reuse; hashes for pages and custom write results are computed by the publisher. The home page key is `index.html`, and language home pages and document keys take the form `zh`, `zh/doc/dev`, with type `text/html; charset=utf-8`.
- `comp_li`: The list of component names included in the build.
- `lang_li`: List of this site's languages in language menu order.
- `route_li`: The list of page output paths, without language prefixes.
- `lang_hash_li`: The list of `[i18n_hash, data_hash]` resource hashes for each language.
- `cdn_prefix` is the shared resource address prefix for scripts, data, dictionaries, and fonts.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` is the site root address; `name` and `author` are used for page metadata.
- `from` specifies the source language. The builder discovers pages from that language's directory, reads publication status, and records the modification time of the original text.
- `lang.default` specifies the language used when a visitor has no matching language. Defaults to `en` and must be in the site's language list. When a page is accessed without a language prefix, the system first matches the saved selection, then the browser language, and finally falls back to `lang.default`.
- `lang.order` specifies pinned languages in list order. The example above pins English and Simplified Chinese. The same language can only appear once; disabled languages are skipped.
- Remaining languages follow the built-in order; custom languages are placed last by code. Omitting `lang.order` keeps all languages in the built-in order. The builder generates a pre-sorted `LANG_LI` directly, and reordering does not affect `lang.default`.
- `out` specifies the output root directory.
- `li` configures top-bar external links in the order they are written. Keys must start with a lowercase letter and may contain lowercase letters, digits, hyphens, and underscores, corresponding to the icon class name of [LinkMenu](https://webc.site/zh/ui/LinkMenu). Values must be full HTTP or HTTPS URLs. Leaving a key empty hides its entry; when only one item is present, the link opens directly.
- Templates, dictionaries, entries, and history are located under the site directory at `pug/`, `i18n/`, `entry/`, and `history.csv`, respectively.
- `doc_comp` specifies the components used by Markdown documentation, defaulting to `Code`, `H1`, `Md`, and `O`.
- `css` is a list of global stylesheets; `app` mode ignores it.
- `math.font` is the font stylesheet loaded by pages containing formulas; `md` controls document links, table of contents and image base addresses, and whether external links open in new windows.
- `favicon` controls the source file, background color, padding, name, and theme color of the site icon; the `app` mode does not generate an icon.
- `preview.host` and `preview.port` are the default values for the preview service.
- By default the built-in `pug/404.pug` and `view/http404.js` render the 404 page. You can override them via local `site/pug/404.pug` or `site/view/http404.js`, or disable the feature by setting `not_found: false` in `site.nt`.

### Target Configuration and Publishing

The `page`, `app`, and `s3` sections cover the configuration for their respective modes. The `publish.js` file in the site directory default-exports a `{ page, app, s3 }` object, which is merged into the corresponding target configuration.

- `prefix` sets the URL prefix for static resources. The default for `page` is `/a/`; `s3` must be set to a URL with a different origin from the site.
- `cdn_out` sets the local resource directory, used only for local output. `suffix` sets the resource suffix. Markdown always retains `.md`.
- `extensionless` controls whether to omit resource suffixes.
- `importmap` sets up mappings for external dependencies. Both names and URLs must end with `/`, or neither may end with `/`. The `app` mode must bundle all dependencies ahead of time and cannot keep import mappings.
- In `publish.js`, configure `s3.publish(assets, pages)`. The builder collects the full manifest in memory and waits for the publish callbacks to complete. Both object groups are keyed by path with values of `[Buffer, MIME type]`. If no callback is configured, only the build runs.
- S3 generates and compresses HTML per language. Multilingual links are written to the sitemap.
- The above-the-fold graphic is maintained in [wait.svg](../../src/svg/wait.svg). At build time, only one copy of the SVG is inlined; `.W:before` and `.W:after` share the same `data:` URL, so no additional image request is needed. The two rings rotate at different speeds, giving the inner edge a flowing feel. Modifying the graphic changes all HTML that uses it.
- The fixed entry point `/B.js` first registers the import map, then loads styles and module scripts concurrently. After all requests finish, the `W` class is removed from `body`. When the system is set to reduce motion, the graphic remains static; when scripts are disabled, the static body content is displayed directly.
- Set the `Content-Type` based on the object type during deployment. Upload the hash resource first. For the initial integration, write `B.js` first, followed by the regular page and the homepage. For subsequent deployments, switch `B.js` after the homepage. Set `Cache-Control: no-store` for `/B.js` and ensure the CDN and service worker skip caching.
- `webc site s3 --preview` serves pages and static assets directly from memory, skipping the publish callbacks. Except for the root path, trailing-slash URLs 301-redirect to their equivalents without the trailing slash, preserving query parameters.

### Navigation and Routing

For in-site navigation, the required sidebar is determined by the route, and the main content and sidebar are read in parallel. The sidebar and search requests for the same address share an in-flight request; the request is aborted only after the last consumer finishes. Offline apps read embedded data directly.

Both `nav` and `route` use the output path `out` as the key; entries in `nav` appear in the top bar in the order they are written, with highlighting matched by the static prefix of `out` (e.g., `doc/{path}` matches `doc` and `doc/*`). `nav` entries containing placeholders must explicitly specify `href` (e.g., `href: doc`).

The supported fields for each item are as follows:

- `i18n`: Used only by `nav`; the translation key, defaulting to `out`.
- `href`: Used only by `nav`; the target output path for the navigation link, defaulting to `out`.
- `src`: The source file template, supporting `{lang}`, `{name}`, and `{path}`. When omitted, the entry is treated as a virtual page with output only.
- `view`: The name of the view to render, defaulting to `doc`.
- `ignore`: A list of filenames or relative paths to ignore.
- `rss`: When set to `true`, includes the default RSS feed; a channel name can also be specified.
- `back`: The back-navigation target, consisting of `out`, the translation key `i18n`, and `mode` (`all` or `mob`).
- `href_base`, `dir_base`, `img_base`: Override the base URLs for document links, directories, and images.
- `ext_blank`: Overrides whether external links open in a new window.

Document routing uniformly uses `doc/{path}` and `href: doc`:

- `README.md` is merged into the directory route (a `README.md` in the root directory outputs to `doc`, while `<dir>/README.md` outputs to `doc/<dir>`).
- If the site defines any `doc/*` route containing `{lang}`, a non-empty sidebar order must be declared in `<doc_root>/index.nt` (both flat lists and nested mappings are supported, and entries may omit the `.md` suffix). If missing or empty, the build aborts immediately.
- When `index.nt` omits `README`, the document home page `doc` is still fixed at the top; unlisted pages are appended at the end in alphabetical order by path.
- If a `name.md` in a subdirectory contains only a single top-level heading (`# Heading`) after stripping the frontmatter, it serves as the grouping label for that directory and does not generate a standalone page; when a translation is missing, it falls back to the source-language heading. A `name.md` that contains body content is still treated as a regular page.

Pages are stably sorted by output path; for a given output, only the first matching source is retained.

- At publish time, `publish: false` in the source header excludes the corresponding routes, components, dictionaries, and multilingual indexes. If a published component or its demo directly or indirectly references a draft, the build lists the dependency chain and halts.
- If a published page's translation is missing, empty, or independently marked as a draft, `release()` falls back to the source text; missing dictionary entries are likewise filled in using the source language. Dry runs and production releases aggregate English warnings by path. Running `webc site` directly still enforces strict checks and retains the last successful build directory.
- Development mode (`webc dev`): Pages and components marked `publish: false` still display their intro, body, and demos, with an "Unpublished" label on the card and title, but are excluded from `llms.txt`, `sitemap.xml`, and RSS. Missing translations do not affect browsing in languages that already have content; navigating to an untranslated document or blog language path returns a 404.

## Multilingual Index

In `site.nt`, set `url` to the full address of the production site, for example `https://webc.site`. Both `page` and `s3` publish language indexes and sitemaps on the main site. The development server uses the `page` paths. Offline apps output only `index.html` and `app.js`.

- `/llms.txt` lists index entries by language, with the default access language first.
- `/zh/llms.txt` groups entries by docs, blog, and components, listing titles, summaries, and Markdown URLs. For other languages, replace `zh` with the corresponding language code.
- `/sitemap.xml` is the master index submitted to search engines. Each language starts with a file such as `/zh/sitemap.xml.gz`; when it exceeds 50,000 URLs or 50 MiB uncompressed, additional shards such as `sitemap-2.xml.gz` are generated. Serve the gzip files as-is during deployment to avoid recompression.
- Each sitemap record includes only the canonical web address, lists available translations, and points to `lang.default` via `x-default`. If the source has revision history, `lastmod` is written. Translations lack independent modification records, so the field is omitted.

### Markdown body

Only pages with source files export body content. The build strips header metadata, and repository files and images reuse the base URL from `md`.

- `page` directly serves files such as `/zh/index.md` and `/zh/doc/dev.md`. Body content can link to one another via these paths.
- In S3 mode, content is placed in the asset collection with the key `<hash>.md` and type `text/markdown; charset=utf-8`. The builder resolves the content address first, then generates pages and an index that reference that address.
- In `s3` mode, inter-document links in body content point to the web pages of the corresponding language, avoiding mutual dependence between the filenames of two documents. The web pages provide the Markdown URL for the current version.

The initial screen and subsequent navigation share module loading tasks by view ID. When switching articles, already loaded view code is reused; page content and mount state remain managed by the current page. After a load failure, the next navigation re-requests the module.

Web pages point to the language index via `rel="describedby"` and to the body content via `rel="alternate" type="text/markdown"`. When switching pages or languages, the canonical URL, language alternate links, share summaries, and structured data update together. The 404 page is marked `noindex`.

Format reference: [llms.txt proposal](https://llmstxt.org/), [Sitemap protocol](https://www.sitemaps.org/protocol.html), and [Google's guide to localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Public files

The `public/` directory at the project root corresponds to the site's root path. During development, Rsbuild serves the files; `page` copies them to the output directory, and S3 mode reads them into the main site's object collection. Offline applications do not include these files.

- The site icon is read from `logo.svg` in the site directory. A local build copies the source file as `public/favicon.svg`. S3 mode generates an object with the same name in memory. Both modes generate `favicon.ico`, PNG icons, and an application manifest. The browser reads the tab icon from `/favicon.ico`.
- When the dev server scans routes, it reads only the source text. It reads the translation in the corresponding language only when a page, directory, or index is accessed. Both translations and missing-translation results are cached until the next scan. During a release, all translations are checked, and missing-translation handling depends on the entry point used.
- The dev server coalesces saves made within a short window across site, component, and extension directories into a single scan. Scans run sequentially; on success, the route is switched. If the configuration is invalid, the existing page is retained—fix the issue and save again to retry.
- The dev server watches the icon source file. After a save, it automatically regenerates the icons and notifies the page to refresh. If the SVG cannot be parsed temporarily, the previous version of the icons is kept and updating resumes once it is fixed.
- The app manifest provides transparent and maskable icons for 192 and 512 pixels respectively. Maskable icons and the Apple touch icon use `favicon.bg` as the background color. `favicon.pad` is the padding on each side of a 64-unit canvas, defaulting to 12. Maskable icons should have at least 14 to ensure the four corners of a square graphic also fall within the [circular safe zone](https://www.w3.org/TR/appmanifest/#icon-masks).
- Commit the icon source file, the site configuration, and manually maintained public files. Auto-generated icons and the app manifest under `public/` do not need to be committed; see `.gitignore` in the project root for their file names.
- On first startup, a missing `robots.txt` is created; afterwards, manual modifications are preserved. When the domain changes, be sure to update the sitemap URL in it accordingly.
- Domain verification files can be placed in `public/`. The sitemap and RSS are generated from routes and do not need manual maintenance.

## Troubleshooting Errors During Development

When `bun dev` reads site configuration, document indexes, and translation entries, syntax errors report the file path, line number, and error location. For indentation errors, first check whether a value was already written on the preceding line.

While the development server is running, a failed configuration parse retains the last working page. Save after fixing to retry. When the document source directory changes, the service updates its watched directories. Document indexes are placed in a fixed directory before the first path variable. Duplicate paths and symlinks pointing to the same directory are watched only once.

## Auxiliary Exports

When importing by path, the following build helper interfaces are also exposed:

- `confLoad(options)` in `@webc.site/site/conf.js`: parameters include `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, and `importmap`; returns the normalized site configuration.
- `@webc.site/site/dev.js` default-exports the dev server startup function, with parameters including `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, and `host`.
- `routeScan(conf)` in `@webc.site/site/route.js`: returns `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Pages with source files read the main content via `page.source.text(lang)`. Where `text.get(lang)` was previously called, replace it with this function; to check whether a translation exists, compare against `undefined`.
- The [command-line tool](https://www.npmjs.com/package/@webc.site/cli) has been configured with translation and component-publishing callbacks.
