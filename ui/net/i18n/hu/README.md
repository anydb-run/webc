# Globális hálózati és interfészkonfiguráció

A `@i18n.site/icode/hix/net.js` alapú, könnyű globális konfigurációs és kéréskezelő modul, amely nem módosítja a `globalThis.fetch` függvényt.

- `netConf(opt_li)`: globális API-előtagok, transzportréteg, hitelesítő kód kezelő és hiba-visszahívás konfigurálása `[kulcs-állandó, érték]` tuple-lista alapján
- `apiUrl(path)`: a relatív elérési utat hozzácsatolja a globális `NET_API` (`CONF[NET_BASE]`) előtaghoz; az abszolút címeket változatlanul visszaadja
- `fReq` / `fTxt` / `fJson` / `fBin`: alapértelmezés szerint hitelesítő adatokat visznek, és automatikusan hozzácsatolják az aktuális `@webc.site/i18n` nyelvfejlécet (`accept-language`); hálózati vagy sikertelen állapot esetén automatikusan aktiválják a `NET_ON_ERR`-t
- `fRaw(url, init)`: összeépíti az `apiUrl`-t, hitelesítő adatokat és `accept-language` fejlécet visz, majd `[status, Uint8Array]` értéket ad vissza; olyan bináris interfészkomponensek számára, amelyek saját maguk állapítják meg az állapotkódot
- `optPick(opt_li, key)`: az `[[kulcs, érték], ...]` listából a konfigurációs elemeket az utolsó írás szerinti felülírási sorrendben olvassa ki

## Konfigurációs elemek állandói

- `NET_API`: a fő API-előtag; a `set(NET_BASE, val)` hívással írható be
- `NET_FETCH`: egyéni transzportfüggvény `(url, init) => Promise<Response>`; `null` átadása esetén visszaáll az eredeti `fetch`
- `NET_ON_CAPTCHA`: a `set(ON_CAPTCHA, fn)` által regisztrált hitelesítő kódkezelő függvény
- `NET_ON_ERR`: globális hiba-visszahívás `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Globális interfész-előtag, hitelesítő kód felugró ablak és hibaüzenet konfigurálása
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
