# math: conversione leggera da LaTeX a MathML nativo e caricamento font su richiesta

Parser per formule matematiche LaTeX e compilatore a MathML nativo, implementati in JS puro e senza dipendenze, con font auto-ospitato Latin Modern Math WOFF2 e strumento di iniezione su richiesta.

## Utilizzo

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Iniezione client-side su richiesta di @font-face e stili di impaginazione
mathFontEnsure()

// Per la generazione di siti statici (SSG), le etichette nell'head vengono iniettate solo nelle pagine contenenti formule
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Caratteristiche

- La compilazione lessicale e AST genera output nativo con `<math>`, `semantics` e `<annotation encoding="application/x-tex">`
- Supporta apici e pedici, frazioni, radicali, matrici, `cases`, `align`, lettere greche e operatori di calcolo
- Font auto-ospitato `font/math.woff2` (Latin Modern Math), caricato dinamicamente su richiesta insieme a `ui/markdown`; le pagine senza formule non comportano alcun overhead di font o script
