# Global netværks- og grænsefladekonfiguration

Let globalt konfigurations- og anmodningsværktøjsmodule baseret på `@i18n.site/icode/hix/net.js`, ændrer ikke `globalThis.fetch`.

- `netConf(opt_li)`: Konfigurerer globalt API-præfiks, transportlag, captcha-behandler og fejlcallback efter `[nøglekonstant, værdi]`-tupelliste
- `apiUrl(path)`: Sætter den relative sti sammen med det globale `NET_API`-præfiks (`CONF[NET_BASE]`), absolute adresser returneres uændret
- `fReq` / `fTxt` / `fJson` / `fBin`: Bærer som standard legitimationer og vedhænger automatisk den aktuelle `@webc.site/i18n`-sprogheader `accept-language`; netværks- eller ikke-lykket status udløser automatisk `NET_ON_ERR`
- `fRaw(url, init)`: Sætter `apiUrl` sammen, bærer legitimationer og `accept-language` og returnerer `[status, Uint8Array]` til binære interaktionskomponenter, der skal skelne statuskoder selv
- `optPick(opt_li, key)`: Læser konfigurationsposter fra `[[nøgle, værdi], ...]`-listen i sen-skriver-overskriver-rækkefølge

## Konfigurationskonstanter

- `NET_API`: Hoved-API-præfiks, skrives til `set(NET_BASE, val)`
- `NET_FETCH`: Brugerdefineret transportfunktion `(url, init) => Promise<Response>`, indsend `null` for at gendanne den native `fetch`
- `NET_ON_CAPTCHA`: Captcha-behandlerfunktion registreret i `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Global fejlcallback `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurer globalt grænsefladepræfiks, captcha-popup og fejlmeddelelse
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
