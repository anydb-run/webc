# عسکرانہ نیٹ ورک اور انٹرفیس کی کنفیگریشن

`@i18n.site/icode/hix/net.js` پر مبنای ہلکا پھلکا عسکرانہ کنفیگریشن اور درخواست ٹول ماڈیول، جو `globalThis.fetch` میں تبدیلی نہیں کرتا۔

- `netConf(opt_li)`： `[کلِیو کانسٹنٹ، ویلیو]` ٹیپل فہرست کے ذریعے عسکرانہ API پیش آفاقی، ٹرانسپرٹنگ لیبل، کیپچا پروسیسر اور ایرر کیل بیک کی ترتیب
- `apiUrl(path)`： نسبی راستے کو عسکرانہ `NET_API` (`CONF[NET_BASE]`) پیش آفاقی کے ساتھ ملا جاتا ہے، مطلق پتہ جیسا ہے اسی طرح واپس ہوتا ہے
- `fReq` / `fTxt` / `fJson` / `fBin`： خودکار طریقے سے اکتِدادات ساتھ لیتے ہیں اور موجودہ `@webc.site/i18n` زبان ہیڈر `accept-language` شامل کر لیتے ہیں، نیٹ ورک یا غیر کامیاب حالت خودکار طریقے سے `NET_ON_ERR` کو فعال کرتی ہے
- `fRaw(url, init)`： `apiUrl` کے ساتھ ملاتا ہے، اکتِدادات اور `accept-language` شامل کرتا ہے اور `[status, Uint8Array]` واپس کرتا ہے، جن کمپونٹس کے لیے استعمال ہوتا ہے جو خود حالت کوڈز میں تمیز کرنا چاہتے ہیں
- `optPick(opt_li, key)`： `[[کلِیو، ویلیو], ...]` فہرست میں آخری لکھے گئے کی اوور رائٹ ترتیب کے مطابق کنفیگریشن آئٹم پڑھتا ہے

## کنفیگریشن آئٹم کانسٹنٹس

- `NET_API`： مرکزی API پیش آفاقی، `set(NET_BASE, val)` میں درج ہوتا ہے
- `NET_FETCH`： خود ساختہ ٹرانسپرٹنگ فنکشن `(url, init) => Promise<Response>`، `null` دینے پر نیٹو `fetch` بحال ہو جاتا ہے
- `NET_ON_CAPTCHA`： `set(ON_CAPTCHA, fn)` میں رجسٹر کیا گیا کیپچا پروسیسنگ فنکشن
- `NET_ON_ERR`： عسکرانہ ایرر کیل بیک `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// عسکرانہ انٹرفیس پیش آفاقی، کیپچا پاپ اپ اور ایرر نوٹیفکیشن کی ترتیب
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
