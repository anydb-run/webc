# math легке перетворення LaTeX на нативний MathML і завантаження шрифтів за потреби

Компілятор для аналізу математичних формул LaTeX і перетворення на нативний MathML, реалізований суто на JS без залежностей; вбудовано самостійно розміщений шрифт Latin Modern Math у форматі WOFF2 та інструмент для динамічного підключення за потреби.

## Використання

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Динамічне підключення @font-face та стилів верстки на стороні клієнта за потреби
mathFontEnsure()

// Під час генерації статичних сайтів (SSG) теги у заголовку підключаються лише на сторінках із формулами
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Можливості

- Лексичний аналіз і компіляція AST генерують нативні `<math>`, `semantics` та `<annotation encoding="application/x-tex">`
- Підтримує супер- і субскрипти, дроби, корені, матриці, `cases`, `align`, грецькі літери та оператори математичного аналізу
- Самостійно розміщений шрифт `font/math.woff2` (Latin Modern Math) разом із `ui/markdown` динамічно завантажується за потреби; на сторінках без формул нульові витрати на шрифти та скрипти
