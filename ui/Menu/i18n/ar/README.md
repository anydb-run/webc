# قائمة التنقّل الجانبيّة بالزجاج المعتّق المثبّتة في الأعلى

لوحة تنقل علقية جانبية من الزجاج السائل السلس (بدون ظلال خارجية)، ترتبط بسلاسة بشريط التنقل العلوي وتُحدِّد ارتفاع منطقة العرض عند طيه/إظهاره عبر `var(--nav-top, 68px)`، وتضم خطًا فاصلًا للعناوين، وتدرجًا متعدد المستويات (`.L3`)، وشريطًا أزرقًا إرشاديًا على اليسار للحالة الحالية، كما تدعم العرض الديناميكي عبر CSR والترطيب التدريجي عبر SSG.

## أمثلة الاستخدام

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'الوثائق',
  [
    ['البدء السريع', '#start', true],
    ['هيكل الدليل', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// ترطيب تدريجي لعرض DOM الثابت
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## المعلمات والمصدّرات

- المصدّر الافتراضي `Menu(dom, title, item_li, onPick)`: عناصر القائمة على شكل `[label, href, active, level]`، ويُرجع `{ setItems, setActive, setTitle, unmount }`
- المصدّر المسمّى `menuHydrate(root, onPick)`: يتولّى مباشرةً عقدة `.Menu` المُعدّة سلفًا، ويُرجع `[setActive, unmount]`
