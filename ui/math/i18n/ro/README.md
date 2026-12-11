# math: conversie ușoară de la LaTeX la MathML nativ și încărcare la cerere a fonturilor

Compilator LaTeX pentru formule matematice, implementat în JS pur, fără dependențe, care generează MathML nativ. Include fontul self-hosted Latin Modern Math WOFF2 și un instrument de injectare la cerere.

## Utilizare

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injectare la cerere pe client a @font-face și a stilurilor de tipar
mathFontEnsure()

// La generarea de site-uri statice (SSG), etichetele din antet sunt injectate doar pe paginile care conțin formule
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Caracteristici

- Compilarea lexicală și prin AST produce elemente native precum `<math>`, `semantics` și `<annotation encoding="application/x-tex">`
- Suport pentru indici și supra-indici, fracții, radicali, matrici, `cases`, `align`, litere grecești și operatori de calcul diferențial și integral
- Font self-hosted `font/math.woff2` (Latin Modern Math), încărcat dinamic la cerere alături de `ui/markdown`; paginile fără formule au zero cost pentru fonturi și scripturi
