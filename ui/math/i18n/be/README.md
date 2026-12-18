# math: лёгкі пераўтваральнік LaTeX у натывны MathML і загрузка шрыфтоў паводле запатрабавання

Без залежнасцей, на чыстым JS: аналіз матэматычных формул LaTeX і кампілятар у натывны MathML, з убудаваным хоставаным шрыфтам Latin Modern Math у фармаце WOFF2 і інструментам для загрузкі паводле запатрабавання.

## Выкарыстанне

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// На кліенце дынамічна загружаюцца @font-face і стылі версткі паводле запатрабавання
mathFontEnsure()

// Пры генерацыі статычных сайтаў (SSG) тэгі ў загалоўку загружаюцца толькі на старонках з формуламі
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Асаблівасці

- Лексічны аналіз і кампіляцыя AST выдаюць натывныя `<math>`, `semantics` і `<annotation encoding="application/x-tex">`
- Падтрымліваюцца індексы і паказчыкі, дробы, карані, матрыцы, `cases`, `align`, грэчаскія літары і аператары матэматычнага аналізу
- Хоставаны шрыфт `font/math.woff2` (Latin Modern Math) дынамічна загружаецца паводле запатрабавання разам з `ui/markdown`; на старонках без формул выдаткі на шрыфты і сцэнары адсутнічаюць
