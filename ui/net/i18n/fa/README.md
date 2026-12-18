# پیکربندی شبکه و رابط جهانی

ماژول سبک پیکربندی و ابزارهای درخواست جهانی، مبتنی بر `@i18n.site/icode/hix/net.js`؛ بدون تغییر `globalThis.fetch`.

- `netConf(opt_li)`: بر اساس فهرست تودهای `[ثابتِ کلید, مقدار]`، پیشوند API جهانی، لایهٔ انتقال، پردازندهٔ کد تأیید و فراخوانِ خطا را پیکربندی می‌کند
- `apiUrl(path)`: مسیرِ نسبی را به پیشوندِ جهانی `NET_API` (`CONF[NET_BASE]`) می‌چسباند؛ آدرسِ مطلق بدون تغییر بازگشت داده می‌شود
- `fReq` / `fTxt` / `fJson` / `fBin`: به‌صورت پیش‌فرض دارای اعتبارنامه و به‌طور خودکار با سربرِ زبانِ فعلی `@webc.site/i18n` (`accept-language`) همراه است؛ خطای شبکه یا وضعیتِ ناموفق، `NET_ON_ERR` را به‌طور خودکار فعال می‌کند
- `fRaw(url, init)`: `apiUrl` را می‌چسباند، اعتبارنامه و `accept-language` را همراه می‌کند و `[status, Uint8Array]` را برمی‌گرداند؛ برای اجزای تعاملی باینری که نیاز به تمایزِ دستیِ کدِ وضعیت دارند
- `optPick(opt_li, key)`: از فهرست `[[کلید, مقدار], ...]`، گزینهٔ پیکربندی را با اولویتِ پوشش‌دهیِ نوشتارهایِ بعدی می‌خواند

## ثابت‌های گزینه‌های پیکربندی

- `NET_API`: پیشوندِ اصلی API، نوشته‌شده در `set(NET_BASE, val)`
- `NET_FETCH`: تابعِ انتقالِ سفارشی `(url, init) => Promise<Response>`؛ مقدار `null`، `fetch` بومی را بازیابی می‌کند
- `NET_ON_CAPTCHA`: تابعِ پردازشِ کد تأیید، ثبت‌شده در `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: فراخوانِ خطایِ جهانی `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// پیکربندی پیشوندِ رابطِ جهانی، پنجرهٔ کد تأیید و هشدارِ خطا
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
