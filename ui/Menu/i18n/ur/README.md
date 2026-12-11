# چھت سے چپکنے والا ماتا شیشہ سائیڈ بار نیویگیشن مینیو

بے درز مائع شیشے والی چھت اور جانبی نیویگیشن پینل (بغیر بیرونی سایے کے)، `var(--nav-top, 68px)` کے ذریعے اوپری نیویگیشن بار کے ساتھ سہل انداز میں چھپتا/ظاہر ہوتا ہے، اس کی پوزیشن طے کرتا ہے اور نظر آنے والے حصے کی اونچائی محدود رکھتا ہے۔ اس میں سرخی کے لیے تقسیمی لکیر، کثیر سطحی انڈینٹیشن (`L3`) اور موجودہ حالت کے لیے بائیں جانب نیلا اشاریہ پٹی شامل ہے؛ یہ CSR ڈائنامک رینڈرنگ اور SSG تدریجی ہائیڈریشن دونوں کی حمایت کرتا ہے۔

## استعمال کی مثال

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'دستاویزات',
  [
    ['جلدی شروع کریں', '#start', true],
    ['ڈائریکٹری ساخت', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// تدریجی ہائیڈریشن اسٹیٹک رینڈرڈ DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## پیرامیٹرز اور ایکسپورٹس

- ڈیفالٹ ایکسپورٹ `Menu(dom, title, item_li, onPick)`: آئٹم کی ساخت `[label, href, active, level]` ہے، واپسی `{ setItems, setActive, setTitle, unmount }`
- نامزد ایکسپورٹ `menuHydrate(root, onPick)`: پہلے سے رینڈر شدہ `.Menu` نوڈ کو براہِ راست سنبھالتا ہے، واپسی `[setActive, unmount]`
