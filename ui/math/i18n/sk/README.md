# math: ľahký prekladač LaTeXu do natívneho MathML a dynamické načítavanie písem

Kompilátor bez závislostí, napísaný čisto v JS, ktorý analyzuje matematické vzorce v LaTeXu a prevádza ich do natívneho MathML. Integrované sú aj samostatne hostované písmo Latin Modern Math vo formáte WOFF2 a nástroj na dynamické načítavanie.

## Použitie

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Na strane klienta sa dynamicky vloží @font-face a štýly pre zobrazenie
mathFontEnsure()

// Pri generovaní statických stránok (SSG) sa značka vloží do hlavičky iba na stránkach obsahujúcich vzorce
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funkcie

- Lexikálna analýza a kompilácia AST generujú natívne značky `<math>`, `semantics` a `<annotation encoding="application/x-tex">`
- Podpora horných a dolných indexov, zlomkov, odmocnín, matíc, prípadov `cases`, zarovnania `align`, gréckych písmen a operátorov diferenciálneho a integrálneho počtu
- Samostatne hostované písmo `font/math.woff2` (Latin Modern Math) sa spolu s `ui/markdown` dynamicky načíta iba pri potrebe; na stránkach bez vzorcov nespôsobuje žiadnu záťaž v podobe písem ani skriptov
