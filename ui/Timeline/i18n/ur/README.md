# سالانہ گروپڈ ڈیٹ کارڈ ٹائم لائن نیویگیشن

بلاگ آرٹیکلز کی فہرست اور ورژن لاگ کے لیے اسٹکی سالانہ ٹائم لائن نیویگیشن، ڈیسک ٹاپ پر بغیر بیرونی سایہ والے لکویڈ گلاس کارڈز اور `3px double` سلیکشن فریم کے ساتھ پیش ہوتی ہے، موبائل پر (`<= 860px`) یہ خودکار طور پر افقی اسٹک سلاٹ میں سمٹ جاتی ہے اور `Side` فول آرکائیو ڈراور کے ساتھ آتی ہے، CSR رینڈرنگ اور SSG اسٹیٹک ہائیڈریشن دونوں سپورٹ کرتی ہے۔

## استعمال کی مثال

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'بلاگ',
  [['2026', [['انجن ریلیز', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// تدریجی ہائیڈریشن اسٹیٹک DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## پیرامیٹرز اور ایکسپورٹس

- ڈیفالٹ ایکسپورٹ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：یہ `{ setGroups, setActive, setTitle, unmount }` واپس کرتا ہے
- نامزد ایکسپورٹ `timelineHydrate(root, pop_dom, onPick)`：موبائل پر نمایاں کارڈ کو مرکز میں رکھتا ہے اور ٹرگر بٹن پر آرکائیو ڈراور منسلک کرتا ہے، اَن ماؤنٹ فنکشن واپس کرتا ہے
