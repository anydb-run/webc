# math: табдили сабук LaTeX ба MathML-и аслӣ ва боркунии шрифтҳо дар ҳоҷат

Таҳлилгар ва компилятори аслӣ барои формулаҳои математикавии LaTeX, бе вобастагӣ ва бо JS тоза иҷро мешавад; шрифти худмеҳмони Latin Modern Math WOFF2 ва абзори воридкунии он дар ҳоҷатро дар бар мегирад.

## Тарзи истифода

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Дар ҷониби корбар @font-face ва услубҳои тарҳрезиро дар ҳоҷат ворид кунед
mathFontEnsure()

// Дар тавлиди статикӣ (SSG) тегҳои сарҳисобро танҳо дар саҳифаҳои дорои формула ворид кунед
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Хусусиятҳо

- Компилятсияи лексикӣ ва AST, ки `<math>`, `semantics` ва `<annotation encoding="application/x-tex">`-и аслии бар меорад
- Нишонҳои болоиву поёнӣ, касрҳо, решаҳо, матритсаҳо, `cases`, `align`, ҳарфҳои юнонӣ ва операторҳои ҳисоби инфиродӣ
- Шрифти худмеҳмони `font/math.woff2` (Latin Modern Math), ки ҳамроҳи `ui/markdown` бо тарзи динамикӣ дар ҳоҷат бор карда мешавад; саҳифаҳои бе формула ҳеҷ хароҷоти шрифту скрипт надоранд
