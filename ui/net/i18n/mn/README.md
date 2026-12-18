# Нийтлэг сүлжээ болон интерфейс тохиргоо

`@i18n.site/icode/hix/net.js` дээр суурилсан хөнгөн нийтлэг тохиргоо болон хүсэлт илгээх хэрэгслийн модуль, `globalThis.fetch`-ийг өөрчилдөггүй.

- `netConf(opt_li)`: `[түлхүүр тогтмол, утга]` хослолын жагсаалтаар нийтлэг API урд нэр, дамжуулалтын давхарга, CAPTCHA боловсруулагч болон алдааны буцах функцийг тохируулна
- `apiUrl(path)`: харьцангуй замыг нийтлэг `NET_API` (`CONF[NET_BASE]`) урд нэртэй холбоно, абсолют хаягийг хэвээр буцаана
- `fReq` / `fTxt` / `fJson` / `fBin`: үүний нэгд баталгаажуулалтын мэдээлэл илгээж, тухайн үеийн `@webc.site/i18n` хэлний толгой `accept-language`-ийг автоматаар нэмнэ; сүлжээний эсвэл амжилтгүй төлөв гарахад `NET_ON_ERR`-ийг автоматаар ажиллуулна
- `fRaw(url, init)`: `apiUrl`-ийг холбож, баталгаажуулалтын мэдээлэл болон `accept-language`-ийг илгээснээр `[status, Uint8Array]` буцаана; төлөвийн кодыг өөрөө ялгах шаардлагатай хоёртын харилцааны бүрэлдэхүүн хэсгүүдэд зориулна
- `optPick(opt_li, key)`: `[[түлхүүр, утга], ...]` жагсаалтаас сүүлд бичсэн дарааллаар тохиргооны зүйлийг уншина

## Тохиргооны зүйлсийн тогтмолууд

- `NET_API`: гол API урд нэр, `set(NET_BASE, val)`-ээр бичнэ
- `NET_FETCH`: хэрэглэгчийн тодорхойлсон дамжуулах функц `(url, init) => Promise<Response>`; `null` дамжуулахад уугуул `fetch`-д буцаарна
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)`-д бүртгэгдэх CAPTCHA боловсруулах функц
- `NET_ON_ERR`: нийтлэг алдааны буцах функц `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Нийтлэг интерфейсний урд нэр, CAPTCHA цонх болон алдааны мэдэгдлийг тохируулна
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
