# نوار ناوبری سقفی شناور و شفاف

نوار ناوبری دوطرفه با اسلات‌های شفاف و بدون لبه که توکن‌های چیدمانِ `Lg` شامل `--w-max` و `--pad-x` را به اشتراک می‌گذارد و با محتوای پایین از چپ و راست هم‌تراز می‌شود؛ با اسکرول به‌سمت پایینِ کانتینر به‌طور خودکار جمع می‌شود و با اسکرول به‌سمت بالا دوباره ظاهر می‌شود، و `[onNav, navEmit]` را بر پایهٔ `rx.hook(true)` برای هم‌بندی در کل صفحه با وضعیت‌های بیرونی مانند `--nav-top` صادر می‌کند.

## مثال استفاده

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## پارامترها و خروجی‌ها

- خروجی پیش‌فرض `Nav(dom, scroll_view, onState)` است: اسلات‌های چپ و راست و شنوندهٔ نمایش/پنهان‌شدنِ اسکرولی را سوار می‌کند و `[left, right, unmount]` را برمی‌گرداند
- خروجی‌های نام‌دار `navBind(root, scroll_view, onState)`، `onNav(fn)`، `navEmit(hide, floated)`: گرهٔ ناوبری موجود را متصل می‌کند و اعلان وضعیت نمایش/پنهان‌شدن را به اشتراک می‌گذارد
