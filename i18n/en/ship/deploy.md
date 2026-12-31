# Static Site Build and Deployment

`webc site` supports three build modes, targeting regular static hosting, object storage–separated deployment, and mobile offline WebView.

```sh
webc site page --preview
webc site s3
webc site app
```

When no mode parameter is specified, `page` runs by default. Common parameters include `-c` / `--conf` (specify the `site.nt` path) and `--preview` (launch a local preview after building; the address is controlled by `preview.host` and `preview.port`).

## Uploading to Object Storage with a Standalone Release Package

New sites only require WebC. Sites created with `webc init` already include `dist.js` and `@webc.site/s3`. When developing from source, first run `bun i` in the sibling `webc/` directory, then create the site with `webc init my-site --local ./webc`. For legacy sites, refer to the [release entry point](https://atomgit.com/anydb/webc/blob/main/dist.js) and add `/.webc-dist.js` to the `.gitignore` at the root.

Configure two public addresses in `site/site.nt` first. The main site and assets must use different HTTPS domains, neither with a subpath.

```nt
url: https://example.com
s3:
  prefix: https://static.example.com/
```

Run a dry run in the site root directory. The dry run and the actual release share the same manifest algorithm. The dry run only builds and outputs the domain, object count, and summary; it does not read private release configuration, connect to a database, or upload.

```sh
./dist.js --dry-run
```

Prepare two active S3-compatible buckets. Create `.webc-dist.js` in the site root directory, or symlink this file to a site-specific private configuration. Do not place it in `public/` or `site/`. The actual release will first verify the two domains in the configuration.

```js
export default {
  host: 'example.com',
  cdn: 'static.example.com',
  page: [
    'https://s3.us-east-1.amazonaws.com/example-pages',
    'us-east-1',
    Bun.env.PAGE_KEY_ID,
    Bun.env.PAGE_SECRET
  ],
  asset: [
    'https://s3.us-east-1.amazonaws.com/example-assets',
    'us-east-1',
    Bun.env.ASSET_KEY_ID,
    Bun.env.ASSET_SECRET
  ]
}
```

- For `page` and `asset`, fill in the S3 endpoint address (including the bucket name), signing region, access key ID, and secret key in order. Do not add a trailing slash to the endpoint address. Replace the example bucket names and inject the four variables in your local environment or CI/CD platform respectively.
- The page bucket must allow writing page objects. The asset bucket must allow writing assets and reading/writing site snapshots and interruption markers under `.dist/`. The first read of a non-existent object must return 404. If 403 is returned, verify the account's permissions on the bucket and objects.
- Pre-configure domains, certificates, and origin rules. The main site maps `/` to `index.html` and `/zh` to the object `zh`, preserving the object's content type. Enable cross-origin reads from the main site for the asset domain, and disable caching for `/B.js`. It is recommended to restrict external access to `.dist/`.
- The same site is published serially. The publisher writes assets first; on the first release it writes `B.js` before pages, and on subsequent updates it switches `B.js` last. Re-running after an interruption restores pages that may have been overwritten. Standalone mode does not delete historical objects, manage domains on your behalf, or refresh the CDN.

Publish after confirming the domains and dry run results. By default, up to 48 objects are uploaded concurrently; under network congestion, reduce concurrency with `S3_CONCURRENCY=16 ./dist.js`. After going live, verify the root URL, language homepages, deep links, asset requests, and CORS response headers.

```sh
./dist.js
```

## Release Behavior When Translations Are Missing

Both `./dist.js` and `./dist.js --dry-run` go through `release()`. Missing, empty-bodied, or draft-marked translations fall back to the published source text; missing glossary entries fall back to the source language entry. Already-translated pages and glossary entries retain their values. Missing translations are merged by path, and multiple missing entries for the same language are reported only once.

```text
⚠️ doc/start/init missing translations: en, ja
⚠️ site/i18n/_.nt missing translations: all except en, zh
```

The source language is specified by `from`. `lang.default` controls visitor language matching and must be a language enabled on the site. Draft source text is still excluded. Configuration errors, invalid glossaries, missing homepages, or missing language entry points will still halt the release. Running `webc site` directly still strictly validates translations.

## Three Build Modes

- `page`: A regular static site, output to `dist/site/page/`
  - During deployment, requests to `/<lang>/...` are mapped to the corresponding `.html` file
  - Internal navigation loads `/_d/` JSON data blocks on demand, while preserving 404 pages, RSS feeds, icons, and the sitemap
  - The `/c/` component bundle is output only when component display is enabled and publishable components exist
  - You can change the resource prefix via `page.prefix` in `site.nt` (default `/a/`), or use `page.cdn_out` to separate static resources into an independent directory

- `s3`: A fully in-memory build for object storage, with no intermediate directories written to disk
  - Uploads are executed by calling the `s3.publish(assets, pages)` callback exported from `publish.js` in the same directory as `site.nt`; both manifests use object keys as keys and `[Buffer, MIME]` as values
  - The resource domain hosts static files with content hashes and `<hash>.md` content files, while the main site domain hosts web pages, indexes, and the sitemap; the resource domain must enable response headers that permit cross-origin access from the main site
  - The homepage is output as `index.html`; all other pages default to extensionless object keys (e.g., `zh`, `zh/doc/start/init`). `s3.extensionless` only controls the asset extension
  - Publication order: On initial setup, upload hash-based resources and `B.js` first, then write regular pages and the home page; for subsequent releases, update `B.js` only after the home page switch completes
  - Configure `Cache-Control: no-store` for `/B.js` and skip CDN and Service Worker caching
  - Running `webc site s3 --preview` serves content directly from memory and skips the upload callback; except for the root path, addresses ending with a slash are redirected with a 301 to the corresponding address without a trailing slash

- `app`: A single-file offline package for mobile WebView, output to `dist/site/app/`
  - Only `index.html` and `app.js` are generated; all page data, demos, entries, and dependencies are embedded
  - Uses `#/<lang>/...` hash-based routing and system fonts, with business APIs provided by the host application

## External Dependency Mapping with `importmap`

`publish.js` in the same directory as `site.nt` can declare an `importmap` to load specified packages from an external CDN:

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Keys support exact module names as well as prefix mappings ending with `/` (the corresponding values must also end with `/`)
- If the `page` mode needs to reuse the mapping, add `page: { importmap }` to the exported object
- The `app` mode always bundles all dependencies and ignores external mappings

## Large Model and Search Engine Indexing

Both the `page` and `s3` online modes automatically generate the following in the site root:

- `/llms.txt` and `/<lang>/llms.txt` for each language, listing page titles and the corresponding Markdown source URLs
- `/sitemap.xml` and per-language gzip shards `/<lang>/sitemap.xml.gz`

In `page` mode, Markdown source files appear as `/zh/doc/start/init.md`; in `s3` mode, their paths are constructed from `s3.prefix` and content-hashed filenames. Ensure these content paths are publicly accessible during deployment.

## Pre-Release Checks and Commit Hooks

When running `webc site` directly, missing translations produce an aggregated error and the previous build directory is retained. The following checks can be run before daily commits and releases.

- `webc check`: Runs style unit checks, cycle import and cross-layer reference checks, public component draft dependency checks, soft-link validation, and Knip unused-code checks
- `webc hook pre-commit`: Executes `bun fmt --staged`, `webc check`, SVGO compression for staged SVGs, `codegraph` index synchronization, and the optional custom script `tool/pre-commit.js` in that order
- Running `bun i` or `webc hook install` automatically registers the repository's `.githooks` directory as the Git hooks directory
