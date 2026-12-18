# Globálne nastavenia siete a rozhraní

Ľahký modul globálneho nastavenia a nástrojov na odosielanie požiadaviek založený na `@i18n.site/icode/hix/net.js`, ktorý neupravuje `globalThis.fetch`.

- `netConf(opt_li)`: nakonfiguruje globálne predpony API, transportnú vrstvu, spracovateľov overovacích kódov a volania spätnej väzby chýb podľa zoznamu dvojíc `[konštanta kľúča, hodnota]`
- `apiUrl(path)`: spojí relatívnu cestu s globálnou predponou `NET_API` (`CONF[NET_BASE]`), absolútne adresy vráti bez úprav
- `fReq` / `fTxt` / `fJson` / `fBin`: predvolene odosielajú poverenia a automaticky pridávajú aktuálnu jazykovú hlavicu `accept-language` z `@webc.site/i18n`; pri zlyhaní siete alebo neúspešnom stave automaticky spustia `NET_ON_ERR`
- `fRaw(url, init)`: spojí cestu pomocou `apiUrl`, odosle poverenia a hlavicu `accept-language` a vráti `[status, Uint8Array]` pre binárne interaktívne komponenty, ktoré si vyžadujú samostatné rozlišovanie kódov stavu
- `optPick(opt_li, key)`: prečíta položku nastavenia zo zoznamu `[[kľúč, hodnota], ...]` podľa poradia, v ktorom boli hodnoty naposledy zapísané

## Konštanty položiek nastavenia

- `NET_API`: hlavná predpona API; nastavuje sa pomocou `set(NET_BASE, val)`
- `NET_FETCH`: vlastná transportná funkcia `(url, init) => Promise<Response>`; odoslaním `null` sa obnoví natívny `fetch`
- `NET_ON_CAPTCHA`: funkcia spracovania overovacieho kódu registrovaná pomocou `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: globálne volanie spätnej väzby chýb `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Nakonfigurujte globálnu predponu rozhrania, vyskakovacie okno overovacieho kódu a upozornenia na chyby
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
