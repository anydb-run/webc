# Almenn net- og tengilakningar

Þessi léttvægi eining fyrir almenna stillingar og beiðnir byggist á `@i18n.site/icode/hix/net.js` og breytir ekki `globalThis.fetch`.

- `netConf(opt_li)`: Stillir almennt API-forskeyti, flutningslög, vinnslu staðfestingarkóða og villuviðbrot út frá lista af `[lykilfasti, gildi]`-tvíundum
- `apiUrl(path)`: Sameinar hlutbundið slóð við almennt `NET_API`-forskeyti (`CONF[NET_BASE]`), en skilar algerum slóðum óbreyttum
- `fReq` / `fTxt` / `fJson` / `fBin`: Sendast sjálfgefna með auðkennum og fylgja jafnframt núverandi tungumálshausi `accept-language` frá `@webc.site/i18n`. Netvilla eða ógildisástand virkjar sjálfkrafa `NET_ON_ERR`
- `fRaw(url, init)`: Sameinar `apiUrl`, sendir með auðkennum og `accept-language` og skilar `[status, Uint8Array]` fyrir tvíundareiningar sem þurfa að greina á staðgildi sjálfar
- `optPick(opt_li, key)`: Lesur stillingu úr lista af `[[lykil, gildi], ...]` samkvæmt því að síðasta skráning yfirskrifar fyrri

## Fastar í stillingum

- `NET_API`: Aðalforskeyti API; stillið með `set(NET_BASE, val)`
- `NET_FETCH`: Sérsniðin flutningsfall `(url, init) => Promise<Response>`; sendið `null` til að endurheimta upprunalegt `fetch`
- `NET_ON_CAPTCHA`: Staðfestingarkóðavinnslufall sem skráið með `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Almenna villuviðbrotið `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Stillið almennt API-forskeyti, sprettiglugga fyrir staðfestingarkóða og villutilkynningar
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
