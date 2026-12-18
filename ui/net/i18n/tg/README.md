# Танзими умумии шабака ва интерфейсҳо

Модули саҳол барои танзими умумӣ ва корбории давъатҳо, асосёфта бар `@i18n.site/icode/hix/net.js`, ки `globalThis.fetch`-ро тағйир намедиҳад.

- `netConf(opt_li)`: бо рӯйхати кортезҳо `[доимӣ, қимат]` префикси API-и умумӣ, қабати интиқол, коркунандаи CAPTCHA ва бозгашти хатогиро танзим мекунад
- `apiUrl(path)`: роҳи нисбатиро ба префикси `NET_API` (`CONF[NET_BASE]`) пайваст мекунад; суроғаи мутлақ бидуни тағйир бармегарад
- `fReq` / `fTxt` / `fJson` / `fBin`: бо credentials ба таври пешфарз, худкор сарвазии забони `accept-language`-и ҷории `@webc.site/i18n`-ро илова мекунад; ҳолати шабакаӣ ё ноком худкор `NET_ON_ERR`-ро фаъол мекунад
- `fRaw(url, init)`: `apiUrl`-ро пайваст мекунад, бо credentials ва `accept-language` иҷро мешавад ва `[status, Uint8Array]`-ро бармегарад; барои ҷузъҳои байнарӣ, ки худ коди ҳолатро муайян мекунанд
- `optPick(opt_li, key)`: аз рӯйхати `[[коди доимӣ, қимат], ...]` параметрро бо тартиби ҷойгиркунии охирин мехонад

## Доимиҳои танзимот

- `NET_API`: префикси асосии API, ба `set(NET_BASE, val)` навишта мешавад
- `NET_FETCH`: функсияи худии интиқол `(url, init) => Promise<Response>`; бо гузаштани `null` функсияи аслии `fetch` барқарор мешавад
- `NET_ON_CAPTCHA`: функсияи коркунандаи CAPTCHA, ки ба `set(ON_CAPTCHA, fn)` сабт карда мешавад
- `NET_ON_ERR`: бозгашти хатогии умумӣ `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Танзими префикси умумии интерфейсҳо, ҷанбаи CAPTCHA ва огоҳноки хатогӣ
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
