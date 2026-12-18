# math LaTeX arina jatorrizko MathMLera bihurtzeko eta behar adina letra-tipo kargatzea

Dependentziarik gabeko, JS hutsezko LaTeX matematikaren formulak aztertuko eta jatorrizko MathML konpilatzailea; barne auto-ostaltutako Latin Modern Math WOFF2 letra-tipoa eta behar adina txertatzeko tresna ditu.

## Erabilera

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Bezeroan behar adina @font-face eta diseinu-estiloak txertatu
mathFontEnsure()

// Gune estatikoak sortzean (SSG), formula duten orrialdeetan bakarrik txertatu buruko etiketak
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Ezaugarriak

- Lexikoa eta AST konpilatuz jatorrizko `<math>`, `semantics` eta `<annotation encoding="application/x-tex">` ateratzen ditu
- Goiko eta beheko indizeak, frakzioak, erroak, matrizeak, `cases`, `align`, grezierazko letreak eta kalkulu-operadoreak onartzen ditu
- Auto-ostaltutako `font/math.woff2` (Latin Modern Math), `ui/markdown`-ekin batera behar adina dinamikoki kargatzen da; formula gabeko orrialdeetan ez du letra-tipoen edo scripten gainik
