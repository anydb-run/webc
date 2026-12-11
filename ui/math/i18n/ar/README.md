# math: تحويل خفيف من LaTeX إلى MathML أصلي مع تحميل الخطوط عند الطلب

محلّل لمعادلات LaTeX الرياضية ومترجم إلى MathML أصلي، مُنفَّذ بالكامل بلغة JavaScript دون أي تبعيات، ويضم خط Latin Modern Math WOFF2 المستضاف ذاتيًا وأداة حقنه عند الطلب.

## الاستخدام

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// حقن @font-face وأنماط التنسيق عند الطلب من جانب العميل
mathFontEnsure()

// في توليد المواقع الثابتة (SSG)، يُحقن وسم الرأس فقط في الصفحات التي تحتوي على معادلات
const head_tags = mathHeadHtml('/font/math.woff2')
```

## الميزات

- يُنتج التحليل المعجمي والتجميع عبر AST علامات `<math>` و`semantics` و`<annotation encoding="application/x-tex">` الأصلية
- يدعم الأسس والرموز السفلية، والكسور، والجذور، والمصفوفات، و`cases`، و`align`، والحروف اليونانية، ومؤثرات حساب التفاضل والتكامل
- خط `font/math.woff2` المستضاف ذاتيًا (Latin Modern Math)، مع التحميل الديناميكي عند الطلب عبر `ui/markdown`؛ ولا يُضاف أي عبء خط أو سكريبت للصفحات الخالية من المعادلات
