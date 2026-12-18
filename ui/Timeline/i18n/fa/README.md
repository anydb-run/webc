# پیمایش خط زمانی کارت‌های تاریخ بر اساس سال

فهرستی از کارت‌های تاریخ گروه‌بندی‌شده بر اساس سال، برای لیست مقالات وبلاگ و ثبت تغییرات نسخه؛ در دسکتاپ به‌صورت نوار کناری چسبان نمایش داده می‌شود و در نمایشگرهای باریک (`<= 860px`) به فهرست معمولی با عرض کامل صفحه تقلیل می‌یابد؛ از رندر CSR و هییدراسیون استاتیک SSG پشتیبانی می‌کند.

## مثال استفاده

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'وبلاگ',
  [['2026', [['انتشار موتور', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// هییدراسیون تدریجی DOM استاتیک (نصب فیلتر کشویی برچسب‌ها)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## پارامترها و خروجی‌ها

- خروج پیش‌فرض `Timeline(dom, title, group_li, onPick, extraRender)` است: مقادیر `{ setGroups, setActive, setTitle, unmount }` را برمی‌گرداند.
- خروج با نام `timelineHydrate(root)` است: فیلتر کشویی `.TagFilter` تولیدشده مستقیم در SSR را به `ui/TagFilter` هییدراته می‌کند، کارت‌های نامطابق بر اساس `data-tag` کارت و سال‌های خالی را پنهان می‌کند و تابع unmount را بازمی‌گرداند.
