# @webc.site/web

کتابخانه‌ای سبک برای عملیات بنیادین DOM بومی مرورگر، بدون DOM مجازی و بدون هزینهٔ تحلیل قالب در زمان اجرا.

تمام رابط‌ها در حالت ساخت [Lynx](https://lynxjs.org/) توسط [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) به‌طور خودکار به معادل‌های گرهٔ بنیادین [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) نگاشت می‌شوند.

## استفاده

نمونه از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// نصب نوار وضعیت با عمل کپی هنگام کلیک و بازگشت تابع برداشتن
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## رابط‌ها

### ایجاد گره

توابع زیر عناصر متناظر با تگ‌ها را ایجاد کرده و در صورت گذراندن `cls` غیرخالی، `className` را تنظیم می‌کنند:

- `$new(tag, cls)`: ایجاد عنصر با هر نام تگی دلخواه
- `$div(cls)`، `$b(cls)`، `$span(cls)`، `$a(cls)`، `$img(cls)`: ایجاد گره‌های رایج معنایی
- `$scroll(cls)`: ایجاد عنصر محوطهٔ اس
- `$root()`: `document.body` را برمی‌گرداند

### عملیات گره

- `$txt(el, text)`: `textContent` را تنظیم می‌کند؛ هنگام ارسال `null` یا `undefined`، رشته خالی قرار می‌دهد
- `$cls(el, cls)`: `className` عنصر را بازنویسی می‌کند
- `$attr(el, key, val)`: مقدار ویژگی را می‌نویسد؛ وقتی `val` برابر `true` است، ویژگی خالی را می‌نویسد، و وقتی `false`، `null` یا `undefined` است، ویژگی را حذف می‌کند
- `$style(el, style_obj)`: از رشته سبک درون‌خطی یا ادغام مستقیم شیء سبک پشتیبانی می‌کند
- `$add(parent, ...child_li)`: گره‌های فرزند را به‌صورت دسته‌ای به انتها اضافه می‌کند
- `$ins(parent, child, ref)`: گره فرزند را پیش از گره `ref` درج می‌کند (در صورت حذف `ref`، به انتها اضافه می‌کند)
- `$rm(parent, child)`: گره فرزند مشخص‌شده را از گره والد حذف می‌کند

### شنود رویداد

- `$on(el, evt, fn)`: شنونده رویداد را متصل می‌کند و تابع جداسازی را برمی‌گرداند؛ برای یکسان‌سازی چندسکویی، نام رویداد `tap` به‌طور خودکار به `click` مرورگر نگاشت می‌شود
- `$esc(fn)`: کلید `Escape` را در رویداد `keyup` روی `document.body` می‌شنود؛ اگر تمرکز فعلی داخل `INPUT` یا `TEXTAREA` باشد ابتدا از تمرکز خارج می‌کند، در غیر این صورت `fn()` را فراخوانی می‌کند، و تابع جداسازی را برمی‌گرداند

### css و cssLoad

از `@webc.site/web/css.js` وارد می‌شود، برای بسته‌بندی مستقل و مؤلفه‌های واردشده از URL آنلاین، سبک‌های بدون تکرار را به‌طور خودکار نصب می‌کند:

- `css(txt, root = document)`: `root` را بر اساس محتوای متن بدون تکرار نگه می‌دارد، ابتدا از طریق `CSSStyleSheet` و `adoptedStyleSheets` تزریق می‌کند، و در صورت عدم پشتیبانی به‌صورت جایگزین در گره `<style>` می‌نویسد
- `cssLoad(url, doc = document)`: بر اساس URL نرمال‌شده بدون تکرار می‌کند، و `<link rel="stylesheet">` را به `document.head` اضافه می‌کند

### clipWrite

از `@webc.site/web/clip.js` وارد می‌شود و متن را با فراخوانی `navigator.clipboard.writeText(text)` در مرورگر می‌نویسد.

### scrollBind

از `@webc.site/web/scroll.js` وارد می‌شود:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: نوار اسکرول مجازی `bar` / لغزنده `si` را با کشیدن هنگام شناور بودن روی `view` و `inner` متصل می‌کند، ابعاد را به‌طور خودکار از طریق `ResizeObserver` و ریزکارها همگام‌سازی می‌کند، و تاپل کنترلی `[sync, unmount]` را برمی‌گرداند.
