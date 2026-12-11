# math könnyűsúlyú LaTeX-ből natív MathML-be alakító és igény szerinti betűtípus-betöltés

Függőségmentes, tisztán JS-ben megvalósított LaTeX-matematikai képletek elemzője és natív MathML-kompilátora, beépített, önállóan tárolt Latin Modern Math WOFF2 betűtípussal és igény szerinti beszúró eszközzel.

## Használat

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Az @font-face és a tördelési stílusok igény szerinti böngésző-oldali beszúrása
mathFontEnsure()

// Statikus webhely-generálás (SSG) esetén a fejléc-címkéket csak a képleteket tartalmazó oldalakon szúrjuk be
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Jellemzők

- A lexikális elemzés és az AST-kompiláció natív `<math>`, `semantics` és `<annotation encoding="application/x-tex">` elemeket eredményez
- Támogatja a fel- és alindexeket, törtöket, gyököket, mátrixokat, a `cases` és `align` környezeteket, a görög betűket és a differenciál- illetve integrálszámítási operátorokat
- Önállóan tárolt `font/math.woff2` (Latin Modern Math), amely az `ui/markdown` segítségével igény szerinti dinamikusan töltődik be; a képleteket nem tartalmazó oldalakon nulla betűtípus- és szkript-terhelés
