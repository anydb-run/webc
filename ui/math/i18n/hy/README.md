# math Թեթև LaTeX-ի փոխակերպում՝ բնիկ MathML և ըստ պահանջի տառատեսակների բեռնում

Զրոյական կախվածություններով, զուտ JS-ով իրականացված LaTeX-ի մաթեմատիկական բանաձևերի վերլուծիչ և բնիկ MathML-ի կոմպիլյատոր՝ ներկառուցված ինքնահոստինգվող Latin Modern Math WOFF2 տառատեսակով և ըստ պահանջի ներարկման գործիքով։

## Օգտագործում

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Կլիենտի կողմում ըստ պահանջի ներարկեք @font-face-ն և տեղադրման ոճերը
mathFontEnsure()

// Ստատիկ կայքերի գեներացման (SSG) դեպքում գլխավոր պիտակները ներարկվում են միայն բանաձևեր պարունակող էջերում
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Հատկանիշներ

- Լեքսիկական վերլուծությունն ու AST-ը կոմպիլյացվում են՝ արտադրելով բնիկ `<math>`, `semantics` և `<annotation encoding="application/x-tex">`
- Աջակցում է վերին ու ստորին ինդեքսներին, կոտորակներին, արմատներին, մատրիցներին, `cases`-ին, `align`-ին, հունական տառերին և անորոշ ինտեգրալի և ածանցյալի օպերատորներին
- Ինքնահոստինգվող `font/math.woff2` (Latin Modern Math)՝ `ui/markdown`-ի հետ համատեղ ըստ պահանջի դինամիկորեն բեռնվում է. բանաձևեր չպարունակող էջերում տառատեսակի և սկրիպտի ծախսը զրո է
