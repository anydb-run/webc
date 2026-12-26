# Side پنل کشوی جانبی

اجزای کشوی جانبی شیشه‌ای با ظاهر کشویی، مجهز به اسکرول مجازی `ui/Scroll`، قابلیت بستن با ماسک، کلید میانبر Esc و حرکت کششی در دستگاه‌های موبایل.

## نکات کلیدی اتصال

میزبان را به‌همراه `render(body, close)` منتقل کنید تا کشو ایجاد شود، سپس با فراخوانی `open()` آن را نمایش دهید. `close()` کشو را پنهان می‌کند و محتوا را حفظ می‌کند، و `onClose()` اختیاری نیز به‌دنبال آن اجرا می‌شود. برای حذف دائمی `unmount()` را فراخوانی کنید تا منطق پاک‌سازی برگشتی از تابع رندر محتوا نیز اجرا شود.

## نحوه استفاده

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'محتوای کشو'
  item.onclick = close
  body.append(item)
})

side.open()
```

## پارامترها

- `dom`: حاوی اصلی که نود کشو در آن متصل می‌شود
- `render(body, close)`: فراخوانی بازگشتی برای رندر محتوا که می‌تواند تابعی برای پاک‌سازی برگرداند
- `side`: جهت کشویی، مقادیر مجاز `'left'` (پیش‌فرض)، `'right'`، `'top'` و `'bottom'`
- `onClose`: فراخوانی بازگشتی که هنگام بسته شدن اجرا می‌شود

`{ open, close, toggle, isOpen, body, sync, unmount }` را برمی‌گرداند.
