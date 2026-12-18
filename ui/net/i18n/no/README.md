# Global nettverks- og grensesnittkonfigurasjon

En lettvektsmodul for global konfigurasjon og forespørselsverktøy basert på `@i18n.site/icode/hix/net.js`, uten å endre `globalThis.fetch`.

- `netConf(opt_li)`: Konfigurerer globalt API-prefix, transportlag, captcha-behandler og feiltilbakemelding basert på en `[nøkkelkonstant, verdi]`-tupelliste
- `apiUrl(path)`: Føyer relativ sti til det globale `NET_API`-prefixet (`CONF[NET_BASE]`), absolutte adresser returneres uendret
- `fReq` / `fTxt` / `fJson` / `fBin`: Sender som standard med legitimasjon og legger automatisk til det aktuelle språkhodet `accept-language` fra `@webc.site/i18n`, nettverksfeil eller ikke-lykkede statuskoder utløser automatisk `NET_ON_ERR`
- `fRaw(url, init)`: Føyer til `apiUrl`, sender med legitimasjon og `accept-language`, og returnerer `[status, Uint8Array]` for komponenter som selv må skille mellom statuskoder i binær kommunikasjon
- `optPick(opt_li, key)`: Leser konfigurasjonsverdi fra en `[[nøkkel, verdi], ...]`-liste i skrive-overskrivningsrekkefølge

## Konfigurasjonskonstanter

- `NET_API`: Hoved-API-prefix, skrives med `set(NET_BASE, val)`
- `NET_FETCH`: Tilpasset transportfunksjon `(url, init) => Promise<Response>`, sendes `null` gjenopprettes den opprinnelige `fetch`
- `NET_ON_CAPTCHA`: Cptcha-behandlerfunksjon registrert med `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Global feiltilbakemelding `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurer globalt API-prefix, captcha-vindu og feilmeldinger
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
