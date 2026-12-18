# ਵਿਆਪਕ ਨੈੱਟਵਰਕ ਅਤੇ ਇੰਟਰਫੇਸ ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ

`@i18n.site/icode/hix/net.js` 'ਤੇ ਆਧਾਰਿਤ ਹਲਕਾ-ਫੁਲਕਾ ਵਿਆਪਕ ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ ਅਤੇ ਰਿਕਵੈਸਟ ਟੂਲ ਮੋਡੀਊਲ, `globalThis.fetch` ਨੂੰ ਸੋਧਦਾ ਨਹੀਂ।

- `netConf(opt_li)`: `[ਕੀ-ਸਥਿਰਾਂਕ, ਮੁੱਲ]` ਟੁਪਲ ਸੂਚੀ ਅਨੁਸਾਰ ਵਿਆਪਕ API ਪ੍ਰੀਫਿਕਸ, ਟ੍ਰਾਂਸਮਿਸ਼ਨ ਲੇਅਰ, ਕੈਪਚਾ ਪ੍ਰੋਸੈਸਰ ਅਤੇ ਤਰੁੱਟੀ ਕਾਲਬੈਕ ਕੌਨਫ਼ਿਗਰ ਕਰਦਾ ਹੈ
- `apiUrl(path)`: ਸਾਪੇਖ ਪਥ ਨੂੰ ਵਿਆਪਕ `NET_API`(`CONF[NET_BASE]`) ਪ੍ਰੀਫਿਕਸ ਨਾਲ ਜੋੜਦਾ ਹੈ, ਪੂਰਨ ਪਤੇ ਨੂੰ ਜਿਵੇਂ ਦਾ ਤਿਵੇਂ ਵਾਪਸ ਕਰਦਾ ਹੈ
- `fReq` / `fTxt` / `fJson` / `fBin`: ਡਿਫਾਲਟ ਤੌਰ 'ਤੇ ਕ੍ਰੈਡੈਂਸ਼ਲਾਂ ਨਾਲ ਭੇਜਦੇ ਹਨ ਅਤੇ ਸਵੈਚਾਲਿਤ ਤੌਰ 'ਤੇ ਮੌਜੂਦਾ `@webc.site/i18n` ਭਾਸ਼ਾ ਹੈਡਰ `accept-language` ਸ਼ਾਮਲ ਕਰਦੇ ਹਨ; ਨੈੱਟਵਰਕ ਜਾਂ ਅਸਫਲ ਸਥਿਤੀ ਵਿੱਚ ਸਵੈਚਾਲਿਤ ਤੌਰ 'ਤੇ `NET_ON_ERR` ਟ੍ਰਿਗਰ ਹੁੰਦਾ ਹੈ
- `fRaw(url, init)`: `apiUrl` ਨਾਲ ਜੋੜਦਾ ਹੈ, ਕ੍ਰੈਡੈਂਸ਼ਲਾਂ ਅਤੇ `accept-language` ਨਾਲ ਭੇਜਦਾ ਹੈ ਅਤੇ `[status, Uint8Array]` ਵਾਪਸ ਕਰਦਾ ਹੈ, ਉਨ੍ਹਾਂ ਬਾਈਨਰੀ ਇੰਟਰੈਕਸ਼ਨ ਕੰਪੋਨੈਂਟਾਂ ਲਈ ਜਿਨ੍ਹਾਂ ਨੂੰ ਸਥਿਤੀ ਕੋਡ ਖੁਦ ਵੱਖ ਕਰਨੇ ਪੈਂਦੇ ਹਨ
- `optPick(opt_li, key)`: `[[ਕੀ, ਮੁੱਲ], ...]` ਸੂਚੀ ਵਿੱਚੋਂ ਬਾਅਦ ਵਿੱਚ ਲਿਖੇ ਜਾਣ ਦੇ ਕ੍ਰਮ ਅਨੁਸਾਰ ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ ਆਈਟਮ ਪੜ੍ਹਦਾ ਹੈ

## ਕੌਨਫ਼ਿਗਰੇਸ਼ਨ ਆਈਟਮ ਸਥਿਰਾਂਕ

- `NET_API`: ਮੁੱਖ API ਪ੍ਰੀਫਿਕਸ, `set(NET_BASE, val)` ਰਾਹੀਂ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ
- `NET_FETCH`: ਕਸਟਮ ਟ੍ਰਾਂਸਮਿਸ਼ਨ ਫੰਕਸ਼ਨ `(url, init) => Promise<Response>`, `null` ਪਾਸ ਕਰਨ 'ਤੇ ਮੂਲ `fetch` 'ਤੇ ਵਾਪਸ ਆਉਂਦਾ ਹੈ
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)` ਲਈ ਰਜਿਸਟਰ ਕੀਤਾ ਕੈਪਚਾ ਪ੍ਰੋਸੈਸਿੰਗ ਫੰਕਸ਼ਨ
- `NET_ON_ERR`: ਵਿਆਪਕ ਤਰੁੱਟੀ ਕਾਲਬੈਕ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// ਵਿਆਪਕ ਇੰਟਰਫੇਸ ਪ੍ਰੀਫਿਕਸ, ਕੈਪਚਾ ਪੌਪਅੱਪ ਅਤੇ ਤਰੁੱਟੀ ਸੰਦੇਸ਼ ਕੌਨਫ਼ਿਗਰ ਕਰੋ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
