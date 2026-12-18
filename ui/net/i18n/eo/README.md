# Ĝenerala retaj kaj interfaca agordo

Malpeza modulo por ĝenerala agordo kaj petiloj bazita sur `@i18n.site/icode/hix/net.js`, sen modifi `globalThis.fetch`.

- `netConf(opt_li)`: Agordas la ĝeneralan API-prefikson, transdistan tavolon, kaptĉifran prilaboranton kaj erarreturilon laŭ listo de duparoj `[ŝlosila konstanto, valoro]`
- `apiUrl(path)`: Kunigas relativan vojon kun la ĝenerala `NET_API`-prefikso (`CONF[NET_BASE]`); absolutan adreson ĝi redonas senŝanĝe
- `fReq` / `fTxt` / `fJson` / `fBin`: Defaŭlte kunportas identigilojn kaj aŭtomate aldonas la aktualan lingvan kapon `accept-language` de `@webc.site/i18n`; ĉe retaj aŭ nesukcesaj statoj ili aŭtomate aktivigas `NET_ON_ERR`
- `fRaw(url, init)`: Kunigas per `apiUrl`, kunportas identigilojn kaj `accept-language`, kaj redonas `[status, Uint8Array]` por binaraj interagaj komponantoj, kiuj devas mem distingi statokodojn
- `optPick(opt_li, key)`: El listo `[[ŝlosilo, valoro], ...]` legas agordan elementon laŭ la ordo, en kiu postaj valoroj superverkas antaŭajn

## Konstantoj de agordaj elementoj

- `NET_API`: Ĉefa API-prefikso; skribu per `set(NET_BASE, val)`
- `NET_FETCH`: Persona transdista funkcio `(url, init) => Promise<Response>`; transdonu `null` por reveni al la originala `fetch`
- `NET_ON_CAPTCHA`: Kaptĉifra prilabora funkcio registrita per `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Ĝenerala erarreturilo `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Agordu la ĝeneralan interfacan prefikson, la kaptĉifran pop-upon kaj erarajn mesaĝojn
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
