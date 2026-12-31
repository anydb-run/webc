# Site Configuration & Documentation Organization

Site structure, multi-language strategy, routing, and navigation are all declared in `site/site.nt`. The following configuration is taken from a live demo site:

```nt
url: https://webc.site
name: WebC
from: zh

lang:
  default: en
  order:
    - en
    - zh

s3:
  prefix: https://0.webc.pub/

style:
  - @webc.site/site/style/base.styl
  - style/home.styl

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/

favicon:
  theme: #db191f

nav:
  index:
    i18n: home
    src: doc/{lang}/index.md
    view: home
  doc/{path}:
    i18n: nav_doc
    src: ../i18n/{lang}/{path}.md
    href: doc
    rss: true
  ui:
    view: uiLs
  blog:
    view: blog
  about:
    src: doc/{lang}/about.md

route:
  ui/{name}:
    src: ../ui/{name}/i18n/{lang}/README.md
    view: ui
    back:
      out: ui
      i18n: back_home
      mode: all
  blog/{path}:
    src: doc/{lang}/blog/{path}.md
    view: blog
    rss: blog
    back:
      out: blog
      i18n: back_blog
      mode: mob
```

## Core Configuration Options

- `url`: The canonical root URL of the site, used to generate absolute links in `canonical`, `llms.txt`, and `sitemap.xml`
- `name`: Site title, used in the page header and metadata
- `from`: Source language code; page scanning, glossary checks, and auto-translation all use this as the baseline
- `lang.default`: Fallback language when a visitor's language does not match; defaults to `en`. `lang.order` controls the ordering of the language-switch menu
- `style`: Site style files loaded in sequence; `css` declares external font or stylesheet URLs
- `md`: `href_base`, `dir_base`, and `img_base` rewrite relative repo links in docs to publicly accessible URLs
- `favicon.theme`: Browser theme color and icon color scheme
- `ext`: Optional; overrides the symlink output directory for `webc add`. Defaults to `ext/webc`

## Documentation Tree Routing & Grouping

Doc routes are declared in `nav` as `doc/{path}`, paired with `src: ../i18n/{lang}/{path}.md` and `href: doc`.

- A `README.md` in the directory is automatically normalized to `/<lang>/doc`, serving as the documentation landing page
- The documentation root must contain an `index.nt` that explicitly declares sidebar ordering and group structure; a missing or empty file causes a build error
- Nested groups are declared via indentation mappings; place a `name.md` in each group directory as its display name

Example `index.nt`:

```nt
README:
start:
  - init
  - site
  - add
guide:
  - dev
  - styl
  - demo
  - i18n
ship:
  - pack
  - deploy
  - skill
```

Write the group name directly as `start:`, and indent subpages by two spaces. Writing it as `- start:` will be treated as plain list text, and indenting the next line will cause an error. `bun dev` outputs the file path, line number, and error location; when encountering an indentation error, also check the previous line.

A group label file `name.md` needs only a single H1 heading with no body content:

```markdown
# Quick Start
```

The builder recognizes a `name.md` containing only a single H1 heading as a group label, so it generates no standalone page route and does not include it in the missing-translation error list. If a language lacks its corresponding `name.md`, it automatically falls back to the source language title.

## Blog & Component Showcase Routes

- Blog: Configure the `blog` listing page in `nav` and `blog/{path}` detail pages in `route`; use `rss: blog` to emit a feed and `back` to declare back-button behavior
- Component showcase: Configure `ui` in `nav` (`view: uiLs`) and `ui/{name}` in `route` (`view: ui`); listing and detail pages are auto-generated from `ui/<name>/i18n/<lang>/README.md` and `site/compGroup.js`

See the [Site Build API](../../../pkg/site/i18n/zh/README.md) for the full set of configuration fields and build interface.

## On-Demand Override of Built-in Templates & Views

To customize a built-in layout, view, or base style, use `webc eject` to copy the target file into your local `site/` directory:

```sh
# List all ejectable targets
webc eject --list

# Eject a specific template, view, or base style
webc eject pug/base.pug view/blog.js style/base.styl
```

- The command automatically rewrites `@webc.site/` imports in the ejected view to local relative paths, ready to use out of the box
- When ejecting `style/base.styl`, if `svg/rss.svg` is missing locally, the icon file is also generated
- An existing local file with the same name is skipped by default; pass `--force` to overwrite
- Eject only the files you need to modify; all other templates and views continue to update with toolkit upgrades
