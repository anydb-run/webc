# Globālie tīkla un saskarnes iestatījumi

Ņemot par pamatu `@i18n.site/icode/hix/net.js`, šis ir viegls globālo iestatījumu un pieprasījumu rīku modulis, kas nemaina `globalThis.fetch`.

- `netConf(opt_li)`: konfigurē globālos API prefiksus, transporta slāni, verifikācijas kodu apstrādātājus un kļūdu atgriešanās funkcijas, izmantojot `[atslēgas konstante, vērtība]` kārbiņu sarakstu
- `apiUrl(path)`: pievieno relatīvo ceļu globālajam `NET_API` (`CONF[NET_BASE]`) prefiksam, bet absolūtos adreses atgriež nemainītus
- `fReq` / `fTxt` / `fJson` / `fBin`: pēc noklusējuma nosūta autentifikācijas datus un automātiski pievieno pašreizējo `@webc.site/i18n` valodas galveno virsrakstu `accept-language`; tīkla vai neveiksmīgas atbildes gadījumā automātiski izraisa `NET_ON_ERR`
- `fRaw(url, init)`: pievieno `apiUrl`, nosūta autentifikācijas datus un `accept-language`, atgriežot `[status, Uint8Array]`, lai to izmantotu binārajās mijiedarbības komponentēs, kurām pašām jānošķir statusa kodi
- `optPick(opt_li, key)`: no `[[atslēga, vērtība], ...]` saraksta nolasīta konfigurācijas vērtība, ņemot vērā pēdējā rakstīšanas pārklāšanās secību

## Konfigurācijas elementu konstantes

- `NET_API`: galvenais API prefikss, iestatāms ar `set(NET_BASE, val)`
- `NET_FETCH`: pielāgota transporta funkcija `(url, init) => Promise<Response>`; norādot `null`, tiek atjaunota sākotnējā `fetch`
- `NET_ON_CAPTCHA`: verifikācijas kodu apstrādes funkcija, kas reģistrēta ar `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: globālā kļūdu atgriešanās funkcija `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurējiet globālos saskarnes prefiksus, verifikācijas kodu uznirstošo logu un kļūdu paziņojumus
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
