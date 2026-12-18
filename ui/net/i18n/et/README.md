# Üldvõrgu ja liidese konfiguratsioon

`@i18n.site/icode/hix/net.js` põine kergekaaluline üldine konfiguratsiooni- ja päringutööriistamoodul, mis ei muuda `globalThis.fetch`-i.

- `netConf(opt_li)`: konfigureerib globaalse API eesliite, transpordikihi, kontrollkoodi töötleja veakäsitluse vastavalt `[võtme konstant, väärtus]` tuplite loendile
- `apiUrl(path)`: ühendab suhtelise tee globaalse `NET_API` (`CONF[NET_BASE]`) eesliitega; absoluutse aadressi tagastab muutumatuna
- `fReq` / `fTxt` / `fJson` / `fBin`: kannavad vaikimisi kaasa autentimistõendid ja lisavad automaatselt aktuaalse `@webc.site/i18n` keelepäise `accept-language`; võrgu- või ebaõnnestunud olek käivitab automaatselt `NET_ON_ERR`
- `fRaw(url, init)`: ühendab `apiUrl`-i, kannab kaasa autentimistõendeid ja `accept-language` ning tagastab `[status, Uint8Array]`, et binaarse interaktsiooni komponendid saaksid olekukoodid ise eristada
- `optPick(opt_li, key)`: loeb konfiguratsioonielemendi loendist `[[võti, väärtus], ...]` hilisema kirjutuse ülekirjutamise järjekorra järgi

## Konfiguratsioonielementide konstandid

- `NET_API`: peamine API eesliide; kirjutatakse `set(NET_BASE, val)`-ga
- `NET_FETCH`: kohandatud transpordifunktsioon `(url, init) => Promise<Response>`; `null`-i edastamine taastab algse `fetch`
- `NET_ON_CAPTCHA`: kontrollkoodi töötlejafunktsioon, mis registreeritakse `set(ON_CAPTCHA, fn)`-ga
- `NET_ON_ERR`: globaalne veakäsitlus `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigureeri globaalne liideseeesliide, kontrollkoodi hüpikaken ja veateated
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
