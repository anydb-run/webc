# اعتراض روابط الموقع دون تحديث الصفحة وفتح الروابط الخارجية في نافذة جديدة

أداة JavaScript خالصة لتصنيف الروابط واعتراض النقرات في المتصفح. تُستلم روابط HTML من نفس النطاق عبر التوجيه أو PJAX دون تحديث الصفحة، وتُفتح الروابط الخارجية تلقائيًا في نافذة جديدة (تنطبق على الويب فقط).

## أمثلة الاستخدام

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## واجهات التصدير

- `selfLink(a, e, skip_li)`: تمنع روابط HTML من نفس النطاق الانتقال الافتراضي وتُرجع `[url, same_doc, hash]` (أما الروابط الخارجية فتُستكمل تلقائيًا بـ `target="_blank"` و`rel="noopener noreferrer"` وتُرجع `null`)
- `linkBind(root, onNav, skip_li)`: تتوسط حدث `click` على الحاوية، توقيع دالة الاستدعاء `(url, same_doc, hash, link)`، تُرجع دالة إلغاء الاشتراك
- `DEFAULT_SKIP_LI`: قائمة بادئات الموارد الثابتة المُتجاهَلة افتراضيًا (`/static/`، `/ls/`، `/font/`، إلخ)
