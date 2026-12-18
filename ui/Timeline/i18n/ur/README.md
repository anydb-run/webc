# سالانہ گروپڈ ڈیٹ کارڈ ٹائم لائن نیویگیشن

بلاگ آرٹیکلز کی فہرست اور ورژن لاگ کے لیے سال کے لحاظ سے گروپ کی گئی تاریخ کارڈ فہرست؛ ڈیسک ٹاپ پر یہ اسکرول پر اوپر چمٹنے والی سائیڈ بار کی شکل میں دکھائی دیتی ہے، جبکہ تنگ اسکرینز (`<= 860px`) پر صفحے کی چوڑائی کے مطابق ایک عام فہرست میں تبدیل ہو جاتی ہے، اور CSR رینڈرنگ کے ساتھ ساتھ SSG اسٹیٹک ہائیڈریشن کو بھی سپورٹ کرتی ہے۔

## استعمال کی مثال

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'بلاگ',
  [['2026', [['انجن ریلیز', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// تدریجی ہائیڈریشن کے ذریعے اسٹیٹک DOM (ٹیگ ڈراپ ڈاؤن فلٹر کو ماؤنٹ کرنا)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## پیرامیٹرز اور ایکسپورٹس

- ڈیفالٹ ایکسپورٹ `Timeline(dom, title, group_li, onPick, extraRender)`: واپسی `{ setGroups, setActive, setTitle, unmount }`
- نامزد ایکسپورٹ `timelineHydrate(root)`: SSR کے ذریعے براہِ راست تیار شدہ `.TagFilter` ڈراپ ڈاؤن کو `ui/TagFilter` میں ہائیڈریٹ کرتا ہے؛ کارڈ کے `data-tag` کے مطابق عدم مطابقت والے کارڈز اور خالی سالوں کو چھپاتا ہے، اور ایک اَن ماؤنٹ فنکشن واپس کرتا ہے۔
