# math: Konvertim i lehtë LaTeX në MathML vendas me ngarkim të fonteve sipas kërkesës

Kompilues për analizën e formulave matematike LaTeX dhe konvertimin në MathML vendas, i realizuar me JS të pastër dhe pa varësi; përfshin fontet Latin Modern Math WOFF2 të hostuara vetë dhe mjetin për injektimin sipas kërkesës.

## Përdorimi

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injektim sipas kërkesës në anën e klientit të @font-face dhe stileve të renditjes
mathFontEnsure()

// Gjatë gjenerimit statik të faqeve (SSG), etiketat injektohen në kokë vetëm në faqet që përmbajnë formula
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Karakteristikat

- Kompilimi leksikor dhe i AST-së prodhon elemente vendase `<math>`, `semantics` dhe `<annotation encoding="application/x-tex">`
- Mbështet eksponente dhe indekse, thyesa, rrënjë, matrica, `cases`, `align`, shkronja greke dhe operatorë të kalkulusit
- Fonti i hostuar vetë `font/math.woff2` (Latin Modern Math), i ngarkuar dinamikisht sipas kërkesës bashkë me `ui/markdown`; faqet pa formula kanë zero barrë fontesh dhe skriptesh
