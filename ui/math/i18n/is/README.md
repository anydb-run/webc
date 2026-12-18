# math léttvigt LaTeX-umbreyting í upprunalegt MathML og letröðunarhleðsla að þörfum

Óháð, hreint JS-útfærsla á greiningu LaTeX-staðla og þýðingu í upprunalegt MathML, með innbyggðum sjálfshýstum Latin Modern Math WOFF2-fonti og tæki til innsendingar að þörfum.

## Notkun

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Setja inn @font-face og letröðunarsnið á varamaðal að þörfum
mathFontEnsure()

// Við stöðuga síðugerð (SSG) eru hausmerki sett inn aðeins á síðum sem innihalda formúlur
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Eiginleikar

- Orðaskipti og AST-þýðing skila upprunalegum `<math>`, `semantics` og `<annotation encoding="application/x-tex">`
- Styður ofan- og neðanvísur, brot, rætur, fylki, `cases`, `align`, grískar stafir og reikniritstækki
- Sjálfshýstur `font/math.woff2` (Latin Modern Math), hleddur dynamískt að þörfum með `ui/markdown`; síður án formúlna hafa enginn letröðunar- eða skriftakostnað
