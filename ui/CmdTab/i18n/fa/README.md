# پنل سوئیچ فرمان‌های چندمنبعی

پنل نمایش فرمان ترکیبی از `Tab`، `Select`، `Code` و `store` که از تعبیهٔ گزینه‌های کشویی در عنوان برگه‌ها، هم‌زمان‌سازی زندهٔ خروجی فرمان و ذخیرهٔ دائمی ترجیحات محلی پشتیبانی می‌کند.

## نمونهٔ استفاده

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'آنلاین',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'محلی',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## پارامترها و مقادیر بازگشتی

- `dom`：گرهٔ میزبان برای اتصال
- `tab_li`: لیست تاپل‌های برگه `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`، که در آن `opt_li` لیست تاپل‌های `[[value, label, meta?], ...]` است
- `active_val`：مقدار کلید برگهٔ فعال پیش‌فرض
- `store_key`：نام کلید اختیاری برای ذخیرهٔ انتخاب برگه
- بازمی‌گرداند `[setLabels, refresh, unmount]`：توابع به‌روزرسانی پویای عنوان برگه‌ها، بازآوری اجباری محتوای فرمان و پاک‌سازی هنگام جداسازی
