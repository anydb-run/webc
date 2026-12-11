# math: trosi LaTeX ysgafn i MathML brodorol a llwytho ffontiau ar alw

Dadansoddwr fformiwlâu mathemategol LaTeX a chyfieithydd MathML brodorol, wedi'i wireddu mewn JS pur heb ddim dibyniaethau, gyda ffont Latin Modern Math WOFF2 hunan-ostyngedig a phroseswr chwistrellu ar alw wedi'u ymgorffori.

## Defnydd

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Chwistrellu @font-face a steiliau teipio ar alw ar y cleient
mathFontEnsure()

// Wrth gynhyrchu gwefannau statig (SSG), chwistrellir tagiau pen yn unig i dudalennau sy'n cynnwys fformiwlâu
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Nodweddion

- Mae cyfieithiad lecsigol ac AST yn allforio `<math>`, `semantics` a `<annotation encoding="application/x-tex">` brodorol
- Yn cefnogi uwch- ac isysgrifau, ffracsiynau, gwreiddiau, matricsau, `cases`, `align`, llythrennau Groegaidd a gweithredyddion cyfrandeg
- `font/math.woff2` hunan-ostyngedig (Latin Modern Math), yn llwytho'n ddeinamig ar alw gyda `ui/markdown`; dim cost ffont na sgript ar dudalennau heb fformiwlâu
