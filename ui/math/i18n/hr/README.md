# math lagani pretvarač LaTeXa u izvorni MathML i učitavanje fontova po potrebi

Kompajler za parsiranje LaTeX matematičkih formula i pretvaranje u izvorni MathML bez ovisnosti, implementiran čistim JS-om, s ugrađenim samohostiranim fontom Latin Modern Math WOFF2 i alatom za umetanje po potrebi.

## Upotreba

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Na klijentu po potrebi dinamički umetnite @font-face i stilove za prijelom
mathFontEnsure()

// Pri generiranju statičkih stranica (SSG) oznake zaglavlja umeću se samo na stranicama s formulama
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Značajke

- Leksička analiza i AST kompilacija daju izvorne `<math>`, `semantics` i `<annotation encoding="application/x-tex">`
- Podržava eksponente i indekse, razlomke, korijene, matrice, `cases`, `align`, grčka slova i operatore matematičke analize
- Samohostirani `font/math.woff2` (Latin Modern Math), uz `ui/markdown` dinamički se učitava po potrebi; stranice bez formula nemaju nikakav trošak fontova ni skripti
