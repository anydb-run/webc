# دکمهٔ تغییر زبان‌های چندگانه و پنجرهٔ بازشوی انتخاب با اسکرول مجازی

با یکپارچه‌سازی فهرست زبان‌های `@i18n.site/lang` و ترکیب `Box` و `Scroll`، تجربهٔ تغییر زبان بدون رفرش فراهم می‌شود.

## نمونهٔ استفاده

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## شرح رابط کاربری

- خروجی پیش‌فرض `I18n(dom, code_li, pop_dom, onPick)`: دکمهٔ نماد زبان را نصب می‌کند و `unmount()` را برمی‌گرداند.
- خروجی با نام `i18nOpen(pop_dom, code_li, onPick, onClose)`: مستقیماً پنجرهٔ انتخاب زبان را بازشود.
