# محلل Markdown بآلة حالات خالية من التعابير النمطية

محلل Markdown ومُجمِّع HTML للـ CommonMark / GFM / Frontmatter / Math مُنفَّذ بآلة حالات بـ JS خالص، حيث يعتمد الكود الأساسي للتحليل على صفر تعابير نمطية، مع مرشِّح أمان HTML متجانس مدمج واستيراد ديناميكي لـ `ui/math` حسب الحاجة لعرض المعادلات.

## الاستخدام

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` و`toHtml(md_text, opt)` يتشاركان خيارات التصيير نفسها. يُنشئ كلُّ استدعاءٍ لـ `mdOptions()` مثيلاً مستقلاً.

- تتحكم `setBreaks` و`setStripH1` و`setHeadingIds` و`setExtBlank` على التوالي في كسر الأسطر، وإزالة عناوين المستوى الأول، وإنشاء معرّفات للعناوين، وفتح الروابط الخارجية في نافذةٍ جديدة.
- تتيح `setPrefix(href_prefix, src_prefix = '')` تعيين بادئة للروابط وبادئة للموارد دفعةً واحدة؛ فإذا كانت بادئة الموارد فارغة، تُستخدَم بادئة الروابط بدلاً منها.
- تتيح `setHrefResolve(resolve)` تعيين دالة مخصَّصة لتحليل الروابط، بصيغة `resolve(raw, is_img)`، حيث يميّز `is_img` بين عناوين الصور. إذا أرجعت الدالة سلسلةً غير فارغة، تُستخدَم بأولوية؛ وإذا أرجعت قيمةً فارغة، يُرجَع إلى تجميع البادئة.
- تتيح `setMathRender(render)` حقن دالة لتصيير المعادلات، بصيغة `render(tex, display)`، حيث تُصيَّر المعادلة كمعادلة بلوكية عندما يكون `display` صحيحاً. وعند حذفها، تُرجع صيغة MathML الافتراضية.
- تتيح `setMathFont(url)` تحديد ورقة أنماط الخطوط التي تُحمَّل عند التصيير غير المتزامن، بينما تُطفئ السلسلة الفارغة التحميل.
- تُرجع `parse(md_text = '')` شجرة AST بلوكية و`meta` و`has_math`. تُرجع `mdBrief(md_text = '')` مصفوفة `[title, body, meta]`. أما `render(md_text = '', opt?)` و`toHtml(md_text = '', opt?)` فتُرجعان كائناً `{ html, title, desc, toc_li, meta, has_math }`.

## الميزات

- آلة حالات تعتمد على الأحرف فقط وخالية من التعابير النمطية، متوافقة مع المتصفحات وNode وBun
- تدعم Frontmatter (يُعرِّف فقط `tag`، `date`، `author`، `publish`، وكلها اختيارية؛ `tag` يدعم صياغة `#a #b` أو الكتابة كقائمة؛ الصفحات الموسومة بـ `publish: false` تُعرض كمسودة في وضع التطوير وتُتخطى عند البناء للنشر؛ العنوان يُؤخذ من أول H1 فقط)، وجداول GFM، ومربعات المهام، وكتل اقتباس GitHub Alert، وفهرس عناوين TOC
- مرشِّح XSS متجانس قائم على آلة الحالات مدمج (يعترض `javascript:` و`vbscript:` و`data:` غير الخاصة بالصور، إضافةً إلى الوسوم والأحداث الخطرة)
- يميّز تلقائيًا بين الأسعار مثل `$100` والمعادلات المضمَّنة مثل `$E=mc^2$` / `$$...$$`، ويستورد `../math/_.js` ديناميكيًا حسب الحاجة
