# math ڕەشتیکردنی سووکی LaTeX بۆ MathMLی ڕەسەن و بارکردنی فۆنت بەپێی پێویستی

شیکەرەوەی فۆرمولەی ریازیی LaTeX و کۆمپایلەری MathMLی ڕەسەن، بە JSی خاڵکی و بێ وابەستەیی، لەخۆدەگرێت فۆنتی Latin Modern Math WOFF2ی خۆ-هاوستکراو و ئامرازەکانی تۆمارکردنی بەپێی پێویستی.

## شێوازی بەکارهێنان

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// لە لایەنی کڕیارەوە @font-face و ستایلی ڕیزبەندی بەپێی پێویستی تۆمار بکە
mathFontEnsure()

// لە دروستکردنی ماڵپەڕی جێگیر (SSG)دا، تەنها لەو پەڕانەی فۆرمولیان تێدایە تێگەیشتنەکانی سەرەوە تۆمار بکە
const head_tags = mathHeadHtml('/font/math.woff2')
```

## تایبەتمەندییەکان

- کۆمپایلکردنی لێکۆڵینەوەی وشەیی و AST بۆ دەرکردنی `<math>`، `semantics` و `<annotation encoding="application/x-tex">`ی ڕەسەن
- پشتگیری لە نیشانەی سەرەوە و خوارەوە، کەرت، ڕەگی ریاز، ماتریس، `cases`، `align`، پیتە یۆنانییەکان و ئۆپەراتەرەکانی کالیبرۆسیۆن
- `font/math.woff2`ی خۆ-هاوستکراو (Latin Modern Math)، لەگەڵ `ui/markdown` بە شێوەی دینامیک و بەپێی پێویستی بار دەکرێت؛ پەڕەکانی بێ فۆرمول هیچ خەرجییەک بۆ فۆنت و سکریپت نییە
