# math Lättviktskonvertering från LaTeX till nativ MathML och fontladdning vid behov

Beroendefri, ren JS-implementering för att analysera LaTeX-matematiska formler och kompilera dem till nativ MathML, med inbyggd självhostad Latin Modern Math WOFF2-font samt verktyg för dynamisk injicering vid behov.

## Användning

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injicera @font-face och typsnittsstilar dynamiskt på klientsidan
mathFontEnsure()

// Vid statisk sidgenerering (SSG) injiceras head-taggen endast på sidor som innehåller formler
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funktioner

- Lexikal analys och AST-kompilering genererar nativt `<math>`, `semantics` samt `<annotation encoding="application/x-tex">`
- Stöd för index och exponenter, bråk, rötter, matriser, `cases`, `align`, grekiska bokstäver samt operatorer för analys
- Självhostad `font/math.woff2` (Latin Modern Math), laddas dynamiskt vid behov tillsammans med `ui/markdown`; sidor utan formler har noll overhead för typsnitt och skript
