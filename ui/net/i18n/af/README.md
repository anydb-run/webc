# Globale netwerk- en koppelvlakkonfigurasie

'n Ligte globale konfigurasie- en versoek-hulpmiddelmodule gebaseer op `@i18n.site/icode/hix/net.js`, sonder om `globalThis.fetch` te wysig.

- `netConf(opt_li)`: Konfigureer die globale API-voorvoegsel, oordraglaag, CAPTCHA-verwerker en foutterugroep volgens 'n lys van `[konstante sleutel, waarde]`-tuples
- `apiUrl(path)`: Voeg relatiewe paaie by die globale `NET_API`-voorvoegsel (`CONF[NET_BASE]`); absolute adresse word onveranderd teruggegee
- `fReq` / `fTxt` / `fJson` / `fBin`: Stuur standaard geloofwaardigheidsdata en voeg outomaties die huidige `@webc.site/i18n`-taalkop `accept-language` by; netwerk- of nie-suksesvolle toestande aktiveer outomaties `NET_ON_ERR`
- `fRaw(url, init)`: Voeg `apiUrl` by, stuur geloofwaardigheidsdata en `accept-language`, en gee `[status, Uint8Array]` terug; vir binêre interaksiekomponente wat self staatkode moet onderskei
- `optPick(opt_li, key)`: Lees konfigurasie-items uit `[[sleutel, waarde], ...]`-lyste; laaste skrywing wens

## Konfigurasie-itemkonstantes

- `NET_API`: Die hoof-API-voorvoegsel; skryf met `set(NET_BASE, val)`
- `NET_FETCH`: 'n Pasgemaakte oordragfunksie `(url, init) => Promise<Response>`; gee `null` oor om die oorspronklike `fetch` te herstel
- `NET_ON_CAPTCHA`: Die CAPTCHA-verwerkingsfunksie wat aan `set(ON_CAPTCHA, fn)` geregistreer word
- `NET_ON_ERR`: Die globale foutterugroep `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Konfigureer die globale koppelvlakvoorvoegsel, CAPTCHA-pop-up en foutboodskappe
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
