# math – lett LaTeX-konvertering til nativ MathML og behovsbasert skriftinnlasting

LaTeX-parser og kompilator for nativ MathML for matematiske formlar, implementert i rein JS utan avhengigheiter, med innebygd sjølvhosta Latin Modern Math WOFF2-skrift og verktøy for behovsbasert innsetting.

## Bruk

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Set inn @font-face og typografistilar på klienten ved behov
mathFontEnsure()

// Ved generering av statiske nettstader (SSG) blir head-taggar berre sette inn på sider med formlar
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Funksjonar

- Leksikalsk analyse og AST-kompilering produserer nativ `<math>`, `semantics` og `<annotation encoding="application/x-tex">`
- Støttar heva og senka indeksar, brøkar, røter, matriser, `cases`, `align`, greske bokstavar og operatorar innan differensial- og integralrekning
- Sjølvhosta `font/math.woff2` (Latin Modern Math), lasta dynamisk ved behov saman med `ui/markdown`, med null font- og skriptoverhead på sider utan formlar
