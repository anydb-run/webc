# Suidheachadh lìonraidh is eadar-aghaidh coitcheann

Modul beag suidheachaidh is innealan iarrtais coitcheann stèidhichte air `@i18n.site/icode/hix/net.js`, gun `globalThis.fetch` atharrachadh.

- `netConf(opt_li)`：Suidhich ro-ràdh API coitcheann, sreath-ghluasad, làimhseachair còd-geàrd is tilleadh-mearachd a rèir liosta tùsan `[cunbhalach-clàir, luach]`
- `apiUrl(path)`：Ceangail slighe choimeasach ri ro-ràdh coitcheann `NET_API`（`CONF[NET_BASE]`）, agus till seòladh iomlan mar a tha e
- `fReq` / `fTxt` / `fJson` / `fBin`：Mar bhun-stèidh, giùlain dearbhanan is cuir cinn-latha cànain `@webc.site/i18n` `accept-language` ris gu fèin-obrachail; ma thachair mearachd lìonraidh no staid nach eil soirbheachail, cuir `NET_ON_ERR` air bhog gu fèin-obrachail
- `fRaw(url, init)`：Ceangail `apiUrl`, giùlain dearbhanan is `accept-language` is till `[status, Uint8Array]`, airson co-phàirtean eadar-obrachaidh bhinreach a dh'fheumas còdan-staid aithneachadh leotha fhèin
- `optPick(opt_li, key)`：Leugh roghainnean suidheachaidh bho liosta `[[cunbhalach, luach], ...]` a rèir òrdugh sgrìobhaidh mu dheireadh

## Cunbhalachan roghainnean suidheachaidh

- `NET_API`：Ro-ràdh prìomh API, sgrìobht le `set(NET_BASE, val)`
- `NET_FETCH`：Funks ghluasaid a dh'aona ghnothach `(url, init) => Promise<Response>`; cuir a-steach `null` airson `fetch` tùsail fhaighinn air ais
- `NET_ON_CAPTCHA`：Funks làimhseachaidh còd-geàrd clàraichte aig `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`：Tilleadh-mearachd coitcheann `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Suidhich ro-ràdh eadar-aghaidh coitcheann, bogsa-làithe còd-geàrd is rabhadh mearachd
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
