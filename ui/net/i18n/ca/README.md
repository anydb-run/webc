# Configuració global de xarxa i interfícies

Mòdul lleuger de configuració global i eines de sol·licitud basat en `@i18n.site/icode/hix/net.js`, sense modificar `globalThis.fetch`.

- `netConf(opt_li)`: configura el prefix global de l'API, la capa de transport, el processador de codis de verificació i el callback d'errors segons una llista de tuples `[constant_de_clau, valor]`
- `apiUrl(path)`: concatena la ruta relativa al prefix global `NET_API` (`CONF[NET_BASE]`); les adreces absolutes es retornen tal qual
- `fReq` / `fTxt` / `fJson` / `fBin`: per defecte inclouen les credencials i l'encapçalament d'idioma actual d'`@webc.site/i18n`, `accept-language`; en cas d'error de xarxa o estat no satisfactori, activen automàticament `NET_ON_ERR`
- `fRaw(url, init)`: concatena `apiUrl`, inclou les credencials i `accept-language`, i retorna `[status, Uint8Array]` per a components d'interacció binària que necessitin gestionar els codis d'estat per si mateixos
- `optPick(opt_li, key)`: llegeix un element de configuració d'una llista `[[clau, valor], ...]` seguint l'ordre de sobreescriptura

## Constants de configuració

- `NET_API`: prefix principal de l'API; s'estableix amb `set(NET_BASE, val)`
- `NET_FETCH`: funció de transport personalitzada `(url, init) => Promise<Response>`; passar `null` restaura el `fetch` natiu
- `NET_ON_CAPTCHA`: funció de processament de codis de verificació registrada mitjançant `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: callback global d'errors `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Configura el prefix global de les interfícies, el desplegable de codis de verificació i els missatges d'error
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
