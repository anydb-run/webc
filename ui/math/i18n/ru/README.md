# math: лёгкий конвертер LaTeX в нативный MathML с загрузкой шрифтов по требованию

Компилятор формул LaTeX в нативный MathML на чистом JS без зависимостей. Включает самохостинговые шрифты Latin Modern Math в формате WOFF2 и инструмент для их загрузки по требованию.

## Использование

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Динамическая вставка @font-face и стилей вёрстки на стороне клиента
mathFontEnsure()

// При статической генерации сайта (SSG) тэги вставляются в заголовок только на страницах с формулами
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Возможности

- Лексический анализ и компиляция AST в нативные элементы `<math>`, `semantics` и `<annotation encoding="application/x-tex">`
- Поддержка верхних и нижних индексов, дробей, корней, матриц, `cases`, `align`, греческих букв и операторов математического анализа
- Самохостинг `font/math.woff2` (Latin Modern Math) с динамической загрузкой по требованию через `ui/markdown`; страницы без формул не несут накладных расходов на шрифты и скрипты
