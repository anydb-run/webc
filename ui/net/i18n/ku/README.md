# Rêkxistina Giştî ya Torê û API-yê

Modûla amûrê sivik a rêkxistina giştî û daxwazê li ser `@i18n.site/icode/hix/net.js`, `globalThis.fetch` naguherîne.

- `netConf(opt_li)`: Bi lîsteya cotên `[nîşana berdewî, nirx]` pêşgirên API ya giştî, qata veguhastinê, fonksiyona kaptcha û bingeha xebatê dihewîne
- `apiUrl(path)`: Rêya nêzîkî bi pêşgira `NET_API` (`CONF[NET_BASE]`) ya giştî ve girêdide, adresên mutleq bê guhertin vedigerîne
- `fReq` / `fTxt` / `fJson` / `fBin`: Bi awayê domandî nasnameyê digihîne û serê zimanê `accept-language` a `@webc.site/i18n` bi xweber lê zêde dike, rewşa ne-serkeftî ya torê an xebatê bi xweber `NET_ON_ERR` destpê dike
- `fRaw(url, init)`: `apiUrl` girêdide, nasnameyê û `accept-language` lê zêde dike û `[status, Uint8Array]` vedigerîne, ji bo komponentên du-îlîndar ên ku xwe kodên rewşê cuda dikin tê bikaranîn
- `optPick(opt_li, key)`: Di lîsteya `[[nîşan, nirx], ...]` de bi rêjeya guherîna dawî hûnêrên rêkxistînê dixwîne

## Nîşanên Berdewî yên Rêkxistinê

- `NET_API`: Pêşgira sereke ya API, tê nivîsandin bi `set(NET_BASE, val)`
- `NET_FETCH`: Fonksiyona veguhastinê ya xwezade `(url, init) => Promise<Response>`, dema `null` tê dayîn `fetch` a bingehîn vedigerîne
- `NET_ON_CAPTCHA`: Fonksiyona bingeha kaptcha ku li `set(ON_CAPTCHA, fn)` tê qeydkirin
- `NET_ON_ERR`: Bingeha xebatê ya giştî `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Pêşgirên sereke yên API, pencereya kaptcha û agahdariya xebatê dihewîne
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
