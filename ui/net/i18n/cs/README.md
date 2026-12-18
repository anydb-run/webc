# Globální konfigurace sítě a rozhraní

Lehký globální modul konfigurace a nástrojů pro požadavky založený na `@i18n.site/icode/hix/net.js`, nemění `globalThis.fetch`.

- `netConf(opt_li)`: Konfiguruje globální předponu API, transportní vrstvu, zpracování CAPTCHA a chybové volání zpět pomocí seznamu dvojic `[klíčová konstanta, hodnota]`
- `apiUrl(path)`: Připojí relativní cestu k globální předponě `NET_API` (`CONF[NET_BASE]`), absolutní adresu vrátí beze změny
- `fReq` / `fTxt` / `fJson` / `fBin`: Ve výchozím stavu přenáší oprávnění a automaticky přikládá aktuální jazykovou hlavičku `accept-language` z `@webc.site/i18n`, síťová chyba nebo neúspěšný stav automaticky spustí `NET_ON_ERR`
- `fRaw(url, init)`: Slojí `apiUrl`, přenese oprávnění a `accept-language` a vrátí `[status, Uint8Array]`, určeno pro komponenty binární interakce, které si musí stavové kódy rozlišovat samy
- `optPick(opt_li, key)`: Čte konfigurační položku ze seznamu `[[klíč, hodnota], ...]` podle pořadí, kdy pozdější záznamy přepisují dřívější

## Konstanty konfiguračních položek

- `NET_API`: Hlavní předpona API, zapisuje se přes `set(NET_BASE, val)`
- `NET_FETCH`: Vlastní transportní funkce `(url, init) => Promise<Response>`, vložením `null` se obnoví nativní `fetch`
- `NET_ON_CAPTCHA`: Zpracování CAPTCHA registrované přes `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Globální chybové volání zpět `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigurace globální předpony rozhraní, CAPTCHA okna a chybového upozornění
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
