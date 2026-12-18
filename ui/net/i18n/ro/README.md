# Configurare globală a rețelei și a interfețelor

Modul ușor de configurare globală și utilitare de cerere, bazat pe `@i18n.site/icode/hix/net.js`, care nu modifică `globalThis.fetch`.

- `netConf(opt_li)`: configurează prefixul global de API, stratul de transport, procesorul de coduri de verificare și callback-ul de eroare prin intermediul unei liste de tupluri `[constantă_cheie, valoare]`
- `apiUrl(path)`: adaugă calea relativă la prefixul global `NET_API` (`CONF[NET_BASE]`), adresele absolute sunt returnate neschimbate
- `fReq` / `fTxt` / `fJson` / `fBin`: implicit transmit credențiale și atașează automat antetul de limbă `accept-language` curent de la `@webc.site/i18n`; stările de rețea sau nesucces activează automat `NET_ON_ERR`
- `fRaw(url, init)`: adaugă `apiUrl`, transmite credențiale și `accept-language` și returnează `[status, Uint8Array]`, destinat componentelor de interacțiune binare care trebuie să distingă în mod autonom codurile de stare
- `optPick(opt_li, key)`: citește opțiunile de configurare dintr-o listă `[[cheie, valoare], ...]` în ordinea suprascrierii (ultimul element scris prevalează)

## Constante de configurare

- `NET_API`: prefixul principal de API, scris în `set(NET_BASE, val)`
- `NET_FETCH`: funcție de transport personalizată `(url, init) => Promise<Response>`; la pasarea lui `null` se restaurează `fetch`-ul nativ
- `NET_ON_CAPTCHA`: funcția de procesare a codului de verificare, înregistrată prin `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: callback global de eroare `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configurează prefixul global de interfață, fereastra de verificare a codului și notificarea de eroare
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
