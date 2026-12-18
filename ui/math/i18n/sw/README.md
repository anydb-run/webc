# math: Kigeuzi kidogo cha LaTeX hadi MathML asili na kupakia fonti kadiri inavyohitajika

Bila utegemezi wowote, kimepangiwa kwa JS tupu: chanzuzi cha fomula za hisabati za LaTeX na kikompaila cha MathML asili, kikiwa na fonti za Latin Modern Math WOFF2 zilizojuishwa pamoja na zana za kuziweka kadiri inavyohitajika.

## Matumizi

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Kwenye mteja, weka @font-face na mitindo ya upangaji kadiri inavyohitajika
mathFontEnsure()

// Katika ukuzaji wa tovuti tuli (SSG), weka lebo za kichwa tu kwenye kurasa zenye fomula
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Sifa

- Uchanganuzi wa kimantiki na uwasilishaji wa AST hutoa `<math>`, `semantics` na `<annotation encoding="application/x-tex">` asili
- Husaidia alama za juu na chini, sehemu, mizizi, matriki, `cases`, `align`, herufi za Kigiriki na opereta za calculus
- Fonti `font/math.woff2` (Latin Modern Math) iliyojuishwa pamoja; pamoja na `ui/markdown`, inapakia dinamikali kadiri inavyohitajika, na kurasa zisizo na fomula hazina gharama yoyote ya fonti au skripti
