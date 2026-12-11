# محلل Markdown بآلة حالات خالية من التعابير النمطية

محلل Markdown ومُجمِّع HTML للـ CommonMark / GFM / Frontmatter / Math مُنفَّذ بآلة حالات بـ JS خالص، حيث يعتمد الكود الأساسي للتحليل على صفر تعابير نمطية، مع مرشِّح أمان HTML متجانس مدمج واستيراد ديناميكي لـ `ui/math` حسب الحاجة لعرض المعادلات.

## الاستخدام

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// عرض غير متزامن: يُحمَّل ui/math وخطوط WOFF2 ديناميكيًا فقط عند اكتشاف معادلة رياضية
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// تحليل وعرض متزامنان
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## الميزات

- آلة حالات تعتمد على الأحرف فقط وخالية من التعابير النمطية، متوافقة مع المتصفحات وNode وBun
- يدعم Frontmatter، وجداول GFM، ومربعات اختيار المهام، وكتل اقتباس تنبيهات GitHub، وفهرس محتويات بنقاط رباط العناوين
- مرشِّح XSS متجانس قائم على آلة الحالات مدمج (يعترض `javascript:` و`vbscript:` و`data:` غير الخاصة بالصور، إضافةً إلى الوسوم والأحداث الخطرة)
- يميّز تلقائيًا بين الأسعار مثل `$100` والمعادلات المضمَّنة مثل `$E=mc^2$` / `$$...$$`، ويستورد `../math/_.js` ديناميكيًا حسب الحاجة
