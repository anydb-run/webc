# math Letvægts LaTeX-til-MathML-konvertering og dynamisk indlæsning af skrifttyper

LaTeX-matematikparser og compiler til indfødt MathML implementeret i ren JS uden eksterne afhængigheder, med indbygget selvhostet Latin Modern Math WOFF2-skrifttype samt værktøj til dynamisk indlæsning.

## Brug

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Dynamisk indlæsning af @font-face og typografiske stilregler på klientsiden
mathFontEnsure()

// Ved statisk sitegenerering (SSG) indsættes head-taggen kun på sider med matematiske formler
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funktioner

- Lexikal analyse og AST-kompilering genererer indfødt `<math>`, `semantics` og `<annotation encoding="application/x-tex">`
- Understøtter super- og subskription, brøker, rødder, matricer, `cases`, `align`, græske bogstaver og operatorer fra matematisk analyse
- Selvhostet `font/math.woff2` (Latin Modern Math) dynamisk indlæst i kombination med `ui/markdown`. Sider uden formler medfører nul overhead fra skrifttyper og scripts.
