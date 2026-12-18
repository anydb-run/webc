# Globale netwerk- en interfaceconfiguratie

Een lichtgewicht module voor globale configuratie en verzoektools, gebaseerd op `@i18n.site/icode/hix/net.js`, zonder `globalThis.fetch` aan te passen.

- `netConf(opt_li)`: configureert globale API-prefixen, de transportlaag, captcha-verwerkers en fouten-callbacks op basis van een lijst met `[sleutelconstante, waarde]`-tupels
- `apiUrl(path)`: voegt relatieve paden samen met de globale `NET_API`-prefix (`CONF[NET_BASE]`); absolute adressen worden ongewijzigd geretourneerd
- `fReq` / `fTxt` / `fJson` / `fBin`: sturen standaard cookies mee en voegen automatisch de huidige `@webc.site/i18n`-taalheader `accept-language` toe; bij netwerk- of niet-succesvolle statussen wordt automatisch `NET_ON_ERR` getriggerd
- `fRaw(url, init)`: voegt `apiUrl` samen, stuurt cookies en `accept-language` mee en retourneert `[status, Uint8Array]`, voor binaire interactiecomponenten die zelf de statuscodes moeten onderscheiden
- `optPick(opt_li, key)`: leest een configuratie-item uit een lijst van `[[sleutel, waarde], ...]` volgens de volgorde waarin latere waarden eerdere overschrijven

## Constanten voor configuratie-items

- `NET_API`: de hoofd-API-prefix; schrijf naar `set(NET_BASE, val)`
- `NET_FETCH`: een aangepaste transportfunctie `(url, init) => Promise<Response>`; geef `null` door om terug te keren naar de native `fetch`
- `NET_ON_CAPTCHA`: de captcha-verwerkingsfunctie die wordt geregistreerd via `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: de globale fouten-callback `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configureer de globale interfaceprefix, captcha-popup en foutmeldingen
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
