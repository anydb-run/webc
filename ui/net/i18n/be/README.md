# Глобальная наладка сеткі і інтэрфейсаў

Лёгкі модуль глабальнай наладкі і запытаў на аснове `@i18n.site/icode/hix/net.js`, які не змяняе `globalThis.fetch`.

- `netConf(opt_li)`: наладжвае глабальныя прыстаўкі API, транспартны слой, апрацоўшчык кодаў праверкі і зваротныя выклікі памылак паводле спісу кортак `[ключ-канстанта, значэнне]`
- `apiUrl(path)`: далучае адносны шлях да глабальнай прыстаўкі `NET_API` (`CONF[NET_BASE]`), а абсалютныя адрасы вяртае без змен
- `fReq` / `fTxt` / `fJson` / `fBin`: паводле змаўчання перадаюць даныя аўтарызацыі і аўтаматычна далучаюць загаловак `accept-language` для бягучай мовы `@webc.site/i18n`; пры сеткавай памылцы або неўдалым стане аўтаматычна спрацоўвае `NET_ON_ERR`
- `fRaw(url, init)`: далучае `apiUrl`, перадае даныя аўтарызацыі і `accept-language`, вяртае `[status, Uint8Array]` для кампанентаў двайковага ўзаемадзеяння, якім неабходна самастойна адрозніваць коды стану
- `optPick(opt_li, key)`: чытае элемент налады са спісу `[[ключ, значэнне], ...]` у парадку, калі пазнейшыя запісы перакрываюць папярэднія

## Канстанты элементаў наладкі

- `NET_API`: асноўная прыстаўка API; задаецца праз `set(NET_BASE, val)`
- `NET_FETCH`: карыстальніцкая функцыя транспарта `(url, init) => Promise<Response>`; перадача `null` аднаўляе звычайны `fetch`
- `NET_ON_CAPTCHA`: функцыя апрацоўкі кода праверкі, якую рэгіструюць праз `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: глабальны зваротны выклік памылак `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Наладзіць глабальныя прыстаўкі інтэрфейсаў, сплінтэр кода праверкі і паведамленні пра памылкі
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
