# math Conversió lleugera de LaTeX a MathML natiu i càrrega sota demanda de tipografies

Analitzador i compilador de fórmules matemàtiques en LaTeX a MathML natiu, sense dependències i implementat en JS pur, amb la tipografia Latin Modern Math WOFF2 autoallotjada i una eina d'inyecció sota demanda integrades.

## Ús

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injecció sota demanda al client d'@font-face i estils de composició
mathFontEnsure()

// En la generació estàtica de llocs (SSG), només s'injecten les etiquetes a l'encapçalament de les pàgines que contenen fórmules
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Característiques

- La compilació lèxica i l'AST generen elements natius `<math>`, `semantics` i `<annotation encoding="application/x-tex">`
- Compatibilitat amb superíndexs i subíndexs, fraccions, arrels, matrius, `cases`, `align`, lletres gregues i operadors de càlcul
- `font/math.woff2` autoallotjada (Latin Modern Math), carregada dinàmicament sota demanda amb `ui/markdown`; les pàgines sense fórmules tenen zero cost de tipografies i escriptures
