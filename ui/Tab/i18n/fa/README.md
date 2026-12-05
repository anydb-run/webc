# اجزای تغییر برگه (پشتیبانی از پنل‌های اختیاری و ذخیره‌سازی دائمی محلی)

اجزای نوار برگه چندسکویی، که از تغییر برگه‌های صرفاً ناوبری و نمای برگه‌ای همراه با پنل‌های محتوایی پشتیبانی می‌کند.

## نمونه استفاده

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## پارامترها و مقادیر برگشتی

- نصب در نود میزبان
- `item_li` : آرایهٔ پیکربندی برچسب‌ها `[[val, label, renderPanel?], ...]` که در آن `label` می‌تواند یک رشتهٔ متنی یا تابع باشد
- `active_val`：مقدار گزینهٔ پیش‌فرض انتخاب‌شده
- onChange(val): تابع فراخوانی هنگام تغییر گزینه انتخاب‌شده
- `store_key`：نام کلید اختیاری برای ذخیره‌سازی دائمی در `localStorage`
- برمی‌گرداند `[setVal, unmount]`：تابع فعال‌سازی و تابع پاک‌سازی
