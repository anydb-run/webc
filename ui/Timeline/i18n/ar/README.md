# تنقّل زمني ببطاقات تاريخية مجمّعة حسب السنة

تنقّل زمني عام بالمدة يُثبَّت في أعلى الصفحة، مُعدّ لقوائم المقالات وسجلات الإصدارات. على سطح المكتب، تُعرض بطاقات زجاجية سائلة بلا ظلال خارجية مع إطار تحديد من نوع `3px double`؛ بينما على الأجهزة المحمولة (`<= 860px`) يُطوى تلقائيًا إلى مسار أفقي يلتصق بالحافة، مع درج أرشفة شامل من نوع `Side`. يدعم العرض من جانب العميل (CSR) والتمويه الساكن (SSG).

## أمثلة الاستخدام

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'مدونة',
  [['2026', [['إصدار المحرك', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// تمويه تدريجي للـ DOM الساكن
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## المعلمات والمصدّرات

- المصدّر الافتراضي `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` يُرجع `{ setGroups, setActive, setTitle, unmount }`
- المصدّر المسمّى `timelineHydrate(root, pop_dom, onPick)` يُبرز البطاقة المحدّدة في وضع الأجهزة المحمولة ويُثبّت درج الأرشفة على الزرّ المشغِّل، ويُرجع دالة إلغاء التثبيت
