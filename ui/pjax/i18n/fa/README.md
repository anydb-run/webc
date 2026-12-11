# انتقال نرم صفحات SSG بدون رفرش و چرخهٔ عمر ایزولت‌ها

موتور PJAX پیشرفت‌محور مبتنی بر `ui/link` و Fetch + DOMParser (صرفاً برای محیط وب): دریافت خودکار HTML هدفِ هم‌دومین، همگام‌سازی سبک‌های سرصفحه و اسکریپت‌های ماژولیِ on-demand، unmount ایزولتِ صفحهٔ قبلی و mount ایزولتِ صفحهٔ جدید

## نمونهٔ استفاده

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## رابط‌های خروجی و ثابت‌های پیکربندی

- `pjaxInit(conf_li)`: پیکربندی را به‌شکل `[[PJAX_XXX, val], ...]` دریافت می‌کند (`PJAX_MAIN`، `PJAX_SKIP`، `PJAX_SWAP`، `PJAX_DONE`، `PJAX_CACHE`) و `[go, unmount]` را برمی‌گرداند
- `pjaxHook(key, mountFn)`: ثبتِ ایدمنوپت کال‌بکِ نصبِ ایزولتِ صفحه `mountFn(main, url, path, hash) => unmount` در چندین Bundleِ ورودی
- `pjaxGo(url)`: فعال‌سازیِ انتقالِ بدون رفرشِ داخلیِ وب‌سایت به‌صورت برنامه‌ای
