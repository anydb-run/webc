# تنقّل زمني ببطاقات تاريخية مجمّعة حسب السنة

قائمة بطاقات تاريخية مجمّعة حسب السنة مخصّصة لقائمة مقالات المدونة وسجلات الإصدارات؛ على سطح المكتب تُعرض كشريط جانبي ثابت، وفي الشاشات الضيقة (`<= 860px`) تتحوّل إلى قائمة عادية بعرض الصفحة، مع دعم لعرض CSR والترطيب الساكن في SSG.

## أمثلة الاستخدام

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'مدونة',
  [['2026', [['إصدار المحرك', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ترطيب تدريجي لعناصر DOM الساكنة (تثبيت القائمة المنسدلة الخاصة بالوسوم)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## المعلمات والمصدّرات

- التصدير الافتراضي `Timeline(dom, title, group_li, onPick, extraRender)`: تُرجع `{ setGroups, setActive, setTitle, unmount }`
- التصدير المسمّى `timelineHydrate(root)`: يُترطب القائمة المنسدلة `.TagFilter` المُخرَجة مباشرةً من SSR إلى `ui/TagFilter`، ويُخفي البطاقات غير المتطابقة والفئات السنوية الفارغة بناءً على `data-tag` الخاص بالبطاقة، ويُرجع دالة إلغاء التثبيت.
