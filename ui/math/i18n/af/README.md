# math: Ligte LaTeX-naar-inheemse-MathML-omskakeling met op-aanvraag-lettertelaai

Een afhanklikheidsvrye, suiwer-JS-implementering vir die ontleding van LaTeX-wiskundformules en die kompilering na inheemse MathML, met ’n ingeboude selfgehoste Latin Modern Math WOFF2-lettertipe en ’n op-aanvraag-injeksietool.

## Gebruik

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injiseer @font-face en uitlegstyl op die kliënt se aanvraag
mathFontEnsure()

// By statiese sitplekgenerering (SSG) word die kopetiket slegs op bladsye met formules ingejeks
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Kenmerke

- Leksikale en AST-kompilering lewer inheemse `<math>`, `semantics` en `<annotation encoding="application/x-tex">`
- Ondersteun bo- en onderskrifte, breuke, wortels, matrikse, `cases`, `align`, Griekse letters en kalkulusoperateurs
- Selfgehoste `font/math.woff2` (Latin Modern Math), wat saam met `ui/markdown` op aanvraag dinamies gelaai word; bladsye sonder formules het geen lettertipe- of skriptaftoelaat nie
