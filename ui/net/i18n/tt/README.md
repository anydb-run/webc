# Глобаль челтәр һәм интерфейс көйләүләре

`@i18n.site/icode/hix/net.js` нигезендәге җиңел глобаль көйләү һәм сорау коралы модуле, `globalThis.fetch` үзгәртелми.

- `netConf(opt_li)`：`[күрсәткеч даимие, кыйммәт]` кортежлары исемлеге буенча глобаль API префиксын, күчерү катламын, капча эшкәртүчесен һәм хата кайтару функциясен көйли
- `apiUrl(path)`：салыштырмалы юлны глобаль `NET_API` (`CONF[NET_BASE]`) префиксына куша, абсолют адресны үзгәртмичә кайтара
- `fReq` / `fTxt` / `fJson` / `fBin`：стандарт рәвештә дәләт мәгълүматларын йөртә һәм хәзерге `@webc.site/i18n` теле өчен `accept-language` башын автомат рәвештә өсти; челтәр яки уңышсыз хәл булганда `NET_ON_ERR` автомат рәвештә эшкә алына
- `fRaw(url, init)`：`apiUrl` юлын куша, дәләт мәгълүматларын һәм `accept-language` башын йөртә һәм `[status, Uint8Array]` кайтара; хата кодларын үзе аерырга тиешле бинар үзара эшләшү компонентлары өчен кулланыла
- `optPick(opt_li, key)`：`[[күрсәткеч, кыйммәт], ...]` исемлегеннән соңгы язу өстенлеге тәртибендә көйләү элементын укый

## Көйләү элементларының даимиләре

- `NET_API`：төп API префиксы, `set(NET_BASE, val)` белән языла
- `NET_FETCH`：үзгәртеп корылган күчерү функциясе `(url, init) => Promise<Response>`; `null` тапшырылганда оригинал `fetch` кайтарыла
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)` белән теркәлгән капча эшкәртү функциясе
- `NET_ON_ERR`：глобаль хата кайтару функциясе `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Глобаль интерфейс префиксын, капча тәрәзәсен һәм хата белдерүләрен көйләү
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
