# math veguherînerê sivik ê LaTeX bo MathML-ê xwemalî û barkirina tîpan li gorî pêdiviyê

Analîzkerekî formulên matematîkî yên LaTeX û kompîlerekî MathML-ê xwemalî, bi tenê JS û bêyî pêkhateyên derveyî; tîpên Latin Modern Math WOFF2 yên xwemalî û amûra têxistina li gorî pêdiviyê di nav xwe de dihewîne.

## Awayê bikaranînê

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Li aliyê xerîdar, @font-face û şêwazên rêzkirinê li gorî pêdiviyê têxin
mathFontEnsure()

// Di çêkirina malperên statîk (SSG) de, tenê di rûpelên ku formûl dihewînin de etîketên serê rûpelê têxin
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Taybetmendî

- Derxistina kompîlasyona leksîkî û AST-ê bi `<math>`, `semantics` û `<annotation encoding="application/x-tex">` yên xwemalî
- Piştgirî ji bo nîşaneyên jorîn û jêrîn, kesr, kok, matrîs, `cases`, `align`, tîpên Yewnanî û operatorên hesabkirina diferansiyel û integral
- `font/math.woff2` ya xwemalî (Latin Modern Math), bi `ui/markdown` re bi awayekî dînamîk li gorî pêdiviyê tê barkirin; rûpelên bê formûl tu lêçûna tîp û skriptê nînin
