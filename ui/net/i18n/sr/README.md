# Глобална мрежна и конфигурација интерфејса

Лекти глобални модул за конфигурацију и алатке за захтеве заснован на `@i18n.site/icode/hix/net.js`, без измене `globalThis.fetch`.

- `netConf(opt_li)`: конфигурише глобални API префикс, транспортни слој, процесор капче кода и повратни позив за грешке на основу листе кортежа `[константа кључа, вредност]`
- `apiUrl(path)`: додаје релативни пут до глобалног префикса `NET_API` (`CONF[NET_BASE]`), апсолутне адресе враћа непромењене
- `fReq` / `fTxt` / `fJson` / `fBin`: подразумевано шаљу поверења и аутоматски додају текуће језичко заглавље `@webc.site/i18n` (`accept-language`), мрежно или неуспешно стање аутоматски покреће `NET_ON_ERR`
- `fRaw(url, init)`: додаје `apiUrl`, шаље поверења и `accept-language`, враћа `[status, Uint8Array]`, за компоненте бинарне интеракције које самостално разликују кодове стања
- `optPick(opt_li, key)`: чита конфигурациону ставку из листе `[[кључ, вредност], ...]` према редоследу преписивања (познији записи преписују раније)

## Константе конфигурационих ставки

- `NET_API`: главни API префикс, уписује се помоћу `set(NET_BASE, val)`
- `NET_FETCH`: корисничка транспортна функција `(url, init) => Promise<Response>`, уносом `null` враћа се изворни `fetch`
- `NET_ON_CAPTCHA`: функција за обраду капче кода регистрована преко `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: глобални повратни позив за грешке `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Конфигуришите глобални префикс интерфејса, искочни прозор за капче код и поруке о грешкама
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
