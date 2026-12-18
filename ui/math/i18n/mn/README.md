# math – хөнгөн LaTeX-ийг төрөлхийн MathML болгон хөрвүүлэх ба шаардлагаар шрифт ачаалал

Ямар ч хамааралгүй, цэвэр JS-ээр хэрэгжсэн LaTeX математик томьёо задлан шинжилгээ ба төрөлхийн MathML хөрвүүлэгч. Дотроо өөрөө хостлогддог Latin Modern Math WOFF2 шрифт болон шаардлагаар хийлгэн оруулах хэрэгслийг агуулна.

## Хэрэглээ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Харилцагчийн талд @font-face болон хэв маягийн стилийг шаардлагаар хийлгэн оруулна
mathFontEnsure()

// Статик сайта үүсгэх (SSG) зөвхөн томьёо агуулсан хуудасны толгойд тэмдэглэгээг хийлгэн оруулна
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Онцлог

- Лексик ба AST хөрвүүлэлтээр төрөлхийн `<math>`, `semantics` болон `<annotation encoding="application/x-tex">` гаргана
- Дээд-доод индекс, бутархай, язгуур, матриц, `cases`, `align`, грек үсэг, калкулыг операторыг дэмжинэ
- `font/math.woff2`-ыг (Latin Modern Math) өөрөө хостолж, `ui/markdown`-тай хослуулан шаардлагаар динамик ачаална. Томьёо агуулаагүй хуудас шрифт болон скриптийн ямар ч зардал гаргахгүй
