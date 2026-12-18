# math: LaTeX éadrom a thiontú go MathML dúchasach agus clónna a luchtú de réir mar is gá

Anailítear do fhoirmlí matamaitice LaTeX agus comhthéacsóir MathML dúchasach, curtha i gcrích i nJS glan gan aon spleáchas; tá clón Latin Modern Math WOFF2 féin-óstaithe agus uirlisí instealltigh de réir mar is gá ionsuite.

## Úsáid

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Instealladh @font-face agus stíleanna leaganaithe ar an gcliant de réir mar is gá
mathFontEnsure()

// I gcás giniúint shuíomhanna statacha (SSG), ní instealaítear leideanna ceann ach ar leathanaigh ina bhfuil foirmlí
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Gnéithe

- Tiontaíonn an léacsú agus an tAST as `<math>`, `semantics` agus `<annotation encoding="application/x-tex">` dúchasacha
- Tacaíonn sé le hardscribhinní agus íoscríbhinní, codáin, fréamhacha, maitríseanna, `cases`, `align`, litreacha Gréagacha agus oibreoirí difreálacha
- Clón féin-óstaithe `font/math.woff2` (Latin Modern Math), le `ui/markdown` é a luchtú go dinimiciúil de réir mar is gá; ní bhíonn aon chostas cló ná scripte ar leathanaigh nach bhfuil foirmlí iontu
