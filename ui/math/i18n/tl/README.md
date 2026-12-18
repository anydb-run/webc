# math: Magaan na LaTeX-to-native MathML converter at on-demand font loading

Zero-dependency, purong JS na LaTeX math formula parser at native MathML compiler, na may built-in na self-hosted Latin Modern Math WOFF2 font at on-demand injection tool.

## Paggamit

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Client-side: on-demand na pag-inject ng @font-face at mga istilo ng typography
mathFontEnsure()

// Static Site Generation (SSG): inii-inject ang mga head tag sa mga pahinang may formula lamang
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Mga Tampok

- Nag-co-compile ang lexical at AST para sa native na output ng `<math>`, `semantics`, at `<annotation encoding="application/x-tex">`
- Sinusuportahan ang superscript/subscript, fraction, root, matrix, `cases`, `align`, Greek letters, at mga operator sa calculus
- Self-hosted na `font/math.woff2` (Latin Modern Math), na dinamikong ini-load on-demand kasama ang `ui/markdown`; walang font o script overhead sa mga pahinang walang formula
