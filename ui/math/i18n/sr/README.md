# math: лака конверзија LaTeX-а у нативни MathML и учитавање фонтова по потреби

Компијер за парсирање LaTeX формула и генерисање нативног MathML-а, реализован искључиво у JS-у без зависности. Уграђени су самостално хостовани WOFF2 фонтови Latin Modern Math и алат за њихово учитавање по потреби.

## Употреба

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// На клијенту динамички учитати @font-face и стилове за рендеровање
mathFontEnsure()

// При генерисању статичких сајтова (SSG) убацити ознаке у заглавље само на страницама које садрже формуле
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Карактеристике

- Лексичко парсирање и AST компилација генеришу нативне `<math>`, `semantics` и `<annotation encoding="application/x-tex">`
- Подржава индексе и експоненте, фракције, корене, матрице, `cases`, `align`, грчка слова и операторе из математичке анализе
- Самостално хостовани `font/math.woff2` (Latin Modern Math), који се уз `ui/markdown` динамички учитава по потреби; странице без формула немају никакво оптерећење од фонтова и скрипти
