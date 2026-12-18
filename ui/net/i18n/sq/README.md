# Konfigurim global i rrjetit dhe ndërfaqeve

Modul i lehtë për konfigurim global dhe mjete dërgimi kërkesash, i bazuar në `@i18n.site/icode/hix/net.js`, i cili nuk e modifikon `globalThis.fetch`.

- `netConf(opt_li)`: Konfiguron parafiksin global të API-së, shtresën e transmetimit, përpunuesin e kodit të verifikimit dhe kthimin për gabime, sipas liste tuple-ash `[konstante_çelësi, vlerë]`
- `apiUrl(path)`: Bashkon rrugën relative te parafiksi global `NET_API` (`CONF[NET_BASE]`); adresat e plotë kthehen siç janë
- `fReq` / `fTxt` / `fJson` / `fBin`: Në mënyrë të parazgjedhur përcjellin besueshmërinë dhe shtojnë automatikisht kokën aktuale të gjuhës `@webc.site/i18n`, `accept-language`; në rast dështimi të rrjetit ose gjendjeje jo-suksesore, aktivizojnë automatikisht `NET_ON_ERR`
- `fRaw(url, init)`: Bashkon `apiUrl`, përcjell besueshmërinë dhe `accept-language`, pastaj kthen `[status, Uint8Array]`, i cili përdoret nga komponentët e ndërveprimit binar që duhet t'i dallojnë vetë kodet e gjendjes
- `optPick(opt_li, key)`: Lexon një element konfigurimi nga lista `[[çelës, vlerë], ...]`, sipas rendit të mbishkrimit

## Konstantet e elementeve të konfigurimit

- `NET_API`: Parafiksi kryesor i API-së; shkruhet me `set(NET_BASE, val)`
- `NET_FETCH`: Funksion i personalizuar transmetimi `(url, init) => Promise<Response>`; kalimi i `null`-it e rikthen `fetch`-in origjinal
- `NET_ON_CAPTCHA`: Funksion i përpunimit të kodit të verifikimit i cili regjistrohet me `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Kthim global për gabime `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfiguro parafiksin global të ndërfaqes, dritaren pop-up të kodit të verifikimit dhe njoftimet e gabimeve
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
