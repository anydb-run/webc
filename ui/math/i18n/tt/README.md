# math җиңел LaTeX-ны натив MathML-га әверелдерү һәм ихтыяҗ буенча шрифт йөкләү

Бәйлелекләрсез, саф JS аша гамәлгә ашырылган LaTeX математик формулаларын анализлау һәм натив MathML компиляторы; эчендә Latin Modern Math WOFF2 шрифтын үз-үзен хостлау һәм ихтыяҗ буенча инъекцияләү коралы бар.

## Куллану

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Клиент ягында @font-face һәм форматлау стилен ихтыяҗ буенча инъекцияләү
mathFontEnsure()

// Статик сайтларны генерацияләүдә (SSG) баш теглары формулалар булган битләрдә генә инъекцияләнә
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Үзенчәлекләр

- Лексик анализ һәм AST аша натив `<math>`, `semantics` һәм `<annotation encoding="application/x-tex">` элементларын чыгару
- Өске-асты индексларны, бүлешүләрне, тамырларны, матрицаларны, `cases`, `align`, грек хәрефләрен һәм математик анализ операторларын хуплый
- Үз-үзен хостлаучы `font/math.woff2` (Latin Modern Math), `ui/markdown` белән бергә ихтыяҗ буенча динамик йөкләнә; формулалар булмаган битләрдә шрифт һәм скрипт чыгымнары юк
