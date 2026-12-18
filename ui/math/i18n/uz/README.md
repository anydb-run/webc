# math — LaTeX ni yengil tarzda native MathML ga aylantirish va zarur bo'lganda shrift yuklash

Hech qanday bog'liqlik talab qilmaydigan, sof JS asosida ishlaydigan LaTeX matematik formulalarini tahlil qilish va native MathML ga kompilyatsiya qilish vositasi; ichiga o'rnatilgan o'z-o'zini joylashtiradigan Latin Modern Math WOFF2 shrifti hamda zarur bo'lganda kiritish vositasi.

## Ishlatish

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Mijoz tomonda @font-face va tasrif uslublarini zarur bo'lganda kiritish
mathFontEnsure()

// Statik sayt yaratishda (SSG) bosh qism belgilarini faqat formulali sahifalarga kiritadi
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Xususiyatlar

- Leksik tahlil va AST kompilyatsiyasi native `<math>`, `semantics` hamda `<annotation encoding="application/x-tex">` chiqaradi
- Ost-va ustki indekslar, kasrlar, ildizlar, matritsalar, `cases`, `align`, yunon harflari va integral operatorlarni qo'llab-quvvatlaydi
- O'z-o'zini joylashtiradigan `font/math.woff2` (Latin Modern Math); `ui/markdown` bilan birgalikda zarur bo'lganda dinamik yuklanadi, formulasi bo'lmagan sahifalarda shrift va skript xarajatlari nol
