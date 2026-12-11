# math лек LaTeX компилатор към нативен MathML и зареждане на шрифтове при необходимост

Компилатор за LaTeX математически формули с нативен MathML, реализиран изцяло в JS без зависимости. Вграден е самохостинг WOFF2 шрифт Latin Modern Math и инструмент за зареждане при необходимост.

## Начин на употреба

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// При клиентско зареждане се добавят @font-face и стилове за рендериране при необходимост
mathFontEnsure()

// При статична генерация на сайтове (SSG) теговете се добавят в заглавката само на страниците с формули
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Характеристики

- Лексикалното компилиране и AST генерират нативни `<math>`, `semantics` и `<annotation encoding="application/x-tex">`
- Поддържа горни и долни индекси, дроби, корени, матрици, `cases`, `align`, гръцки букви и оператори от математическия анализ
- Самостоятелно хостван `font/math.woff2` (Latin Modern Math), който се зарежда динамично при необходимост чрез `ui/markdown`; страниците без формули нямат разходи за шрифтове и скриптове
