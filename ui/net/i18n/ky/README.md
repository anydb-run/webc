# Жалпы тармак жана интерфейстер жөндөөлөрү

`@i18n.site/icode/hix/net.js` негизиндеги жеңил жалпы конфигурация жана сурам куралы модулу; `globalThis.fetch` өзгөртүлбөйт.

- `netConf(opt_li)`：`[туруктуу ачкыч, маани]` кортеждеринин тизмеси боюнча жалпы API префиксин, берүү катмарын, CAPTCHA иштетүүчүнү жана ката кайтарым чакыруусун жөндөйт
- `apiUrl(path)`：салыштырмалуу жолду жалпы `NET_API`（`CONF[NET_BASE]`）префиксине кошот; абсолюттук даректи болсо өзгөртпөй кайтарат
- `fReq` / `fTxt` / `fJson` / `fBin`：дефолттуу түрдө алиякаларды алып жүрүп, учурдагы `@webc.site/i18n` тилинин `accept-language` баш катын автоматтык кошот; тармактык же ийгиликсиз абалда `NET_ON_ERR` автоматтык ишке ашат
- `fRaw(url, init)`：`apiUrl` жолун кошуп, алиякалар менен `accept-language` баш катын алып жүрүп `[status, Uint8Array]` кайтарат; абал коддорун өзүнчө айырмалоону талап кылган бинардык өз ара аракеттенүү компоненттери үчүн колдонулат
- `optPick(opt_li, key)`：`[[ачкыч, маани], ...]` тизмесинен кийин жазылгандын үстөмдүк этүү тартиби боюнча конфигурация элементин окуп алат

## Конфигурация элементтеринин туруктуу маанилери

- `NET_API`：негизги API префикси, `set(NET_BASE, val)` аркылуу жазылат
- `NET_FETCH`：өзгөчө берүү функциясы `(url, init) => Promise<Response>`; `null` өткөрүлсө, түпнуска `fetch` калыбына келтирилет
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` аркылуу катталган CAPTCHA иштетүү функциясы
- `NET_ON_ERR`：жалпы ката кайтарым чакыруусу `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Жалпы интерфейс префиксин, CAPTCHA терезесин жана ката билдирүүсүн жөндөө
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
