# @webc.site/lynx

کتابخانه‌ای بدون React برای کپسوله‌سازی PAPI عنصر پایه‌ای [Lynx](https://lynxjs.org/) و پل‌زنی چندزبانه دو‌نیتی.

پرایمیتیوهای گره را با امضاهای هم‌راستا با [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) فراهم می‌کند تا کد یکسانِ کامپوننت بدون لایه‌ی اجرایی فریمورک به‌صورت مستقیم به `main.lynx.bundle` کامپایل شود.

## استفاده

نمونه‌ی نمایش از [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js):

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// اتصال نمای شمارنده‌ی چندپلتفرمی به گره‌ی ریشه‌ی صفحه‌ی Lynx
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

هنگام راه‌اندازی نیت اصلی و نیت پس‌زمینه، می‌توان به‌ترتیب `mtsI18nBind`، `btsI18nBind` و `eventDispatch` را برای انجام رندر و دریافت به‌تقاضا به‌کار گرفت:

```js
globalThis.__webcEvent = eventDispatch
```

## رابط

### پرایمیتیوهای گره و رویداد

ورودی پیش‌فرض مجموعه‌ای از پرایمیتیوها را با امضاهای هم‌راستا با سمت Web صادر می‌کند:

- ایجاد گره: `$new`، `$div`، `$b`، `$span`، `$a` (نگاشت به `__CreateView` / `__CreateText` / `__CreateElement`)، `$img` (`__CreateImage`)، `$scroll` (`__CreateScrollView`) و `$root()`
- به‌روزرسانی گره: `$txt(el, text)` (به‌صورت داخلی با `WeakMap` از `__CreateText` و `__CreateRawText` نگهداری شده و در رفرش مکتوب‌کار ترکیب می‌شود)، `$cls`، `$attr`، `$style`، `$add`، `$ins`، `$rm`
- مکانیزم رویداد: `$on(el, evt, fn)` مبتنی بر توکن و مجموعه‌ی کال‌بک‌ها، `__AddEvent` را به‌صورت چندراهی (مالتیپلکس) پیاده می‌کند (`click` را به `tap` نگاشت می‌کند)؛ `eventDispatch(token, evt_data)` از طریق ورودی سراسری، کال‌بک‌های ثبت‌شده را ترغیب می‌کند.
- سازگاری placeholder: `$esc()` تابع بدون اثر (no-op) را برمی‌گرداند تا منطق کسب‌وکار بتواند بدون قید و شرط آن را فراخواند.

### چرخه‌ی حیات صفحه و رفرش

واردکردن از `@webc.site/lynx/page.js`:

- `pageInit(page)`: گره‌ی ریشه‌ی صفحه `PAGE` و شناسه‌ی `__GetElementUniqueID` را ثبت می‌کند.
- `renderFlagSet(flag)`: علامت‌گذاری می‌کند که آیا در مرحله‌ی رندر همگام فریم نخست قرار است یا نه؛ در این دوره، رفرش مکتوب‌کار اضافی در صف قرار داده نمی‌شود.
- `flushSchedule()` / `flushNow()`: تغییرات متعدد پرایمیتیوهای DOM را در مکتوب‌کار ترکیب کرده و یکپارچه `__FlushElementTree` را فراخوانی می‌کند.

### پل‌زنی بسته‌های زبانی دو‌نیتی

واردکردن از `@webc.site/lynx/bridge.js` (نام ثابت‌های `MSG_I18N_LOAD` و `MSG_I18N_DATA` در `const.js` تعریف شده است):

- `mtsI18nBind(onMessage, i18nApply)`: در نیت اصلی، `webc:i18n:data` را زیر نظر دارد؛ پس از دریافت بسته‌ی زبانی، در حافظه‌ی موقتِ زمانِ اجرا (runtime cache) نوشته و رفرش صفحه را ترغیب می‌کند.
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`: در نیت پس‌زمینه، `webc:i18n:load` را زیر نظر دارد؛ بر اساس `lang_map` بسته‌ی فشرده‌ی JSON زبانِ متناظر را درخواست می‌کند و به نیت اصلی برمی‌گرداند.

### clipWrite

واردکردن از `@webc.site/lynx/clip.js`؛ با استفاده از `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` محتوای بریده‌بورد را در میزبان (host) می‌نویسد.

### scrollBind

واردکردن از `@webc.site/lynx/scroll.js`:

- `scrollBind(root, view, _inner, bar, si, is_h = false)`: جهت اسکرول `scroll-view` را تنظیم و نوار اسکرول سیستمی را پنهان می‌کند؛ رویدادهای `scroll` و `contentsizechanged` را زیر نظر دارد تا موقعیت و شفافیت اسلایدر را همگام کند، و `[sync, unmount]` را برمی‌گرداند.
