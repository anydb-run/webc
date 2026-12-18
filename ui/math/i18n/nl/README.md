# math – lichtgewicht LaTeX-naar-native-MathML-converter met lettertype-lading op aanvraag

Dependency-vrije, puur JS-implementatie voor het parsen van LaTeX-wiskundige formules en compileren naar native MathML, met ingebouwde zelf-gehoste Latin Modern Math WOFF2-lettertypes en een injectietool op aanvraag.

## Gebruik

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injectie van @font-face en opmaakstijlen op aanvraag aan de clientkant
mathFontEnsure()

// Statische sitegeneratie (SSG) injecteert head-tags alleen op pagina's met formules
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Kenmerken

- Lexicale analyse en AST-compilatie geven native `<math>`, `semantics` en `<annotation encoding="application/x-tex">`
- Ondersteunt exponenten en subscripten, breuken, wortels, matrices, `cases`, `align`, Griekse letters en calculus-operatoren
- Zelf-gehoste `font/math.woff2` (Latin Modern Math), dynamisch geladen op aanvraag via `ui/markdown`; pagina's zonder formules kennen geen lettertype- of scriptoverhead
