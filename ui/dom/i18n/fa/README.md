# کتابخانهٔ مینیمال پریمیتیوهای بومی DOM وب

مجموعه‌ابزاری بدون هیچ وابستگی ثالث برای عملیات بومی DOM مرورگر، اتصال رویداد و پاک‌سازی ایدمپوتنت، جایگزین کدهای قالبی دست‌نویس و سازگار با تست DOM بی‌سر.

## نمونهٔ استفاده

```js
import { $add, $btn, $div, $on, $rm, $txt, $un } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'تأیید')
$add(box, btn)
$add(dom, box)

const unmount = $un([$on(btn, 'tap', () => {})], () => $rm(dom, box))
```

## رابط‌های صادرشده

- ایجاد گره: `$new(tag, cls)`، `$div(cls)`، `$b(cls)`، `$btn(cls)` (تنظیم خودکار `type="button"`)، `$span(cls)`، `$a(cls)`، `$img(cls)`، `$scroll(cls)`
- خواندن و نوشتن گره: `$txt(el, text)`، `$cls(el, cls)`، `$toggle(el, cls, on)`، `$attr(el, key, val)`، `$get(el, key)`، `$has(el, cls)`، `$find(root, cls)`، `$style(el, obj)`
- عملیات درختی: `$add(parent, ...children)`، `$ins(parent, child, ref)`، `$rm(parent, child)`، `$clear(el)`، `$root()`
- رویداد و پاک‌سازی: `$on(el, evt, fn, opt)` (پشتیبانی از نگاشت `tap -> click` و شنود غیرفعال اسکرول)، `$hub(target, evt, fn)` (بر پایهٔ `WeakMap + Set`، اشتراک یک شنود بومی واحد بر اساس رویداد هدف و جداسازی خودکار هنگام صفر شدن شمارنده)، `$esc(fn)`، `un = $un(un_li, onDone)`
