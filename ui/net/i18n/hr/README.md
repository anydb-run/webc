# Globalna mrežna i sučeljska konfiguracija

Lagani modul za globalnu konfiguraciju i alatke za zahtjeve temeljen na `@i18n.site/icode/hix/net.js`, ne mijenja `globalThis.fetch`.

- `netConf(opt_li)`: konfigurira globalni API prefiks, transportni sloj, procesor CAPTCHA koda i povratni poziv za pogreške prema popisu tuplova `[ključna konstanta, vrijednost]`
- `apiUrl(path)`: spaja relativnu putanju s globalnim prefiksom `NET_API` (`CONF[NET_BASE]`), apsolutne adrese vraća nepromijenjene
- `fReq` / `fTxt` / `fJson` / `fBin`: zadano prilaže vjerodajnice i automatski dodaju trenutni jezični zaglavak `accept-language` iz `@webc.site/i18n`; mrežni ili neuspješni status automatski pokreće `NET_ON_ERR`
- `fRaw(url, init)`: spaja `apiUrl`, prilaže vjerodajnice i `accept-language` te vraća `[status, Uint8Array]`, namijenjeno binarnim interakcijskim komponentama koje same razlikuju kodove stanja
- `optPick(opt_li, key)`: iz popisa `[[ključ, vrijednost], ...]` čita konfiguracijsku stavku prema redoslijedu naknadnog prepisivanja

## Konstante konfiguracijskih stavki

- `NET_API`: glavni API prefiks, upisuje se putem `set(NET_BASE, val)`
- `NET_FETCH`: prilagođena transportna funkcija `(url, init) => Promise<Response>`; proslijeđivanjem `null` vraća se izvorni `fetch`
- `NET_ON_CAPTCHA`: funkcija za obradu CAPTCHA koda registrirana putem `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: globalni povratni poziv za pogreške `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurirajte globalni prefiks sučelja, iskačući prozor za CAPTCHA kod i poruke o pogreškama
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
