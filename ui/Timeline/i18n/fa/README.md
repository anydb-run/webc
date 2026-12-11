# پیمایش خط زمانی کارت‌های تاریخ بر اساس سال

پیمایش خط زمانی سال‌ها با چسبندگی به بالای صفحه، ویژهٔ فهرست مقالات وبلاگ و ثبت‌های نسخه؛ در دسکتاپ با کارت‌های شیشه‌ای مایع بدون سایهٔ بیرونی و کادر انتخاب `3px double` نمایش داده می‌شود، در موبایل (`<= 860px`) به‌طور خودکار به نوار افقی چسبان تبدیل می‌گردد و با کشوی آرشیو کامل `Side` همراه است. از رندر CSR و هیدراسیون استاتیک SSG پشتیبانی می‌کند.

## مثال استفاده

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'وبلاگ',
  [['2026', [['انتشار موتور', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// هیدراسیون تدریجی DOM استاتیک
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## پارامترها و خروجی‌ها

- خروجی پیش‌فرض `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` است: `{ setGroups, setActive, setTitle, unmount }` را برمی‌گرداند
- خروجی نام‌گذاری‌شده `timelineHydrate(root, pop_dom, onPick)`: کارت برجستهٔ موبایلی را در مرکز قرار می‌دهد و کشوی آرشیو را به دکمهٔ فعال‌کننده متصل می‌کند؛ تابع حذف را برمی‌گرداند
