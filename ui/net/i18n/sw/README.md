# Usanidi wa Mtandao na Vifaa vya Kuingiliana kwa Globali

Moduli ya zana za usanidi wa globali na ombi iliyo nyepesi inayotegemea `@i18n.site/icode/hix/net.js`, isiyo kubadilisha `globalThis.fetch`.

- `netConf(opt_li)`：Inasahihisha kiini cha API cha globali, tabaka la usafirishaji, mchakataji wa msimbo wa uthibitishaji na kurejea kwa hitilafu kwa kutumia orodha ya mifumo ya `[ufunguo, thamani]`
- `apiUrl(path)`：Huunganisha njia ya ndani na kiini cha `NET_API` cha globali (`CONF[NET_BASE]`), hurudisha anwani kamili bila kubadilika
- `fReq` / `fTxt` / `fJson` / `fBin`：Kwa singi huleta taarifa za uthibitishaji na kuongeza kichwa cha `accept-language` cha lugha ya sasa ya `@webc.site/i18n`; hali ya mtandao au hali isiyo ya mafanikio hufanya `NET_ON_ERR` kufanyika kiotomatiki
- `fRaw(url, init)`：Huunganisha `apiUrl`, huleta taarifa za uthibitishaji na `accept-language`, kisha hurudisha `[status, Uint8Array]` kwa vipengele vya mwingiliano wa binary vinavyohitaji kutofautisha msimbo wa hali wenyewe
- `optPick(opt_li, key)`：Huisoma vipengele vya usanidi kutoka orodha ya `[[ufunguo, thamani], ...]` kwa mpangilio wa kubadilisha cha kufuata

## Vigezo vya Vipengele vya Usanidi

- `NET_API`：Kiini cha kuu cha API, andikwa kwa `set(NET_BASE, val)`
- `NET_FETCH`：Funksia ya usafirishaji iliyobinafsishwa `(url, init) => Promise<Response>`, ukipitisha `null`, hurudisha `fetch` ya asili
- `NET_ON_CAPTCHA`：Funksia ya kushughulikia msimbo wa uthibitishaji inayosajiliwa kwa `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`：Kurejea kwa hitilafu cha globali `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Sanidi kiini cha API cha globali, dirisha la msimbo wa uthibitishaji na taarifa za hitilafu
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
