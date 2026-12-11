# math лесен претворувач од LaTeX во нативен MathML и вчитување фонтови по потреба

Без зависности, протумачувач на LaTeX математички формули и компилер за нативен MathML реализирани со чист JS, со вградени самохостирани фонтови Latin Modern Math WOFF2 и алатка за вчитување по потреба.

## Употреба

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// На клиентот по потреба се вчитуваат @font-face и типографски стилови
mathFontEnsure()

// При генерирање статички сајтови (SSG), ознаките за главата се вчитуваат само на страниците со формули
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Карактеристики

- Лексичкото и AST-компилирањето генерираат нативни `<math>`, `semantics` и `<annotation encoding="application/x-tex">`
- Поддржува горни и долни индекси, фракции, корени, матрици, `cases`, `align`, грчки букви и оператори за математичка анализа
- Самохостирани `font/math.woff2` (Latin Modern Math), динамички вчитување по потреба заедно со `ui/markdown`; страниците без формули немаат трошоци за фонтови и скрипти
