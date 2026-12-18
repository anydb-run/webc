# မူဝါဒအဆင့် ကွန်ရတ်နှင့် API ချိန်ညှိချက်

`@i18n.site/icode/hix/net.js` အခြေပြု လွယ်ကူသော မူဝါဒအဆင့် ချိန်ညှိမှုနှင့် request utility module ဖြစ်ပြီး၊ `globalThis.fetch` ကို မပြောင်းလဲပါ။

- `netConf(opt_li)`: `[key constant, value]` tuple list ဖြင့် မူဝါဒအဆင့် API prefix၊ transport layer၊ captcha handler နှင့် error callback ကို ချိန်ညှိသည်
- `apiUrl(path)`: relative path ကို မူဝါဒအဆင့် `NET_API` (`CONF[NET_BASE]`) prefix နှင့် ပေါင်းစပ်ပြီး၊ absolute address ကို မပြောင်းလဲဘဲ ပြန်လည်ပေးသည်
- `fReq` / `fTxt` / `fJson` / `fBin`: default ဖြင့် credential ချိတ်ဆက်ပြီး current `@webc.site/i18n` language header `accept-language` ကို auto-attach ပေးသည်၊ network error သို့မဟုတ် non-success status ဖြစ်ပါက `NET_ON_ERR` ကို auto-trigger ပြုသည်
- `fRaw(url, init)`: `apiUrl` ပေါင်းစပ်၊ credential နှင့် `accept-language` ချိတ်ဆက်ပြီး `[status, Uint8Array]` ပြန်လည်ပေးသည်၊ status code ကို ကိုယ်တိုင်ခွဲခြားရမည့် binary interaction component များအတွက်
- `optPick(opt_li, key)`: `[[key, value], ...]` list မှ last-write-wins စဉ်လိုက် ချိန်ညှိမှုများကို ဖတ်ယူသည်

## ချိန်ညှိမှု constant များ

- `NET_API`: အဓိ API prefix၊ `set(NET_BASE, val)` သို့ ရေးသား
- `NET_FETCH`: custom transport function `(url, init) => Promise<Response>`၊ `null` ချင်းထည့်လျှင် native `fetch` ကို ပြန်ရရှိ
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` သို့ မှတ်ပုံတင်ထားသော captcha handler function
- `NET_ON_ERR`: မူဝါဒအဆင့် error callback `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// မူဝါဒအဆင့် API prefix, captcha popup နှင့် error notification ကို ချိန်ညှိ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
