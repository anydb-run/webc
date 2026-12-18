# Socraíocht uilechoiteanna líonra agus comhéadain

Modúl éadrom socraíochta uilechoiteanna agus uirlisí iarratas bunaithe ar `@i18n.site/icode/hix/net.js`, gan `globalThis.fetch` a mhodhnú.

- `netConf(opt_li)`: Socraíonn roimhréamhábhar API uilechoiteanna, an tsraith iompair, próiseálaithe cóid fhíoraithe agus fónóin earráide de réir liosta d'iontaobhanna `[tairiseán, luach]`
- `apiUrl(path)`: Comhcheanglaíonn conair choibhneasta le roimhréamhábhar uilechoiteann `NET_API` (`CONF[NET_BASE]`); filleann sé seoltaí iomlána gan athrú
- `fReq` / `fTxt` / `fJson` / `fBin`: Tugann creidiúnais leat mar ghnáthshocruithe agus cuirtear an ceann teanga reatha `@webc.site/i18n` `accept-language` leis go huathoibríoch; má theipeann ar an nglaoch líonra nó mura bhfuil an stádas rathúil, spreagtar `NET_ON_ERR` go huathoibríoch
- `fRaw(url, init)`: Comhcheanglaíonn sé `apiUrl`, tugann creidiúnais agus `accept-language` leat, agus filleann sé `[status, Uint8Array]` chun úsáid le comhpháirteacha idirghníomhaíochta dháta a bhfuil orthu na códanna stádais a idirdhealú leo féin
- `optPick(opt_li, key)`: Léann eilimint socraíochta ó liosta `[[tairiseán, luach], ...]` de réir an ordais ina ndéantar na luachanna níos déanaí a chur thar na seanluachanna

## Tairisigh socraíochta

- `NET_API`: Roimhréamhábhar príomh-API; scríobhtar le `set(NET_BASE, val)`
- `NET_FETCH`: Feidhm iompair saincheaptha `(url, init) => Promise<Response>`; cuir `null` isteach chun `fetch` bunaidh a athbhunú
- `NET_ON_CAPTCHA`: Feidhm próiseála cóid fhíoraithe a chláraítear le `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Fónóin earráide uilechoiteann `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Socraigh roimhréamhábhair comhéadain uilechoiteanna, pop-up cóid fhíoraithe agus comhairliúchán earráide
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
