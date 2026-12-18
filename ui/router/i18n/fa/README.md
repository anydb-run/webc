# مسیریاب افزایشی JSON سمت کلاینت مبتنی بر پروتکل آرایه‌ای خالص

لینک‌های داخلی هم‌دامنه را رهگیری می‌کند و با بارگذاری داده‌های آرایه‌ای خالص، جابه‌جایی صفحه بدون رفرش را ممکن می‌سازد؛ از لغو موازی، کش حافظه، پیش‌بارگذاری هنگام مکث نشانگر، به‌یادسپاری موقعیت اسکرول، جابه‌جایی درجا در حالت 404 و قلاب‌های پیشرفت بارگذاری پشتیبانی می‌کند.

## نمونهٔ استفاده

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## پارامترها و خروجی‌ها

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: مسیریاب را اولیه‌سازی می‌کند و `[go, curState, cacheClear, unmount]` را برمی‌گرداند
- تنظیمات اختیاری: `main` (کانتینر اصلی یا انتخابگر، پیش‌فرض `main.SiteMain`)، `skip_li` (پیشوند نادیده‌گرفته‌شده)، `cache`، `prefetch`، `onSwap`، `onDone`، `onErr`، `initUn`، `onStart`
- کدهای وضعیت: `RT_OK` (`0`)، `RT_NOT_FOUND` (`1`)، `RT_NET_ERR` (`2`)
- شاخص‌های تاپل مسیریابی: `R_LANG` (`0`)، `R_OUT` (`1`)، `R_HASH` (`2`)، `R_CANON` (`3`)
- شاخص‌های تاپل بازگشتی: `RT_GO` (`0`)، `RT_CUR` (`1`)، `RT_CLEAR` (`2`)، `RT_UNMOUNT` (`3`)
