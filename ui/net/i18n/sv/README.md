# Global nätverks- och gränssnittskonfiguration

Lättviktigt modul för global konfiguration och anropsverktyg baserat på `@i18n.site/icode/hix/net.js`, utan att ändra `globalThis.fetch`.

- `netConf(opt_li)`: Konfigurerar globalt API-prefix, transportlager, captcha-hanterare och felhanterare enligt en tupellista i formatet `[nyckelkonstant, värde]`
- `apiUrl(path)`: Sätter relativ sökväg framför det globala prefixet `NET_API` (`CONF[NET_BASE]`), medan absoluta adresser returneras oförändrade
- `fReq` / `fTxt` / `fJson` / `fBin`: Skickar som standard med autentiseringsuppgifter och bifogar automatiskt det aktuella språkheadern `accept-language` från `@webc.site/i18n`. Nätverksfel eller icke-lyckad status utlöser automatiskt `NET_ON_ERR`
- `fRaw(url, init)`: Använder `apiUrl`, skickar med autentiseringsuppgifter och `accept-language`, och returnerar `[status, Uint8Array]` för binära interaktionskomponenter som behöver hantera statuskoder själva
- `optPick(opt_li, key)`: Läser konfigurationsvärden från en lista i formatet `[[nyckel, värde], ...]` där senare poster överstiger tidigare

## Konfigurationskonstanter

- `NET_API`: Huvudprefixet för API:et, ställs in med `set(NET_BASE, val)`
- `NET_FETCH`: Anpassad transportfunktion `(url, init) => Promise<Response>`. Skickas `null` återställs till den inbyggda `fetch`
- `NET_ON_CAPTCHA`: Captcha-hanteringsfunktion som registreras via `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Global felhanterare `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurera globalt gränssnittsprefix, captcha-popup och felmeddelanden
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
