# math: tionndadh LaTeX aotrom gu MathML dùthchasach is luchdachadh clò a rèir feuma

Co-dhèantaiche a tha a' mìneachadh foirmlean matamataigeach LaTeX agus a' cruthachadh MathML dùthchasach, air a chur an gnìomh ann an JS fìor-ghlan gun eisimeileachdan; tha clò Latin Modern Math WOFF2 air a chur ann fhèin agus innealan-inntrigidh a rèir feuma na bhroinn.

## Cleachdadh

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Inntrigeadh @font-face agus stoidhlichean clò-bhualaidh a rèir feuma air an neach-dèiligidh
mathFontEnsure()

// Aig àireamhachd làraich stataig (SSG), thèid tagannan ceannairr a chur a-steach air duilleagan aig a bheil foirmlean a-mhàin
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Feartan

- Tha co-dhìoladh leacsaigeach is AST a' toirt a-mach `<math>`, `semantics` is `<annotation encoding="application/x-tex">` dùthchasach
- Tha taic ann airson àrd- agus ìosal-sgrìobhainnean, co-mheasan, freumhan, maitrisichean, `cases`, `align`, litrichean Grèigeach is gnìomhaichean calculus
- `font/math.woff2` (Latin Modern Math) air a chur ann fhèin, air a luchdachadh gu dinimigeach a rèir feuma còmhla ri `ui/markdown`; chan eil cosgais clò no sgriopt sam bith ann air duilleagan gun fhoirmlean
