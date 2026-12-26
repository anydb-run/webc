# markdown Zero-Regex State Machine Markdown Parser

A pure JS state machine implementation for parsing CommonMark / GFM / Frontmatter / Math Markdown and compiling to HTML. The core parser uses zero regular expressions, includes built-in isomorphic HTML sanitization, and dynamically imports `ui/math` on demand to render equations.

## Usage

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` and `toHtml(md_text, opt)` share the same rendering options. Each call to `mdOptions()` creates an independent instance.

- `setBreaks`, `setStripH1`, `setHeadingIds`, and `setExtBlank` control line breaks, H1 heading removal, heading ID generation, and opening external links in a new window, respectively.
- `setPrefix(href_prefix, src_prefix = '')` sets both the link and resource prefixes at once. When the resource prefix is empty, it reuses the link prefix.
- `setHrefResolve(resolve)` sets a custom link resolution function with the signature `resolve(raw, is_img)`, where `is_img` distinguishes image URLs. A non-empty string return value takes precedence; an empty value falls back to prefix concatenation.
- `setMathRender(render)` injects a formula rendering function with the signature `render(tex, display)`, where a truthy `display` renders block-level formulas. If omitted, the default MathML is returned.
- `setMathFont(url)` specifies the font stylesheet to load during asynchronous rendering. An empty string disables loading.
- `parse(md_text = '')` returns a block-level AST, `meta`, and `has_math`. `mdBrief(md_text = '')` returns `[title, body, meta]`. `render(md_text = '', opt?)` and `toHtml(md_text = '', opt?)` return `{ html, title, desc, toc_li, meta, has_math }`.

## Features

- Zero-regex pure character state machine, compatible with browsers, Node, and Bun
- Supports Frontmatter (only `tag`, `date`, `author`, and `publish` are recognized; all are optional; `tag` supports `#a #b` or list syntax; pages marked `publish: false` are previewed as drafts in dev mode and skipped in production builds; only the first H1 is used as the title), GFM tables, task checkboxes, GitHub Alert blockquotes, and heading anchor TOC
- Built-in isomorphic state machine XSS filtering (blocks `javascript:`, `vbscript:`, non-image `data:` URIs, and dangerous tags/events)
- Automatically distinguishes between prices like `$100` and inline formulas like `$E=mc^2$` / `$$...$$`, dynamically importing `../math/_.js` on demand
