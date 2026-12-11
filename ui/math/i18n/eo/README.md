# math: malpeza konvertado de LaTeX al natura MathML kaj laŭbezona ŝargado de tiparoj

Sen dependecoj, pura JS-implementita analizilo de LaTeX-matematikaj formuloj kaj kompilero al natura MathML, kun enkonstruitaj memhostigitaj tiparoj Latin Modern Math WOFF2 kaj ilo por laŭbezona enmetado.

## Uzo

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Ĉe la kliento, laŭbezone enmeti @font-face kaj tiparan stilon
mathFontEnsure()

// Ĉe statika reteja generado (SSG), enmeti kaptilajn etikedojn nur en paĝoj enhavantaj formulojn
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Trajtoj

- La leksika analizo kaj AST-kompilado produktas naturajn `<math>`, `semantics` kaj `<annotation encoding="application/x-tex">`
- Subtenas suprajn kaj malsuprajn indicojn, frakciojn, radikojn, matricojn, `cases`, `align`, grekajn literojn kaj kalkulkalkulajn operatorojn
- Memhostigita `font/math.woff2` (Latin Modern Math), dinamike ŝargata laŭbezone kune kun `ui/markdown`; paĝoj sen formuloj havas nulan tiparan kaj skriptan koston
