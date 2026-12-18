# Sarearen eta interfazeen konfigurazio globala

`@i18n.site/icode/hix/net.js`-an oinarritutako konfigurazio global eta eskaera-tresnen modulu arina; `globalThis.fetch` ez da aldatzen.

- `netConf(opt_li)`: `[gako-konstantea, balioa]` pareen zerrendaren bidez konfiguratu API globalaren aurrizkia, garraio-geruza, egiaztapen-kodearen prozesatzailea eta erroeren itzulerako funtzioa
- `apiUrl(path)`: bide erlatiboa `NET_API` globalaren (`CONF[NET_BASE]`) aurrizkiaz gainbatzen du; helbide absolutuak jatorriz itzultzen dira
- `fReq` / `fTxt` / `fJson` / `fBin`: baliozko kredituak berez dakar eta gaur egungo `@webc.site/i18n` hizkuntzaren `accept-language` burua automatikoki gehitzen du; sareko edo arrakastaezko egoeran `NET_ON_ERR` automatikoki pizten da
- `fRaw(url, init)`: `apiUrl`-rekin bat egiten du, kredituak eta `accept-language` dakartzat, eta `[status, Uint8Array]` itzultzen du; egoera-kodeak berak bereizi behar dituzten binario-interakzio osagaietarako
- `optPick(opt_li, key)`: `[[gako, balioa], ...]` zerrendatik konfigurazio-elementu bat irakurtzen du, azken idazketak aurretikoak gainidatziz

## Konfigurazio-elementuen konstanteak

- `NET_API`: API nagusiaren aurrizkia; `set(NET_BASE, val)` bidez idazten da
- `NET_FETCH`: garraio-funtzo pertsonalizatua `(url, init) => Promise<Response>`; `null` igorrita, jatorrizko `fetch`-era itzultzen da
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)`-ri erregistratutako egiaztapen-kodearen prozesatzeko funtzioa
- `NET_ON_ERR`: erroeren itzulerako funtzio globala `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfiguratu interfaze globalaren aurrizkia, egiaztapen-kodearen leiho flotatzailea eta erroeren mezuak
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
