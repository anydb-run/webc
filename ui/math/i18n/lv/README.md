# math — viegls LaTeX uz natīvo MathML pārveidotājs un fontu ielāde pēc vajadzības

Bez atkarībām, tīrā JS īstenots LaTeX matemātisko formulu parsers un natīvā MathML kompilators; iebūvēts pašmitināts Latin Modern Math WOFF2 fonts un ievietošanas rīks pēc vajadzības.

## Lietošana

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Klientpuses @font-face un noformēšanas stilu ievietošana pēc vajadzības
mathFontEnsure()

// Statisko vietņu ģenerēšanas (SSG) gadījumā galvenes tagi tiek ievietoti tikai lapās ar formulām
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Iespējas

- Lexikālā analīze un AST kompilācija rada natīvus `<math>`, `semantics` un `<annotation encoding="application/x-tex">`
- Atbalsta augšējos un apakšējos indeksus, brekus, sakņus, matricas, `cases`, `align`, grieķu burtus un matemātiskos operatorus
- Pašmitināts `font/math.woff2` (Latin Modern Math); kopā ar `ui/markdown` tiek dinamiski ielādēts pēc vajadzības, bet lapās bez formulām fontu un skriptu slodze ir nulle
