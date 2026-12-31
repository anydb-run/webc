# Create and develop a site

After installing [Bun](https://bun.sh/), install the command-line tool globally:

```sh
bun i -g @webc.site/cli
```

## Workspace Layout

We recommend managing all sites under the same workspace directory, with `webc` and `skill` as shared repositories placed in sibling directories. Multiple sites reuse them via relative-path symlinks:

```text
workspace/
  webc/       # https://atomgit.com/anydb/webc.git
  skill/      # https://atomgit.com/anydb/webc.skill.git
  my-site/    # Site repository
    ext/webc/ # Symlink to ../../../webc/ui/<Comp>
    skill/    # Symlink to ../../skill/<lang>/*.md
```

## Initialize a new site

After entering the workspace directory, run `webc init <site-name>` directly:

```sh
mkdir workspace && cd workspace
webc init my-site --url https://demo.example --pages home,doc,blog,about
cd my-site
bun i
bun dev
```

Automatic workflow when running `webc init`:

- If `webc/` or `skill/` is missing from the current directory, both repositories are shallow-cloned concurrently via HTTPS into the current directory
- If `webc/` or `skill/` already exists in the current directory, `git pull --ff-only` is run concurrently to update (automatically skipped when uncommitted changes are present)
- Creates the `my-site/` site skeleton in the current directory, automatically symlinks initial dependency components to `ext/webc/` and shared specifications to `skill/` (language falls back as `lang -> en -> zh`)
- On network errors or in offline environments, only a warning is printed; project skeleton generation is not blocked
- If `webc init` is mistakenly run directly at the workspace root that already contains `webc/` or `skill/` (without passing a subdirectory name), the command prompts you to specify a site subdirectory and exits

After team members clone an existing site repository, running `bun i` in the site directory (which triggers `webc hook install`) will likewise concurrently clone or update `../webc` and `../skill` in the parent directory, and complete the `ext/webc/` and `skill/` symlinks.

Common parameters:

- `--name`: Site name, written to `site/site.nt`
- `--url`: Online root address, defaulting to `https://example.com`. Used to generate canonical links and the sitemap.
- `--theme`: Theme color, defaulting to `#163fb5`
- `--pages`: Comma-separated built-in pages to enable. Supported values: `home`, `doc`, `blog`, `about`, `ui`. Add `ui` for a component list and detail pages.
- `--local <path>`: Associates a local `webc` repository path (skips cloning `webc`), facilitating local tool-package co-debugging
- `--webc-repo <url>`: Custom `webc` repository URL; defaults to `https://atomgit.com/anydb/webc.git`
- `--skill-repo <url>`: Custom `skill` repository URL; defaults to `https://atomgit.com/anydb/webc.skill.git`
- `--no-pull`: Skips `git pull` when `webc/` or `skill/` already exists, reusing them offline directly
- `--no-sync`: Skips syncing `webc/` and `skill/` and auto-creating symlinks
- `--force`: Overwrite existing files with the same name in the target directory.

## Default public files

`webc init` fills in the files under `public/`. On subsequent initializations, existing files are preserved; use `--force` to overwrite them.

- `robots.txt` allows crawling by default and writes the sitemap address based on the `url` in `site/site.nt`. Update this address when changing the domain.
- The site icon, home screen icon, and `site.webmanifest` are generated from `site/logo.svg` and the site configuration. To change the icon, simply modify the source image; both the development server and the build will regenerate the output.
- `S.js` is an independent copy saved with the site. During online builds, the page registers `/S.js`. You can modify the caching policy within the site.

### Offline fallback

The script saves the most recent successful response for intercepted GET requests and reuses it directly while still valid. If there is no expiration, the response has expired, or the response carries `no-cache`, `no-store`, or `private`, a network request takes priority.

On network errors or a 5xx response from the server, the script retries after 100, 200, and 400 milliseconds, in sequence. If all attempts fail, it falls back to a matching cached copy. Retries are skipped when the browser has already reported being offline. No fallback occurs for canceled requests or 4xx responses.

The script skips requests for `/B.js`, requests with an `Authorization` or `Range` header, and accesses where the requester specifies `no-store`. For private endpoints that rely on cookies to identify users and should not be stored locally, use `fetch(url, { cache: 'no-store' })` or exclude the path in `S.js`. Setting only response headers will not prevent offline storage.

## Directory responsibilities

After initialization, the project directory is organized by responsibility as follows:

- `site/`: Site configuration `site.nt`, entry script `entry/app.js`, styles, documentation content `doc/`, localization entries `i18n/`, and optionally overridden `pug/` and `view/`.
- `site/.gen/`: Glue modules (`context.js`, `viewLoad.js`) auto-generated by `webc gen`. Do not modify manually.
- `ui/`: Site-private components and 3D assets.
- `ext/webc/`: Relative-path symlink pointing to `../webc/ui/<Comp>` (the directory can be overridden via the `ext:` field in `site.nt`)
- `skill/`: Relative-path symlink pointing to `../skill/<lang>/*.md`, for reference in AI-assisted collaboration

## Local development and verification

- `bun dev`: Start the full-site development server. Access the site in the browser at `http://127.0.0.1:3000`.
- `bun dev <Comp>`: Isolate and debug a single component. The language switcher is auto-mounted and hot updates are supported.
- `bun run gen`: Regenerate `site/.gen/` based on `site/site.nt` and source-language entries.
- `bun run check`: Run checks on style units, dependency boundaries, soft-link status, and Knip static analysis.
- `bun run build`: Build static site artifacts to `dist/site/page/`.
- `bun run preview`: Start a local preview service after building.

## Create private components

Use `webc new` to generate a module scaffold under `ui/`. The case of the first letter determines the type:

- `webc new Alert`: PascalCase naming. Generates a visual component entry `_.js`, styles `_.styl`, localization entries `i18n/<from>/_.nt`, documentation `i18n/<from>/README.md`, and a standalone demo in `demo/`.
- `webc new motionCurve`: camelCase naming. Generates a pure utility script entry `_.js` and `i18n/<from>/README.md`.
- `--cat <name>`: Specify the group name to write to `site/compGroup.js`. Defaults to `cat_ui` and `cat_js` respectively.
- `--from <lang>`: Specify the source language. Defaults to the site's `from`; falls back to `zh` if not configured.
- `--ui-dir <dir>`: Specify the component root directory. Defaults to `ui`.

New components are treated as drafts during development. To include one in the official build, remove `publish: false` from the document header after finalization. See [Component Development Workflow](../guide/dev.md) for details.
