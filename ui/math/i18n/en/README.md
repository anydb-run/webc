# math: Lightweight LaTeX-to-Native MathML Conversion and On-Demand Font Loading

A zero-dependency, pure JS LaTeX math formula parser and native MathML compiler, with a built-in self-hosted Latin Modern Math WOFF2 font and on-demand injection utilities.

## Usage

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Inject @font-face and typography styles on demand from the client
mathFontEnsure()

// For SSG, inject the head tag only on pages that contain formulas
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Features

- Lexical analysis and AST compilation output native `<math>`, `semantics`, and `<annotation encoding="application/x-tex">`
- Supports superscripts, subscripts, fractions, radicals, matrices, `cases`, `align`, Greek letters, and calculus operators
- Self-hosted `font/math.woff2` (Latin Modern Math), loaded on demand via `ui/markdown`—pages without formulas incur zero font or script overhead
