# Глобальна мережева та інтерфейсна конфігурація

Легкий глобальний модуль конфігурації та інструментів запитів, що базується на `@i18n.site/icode/hix/net.js`, не змінює `globalThis.fetch`.

- `netConf(opt_li)`: конфігурує глобальний префікс API, транспортний шар, обробник CAPTCHA та зворотний виклик помилок за списком кортежів `[константа ключа, значення]`
- `apiUrl(path)`: дописує відносний шлях до глобального префікса `NET_API` (`CONF[NET_BASE]`), абсолютні адреси повертає без змін
- `fReq` / `fTxt` / `fJson` / `fBin`: за замовчуванням передає облікові дані та автоматично додає поточний заголовок мови `accept-language` з `@webc.site/i18n`, мережевий або нестандартний стан автоматично запускає `NET_ON_ERR`
- `fRaw(url, init)`: дописує `apiUrl`, передає облікові дані та `accept-language` і повертає `[status, Uint8Array]`, для компонентів бінарного обміну, що потребують самостійного розмежування кодів стану
- `optPick(opt_li, key)`: читає параметри конфігурації зі списку `[[ключ, значення], ...]` за принципом «останнє записане перекриває»

## Константи параметрів конфігурації

- `NET_API`: головний префікс API, записується через `set(NET_BASE, val)`
- `NET_FETCH`: власна функція транспорту `(url, init) => Promise<Response>`, передача `null` відновлює нативний `fetch`
- `NET_ON_CAPTCHA`: обробник CAPTCHA, реєструється через `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: глобальний зворотний виклик помилок `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Конфігурує глобальний префікс інтерфейсу, вікно CAPTCHA та сповіщення про помилки
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
