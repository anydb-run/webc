# math: lahka pretvorba LaTeXa v izvorni MathML in nalaganje pisav po potrebi

Analizator in prevajalnik matematičnih formul v LaTeXu v izvorni MathML, izveden v čistem JS-u brez zunanjih odvisnosti, s priloženo samohostirano pisavo Latin Modern Math WOFF2 in orodjem za vbrizgavanje po potrebi.

## Uporaba

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Na odjemalki dinamično vbrizgajte @font-face in sloge za postavitev
mathFontEnsure()

// Pri generiranju statičnih spletišč (SSG) vbrizgajte oznake v glavo le na straneh, ki vsebujejo formule
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Značilnosti

- Vsebinska analiza in kompilacija AST-ja izdajeta izvorne elemente `<math>`, `semantics` in `<annotation encoding="application/x-tex">`
- Podpira nad- in podpisanje, ulomke, korene, matrike, `cases`, `align`, grške črke ter operaterje diferencialnega in integralnega računa
- Samohostirana pisava `font/math.woff2` (Latin Modern Math) se v kombinaciji z `ui/markdown` dinamično naloži po potrebi; strani brez formul ne nosijo nobenih stroškov pisav in skriptov
