# math – lett LaTeX-omforming til nativ MathML og skriftlastning ved behov

Nullavhengig, ren-JS-implementasjon av en parser for LaTeX-matematiske formler og en nativ MathML-kompiler, med innebygd selvhostet Latin Modern Math WOFF2-skrift og verktøy for injisering ved behov.

## Bruk

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injiser @font-face og typografistiler dynamisk på klienten ved behov
mathFontEnsure()

// Ved statisk sidegenerering (SSG) injiseres head-taggen kun på sider som inneholder formler
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funksjoner

- Lexing og AST-kompilering gir ut nativ `<math>`, `semantics` og `<annotation encoding="application/x-tex">`
- Støtter super- og subindisering, brøker, røtter, matriser, `cases`, `align`, greske bokstaver og kalkyloperatorer
- Selvhostet `font/math.woff2` (Latin Modern Math), dynamisk lastet ved behov sammen med `ui/markdown`; sider uten formler har null skrift- og skriptkostnad
