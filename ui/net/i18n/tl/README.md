# Pangkalahatang Network at Interface Configuration

Magaan na module para sa pangkalahatang configuration at mga request tool na nakabase sa `@i18n.site/icode/hix/net.js`, hindi binabago ang `globalThis.fetch`.

- `netConf(opt_li)`: I-configure ang pangkalahatang API prefix, transport layer, captcha handler, at error callback gamit ang isang listahan ng mga `[key constant, value]` tuple.
- `apiUrl(path)`: Idinadugtong ang relative path sa pangkalahatang `NET_API` (`CONF[NET_BASE]`) prefix, habang ang absolute address ay ibinabalik nang walang pagbabago.
- `fReq` / `fTxt` / `fJson` / `fBin`: Sa default, dala ang mga credential at awtomatikong isinasama ang kasalukuyang `@webc.site/i18n` language header na `accept-language`; awtomatikong nagti-trigger ng `NET_ON_ERR` kapag may network error o hindi matagumpay na status.
- `fRaw(url, init)`: Idinadugtong ang `apiUrl`, dala ang mga credential at `accept-language`, at ibinabalik ang `[status, Uint8Array]` para sa mga binary interaction component na kailangang tukuyin ang status code nang manu-mano.
- `optPick(opt_li, key)`: Binabasa ang configuration item mula sa isang listahan ng `[[key, value], ...]` ayon sa last-write-wins na pagkakasunod-sunod.

## Mga Constant para sa Configuration Item

- `NET_API`: Pangunahing API prefix; isulat gamit ang `set(NET_BASE, val)`.
- `NET_FETCH`: Custom na transport function na `(url, init) => Promise<Response>`; ipasa ang `null` para bumalik sa orihinal na `fetch`.
- `NET_ON_CAPTCHA`: Handler function para sa captcha na nirehistro sa `set(ON_CAPTCHA, fn)`.
- `NET_ON_ERR`: Pangkalahatang error callback na `(url_label, err_or_status) => void`.

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// I-configure ang pangkalahatang API prefix, captcha popup, at error message
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
