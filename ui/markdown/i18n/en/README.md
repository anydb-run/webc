# markdown Zero-Regex State Machine Markdown Parser

A pure JS state machine implementation for parsing CommonMark / GFM / Frontmatter / Math Markdown and compiling to HTML. The core parser uses zero regular expressions, includes built-in isomorphic HTML sanitization, and dynamically imports `ui/math` on demand to render equations.

## Usage

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynchronous rendering: Dynamically loads ui/math and WOFF2 fonts only when mathematical formulas are detected
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synchronous parsing and rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Features

- Zero-regex, pure character-based state machine compatible with Web, Node, Bun, and Lynx MTS
- Supports Frontmatter, GFM tables, task checkboxes, GitHub Alert blockquotes, and title anchor TOC
- Built-in isomorphic state machine XSS filtering (blocks `javascript:`, `vbscript:`, non-image `data:` URIs, and dangerous tags/events)
- Automatically distinguishes between prices like `$100` and inline formulas like `$E=mc^2$` / `$$...$$`, dynamically importing `../math/_.js` on demand
