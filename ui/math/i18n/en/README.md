# math: Lightweight LaTeX-to-Native MathML Conversion and On-Demand Font Loading

Compiles LaTeX formulas into native MathML using pure JS. Shares the character scanning, bracket matching, and escaping logic of [scan](../../../scan/i18n/zh/README.md) with [Markdown](../../../markdown/i18n/zh/README.md), with no third-party parsing dependencies.

## Key Integration Points

At minimum, call `mathml(tex)` to return an HTML string for an inline formula. Pass `true` as the second parameter when it needs to occupy a separate line. On the browser side, use `mathFontEnsure(url)` to load fonts; for static pages, use `mathHeadHtml(url)` to generate the header content.

## Usage

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// For SSG, header tags are injected only on pages containing formulas, per the site.nt math.font configuration.
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Features

- Parses and outputs top-level expressions one by one, preserving the formula source code in `<annotation encoding="application/x-tex">`
- Supports superscripts, subscripts, fractions, radicals, matrices, `cases`, `align`, Greek letters, and calculus operators
- On module import, `18s@0.2.26/m.css` is automatically and dynamically loaded; the site can override via `site.nt`'s `math.font`, ensuring zero font and script overhead on pages without formulas.

## Parameters and Exports

- Default export `mathml(tex, block = false)`: `tex` is the LaTeX source code; when `block` is true, `display="block"` is added. Returns a native MathML string.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: Injects a font stylesheet and basic typesetting rules into the document. Returns `false` when `doc` is missing. The first injection returns `true`; if the stylesheet already exists or has identical content, it returns `false`. Passing a different `css_url` updates the existing link address.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: Generates the `<link data-webc-math>` and inline `<style data-webc-math>` strings for use in a static page head.
- Exports the constants `MATH_CSS`, `MATH_CSS_URL`, and `MATH_FONT_FAMILY`, which provide the basic typesetting rules, the default font URL, and the font family name `m`, respectively.
