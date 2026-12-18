# Cyfluniad rhwydwaith a rhyngwynebau cyffredinol

Modiwl ysgafn o gyfluniad cyffredinol ac offer gofynion yn seiliedig ar `@i18n.site/icode/hix/net.js`, heb newid `globalThis.fetch`.

- `netConf(opt_li)`: Cyfluniwch ragflaen API cyffredinol, haen drosglwyddo, prosesydd cod cadarnhad a chylchdroiad camgymeriad yn ôl rhestr o driplau `[cysonyn allwedd, gwerth]`
- `apiUrl(path)`: Ychwanegwch y llwybr cymharol at ragflaen cyffredinol `NET_API` (`CONF[NET_BASE]`), a dychwelir yr absoliwt fel y mae
- `fReq` / `fTxt` / `fJson` / `fBin`: Yn ddiofyn, anfonir ymddiriedaethau a chyflenir pennawd iaith `@webc.site/i18n` presennol `accept-language` yn awtomatig; camgymeriad rhwydwaith neu statws nad yw'n llwyddiannus ysgogir `NET_ON_ERR` yn awtomatig
- `fRaw(url, init)`: Ychwanegir `apiUrl`, anfonir ymddiriedaethau a `accept-language`, a dychwelir `[status, Uint8Array]` ar gyfer cydrannau rhyngweithio binaraidd sydd angen gwahaniaethu codau statws yn annibynnol
- `optPick(opt_li, key)`: Darllenir eitem cyfluniad o restr `[[allwedd, gwerth], ...]` yn ôl trefn drosysgrifio ddiweddaraf

## Cysonion eitemau cyfluniad

- `NET_API`: Ragflaen API prif; ysgrifennir i `set(NET_BASE, val)`
- `NET_FETCH`: Ffwythiant drosglwyddo arfaethedig `(url, init) => Promise<Response>`; pasio `null` i adfer `fetch` gwreiddiol
- `NET_ON_CAPTCHA`: Ffwythiant prosesu cod cadarnhad a gofnodir gyda `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Cylchdroiad camgymeriad cyffredinol `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Cyfluniwch ragflaen rhyngwyneb cyffredinol, ffenestr pop-up cod cadarnhad a hysbysiad camgymeriad
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
