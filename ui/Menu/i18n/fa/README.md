# منوی ناوبری نوار کناری چسبان با افکت شیشه‌ی مات

پنل ناوبری سقفی و جانبی با شیشه مایع یکپارچه (بدون سایه بیرونی)، که از طریق `var(--nav-top, 68px)` به‌صورت همزمان با جمع‌شدن/نمایش نوار ناوبری بالایی، به‌صورت روان موقعیت‌یابی می‌شود و ارتفاع ناحیه قابل‌مشاهده را محدود می‌کند؛ دارای خط جداکننده عنوان، تورفتگی چندسطحی (`.L3`) و نوار نشانگر آبی سمت‌چپ برای حالت فعلی است و از رندر پویای CSR و هیدراسیون تدریجی SSG پشتیبانی می‌کند.

## نمونه‌ی استفاده

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'مستندات',
  [
    ['شروع سریع', '#start', true],
    ['ساختار فهرست', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// رندر DOM ایستا با هیدراتاسیون تدریجی
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## پارامترها و خروجی‌ها

- خروجی پیش‌فرض `Menu(dom, title, item_li, onPick)`: هر ورودی به صورت `[label, href, active, level]` است و `{ setItems, setActive, setTitle, unmount }` برمی‌گرداند
- خروجی نام‌دار `menuHydrate(root, onPick)`: مستقیماً گره‌ی پیش‌رندر `.Menu` را برمی‌دارد و `[setActive, unmount]` برمی‌گرداند
