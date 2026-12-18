# Global nettverks- og grensesnittkonfigurasjon

Ein lettvektsmodul for global konfigurasjon og forespørselshandtering basert på `@i18n.site/icode/hix/net.js`, utan å endre `globalThis.fetch`.

- `netConf(opt_li)`: Konfigurerer globale API-prefiks, transportlag, captcha-handterar og feiltilbakemeldingar ut frå ei liste med `[nøkkelkonstant, verdi]`-tuplar
- `apiUrl(path)`: Føyer relative stiar til det globale `NET_API`-prefikset (`CONF[NET_BASE]`), medan absolutte adresser blir returnerte uendra
- `fReq` / `fTxt` / `fJson` / `fBin`: Sender som standard med legitimasjon og legg automatisk til det gjeldande språkhovudet `accept-language` frå `@webc.site/i18n`. Nettverksfeil eller ikkje-suksessfulle statusar utløyser automatisk `NET_ON_ERR`
- `fRaw(url, init)`: Føyer saman `apiUrl`, sender med legitimasjon og `accept-language` og returnerer `[status, Uint8Array]` for komponentar med binær interaksjon som treng å skilje statuskodar sjølve
- `optPick(opt_li, key)`: Les konfigurasjonsinnstillingar frå ei liste med `[[nøkkel, verdi], ...]` etter rekkjefølgja der seinare skrivingar overskriv tidlegare

## Konfigurasjonskonstantar

- `NET_API`: Hovudprefikset for API-et; skriv til `set(NET_BASE, val)`
- `NET_FETCH`: Egen transportfunksjon `(url, init) => Promise<Response>`; send `null` for å gå tilbake til opphavleg `fetch`
- `NET_ON_CAPTCHA`: Captcha-handteringsfunksjon som blir registrert med `set(ON_CAPTCHA, fn)`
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

// Konfigurer globalt grensesnittsprefiks, captcha-vindauge og feilmeldingar
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
