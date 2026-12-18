# تتبع تمييز نقاط الارتساء أثناء التمرير

مستمع تمرير خفيف الوزن مكتوب بلغة JS البحتة، يحسب في الوقت الفعلي فهرس العنوان الذي وصلت إليه القراءة حاليًا داخل نافذة العرض أو حاوية التمرير، ليتم تمييز فهرس الشريط الجانبي تلقائيًا؛ كما يوفر أداة المسح التلقائي للعناوين `spyScan`.

## مثال على الاستخدام

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## المعاملات وعمليات التصدير

- التصدير الافتراضي `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: تكون `target_li` مصفوفة ثابتة من العناصر، وتراقب أحداث التمرير في `scroll_view`، وعند تغير فهرس العنصر المُطابق تُستدعى `onActive(idx, el)`، وتُرجع دالة التنظيف `unmount()`
- التصدير المسمى `spyScan(container, sel = 'h2[id], h3[id]')`: يفحص عناصر العناوين التي تحمل `id` داخل الحاوية، ويعيد `[[id, text, level, el], ...]`
