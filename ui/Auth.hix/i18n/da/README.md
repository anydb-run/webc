# Når RPC kræver login, åbnes loginboksen automatisk

Kør `webc add Auth.hix` for at installere [Auth](https://webc.site/zh/ui/Auth) og RPC-adapteren. Når hele sitet allerede har kaldt [api'ens init(url)](https://webc.site/zh/ui/api), skal du blot initialisere kontostyringen og vælge loginmetode; popup-bindingen behøver ikke gentages.

## Separat integration

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Returneringsværdier fra konto-API'et

Adapteren bruger direkte [Auths konto-API](https://webc.site/zh/ui/Auth). Ved integration af den genererede RPC er resultaterne efter en vellykket kaldning af hver funktion som følger.

- `accountLi()` returnerer en liste bestående af `[uid, name, state, method, account?, avatar?]`. En tom liste returneres som `[]`. For tredjepartskonti er `method` platformens ID, mens platformens navn oversættes af frontenden. Den valgfrie `avatar` er adressen til profilbilledet.
- `loginEmail(email, password)` og `switchAccount(uid)` returnerer `[uid, name]`. Login med mobiladgangskode, SMS og tredjepartstjenester bruger samme format.
- `signout(uid)`, `signoutAll()` og `forget(uid)` returnerer `ACCEPTED` (1). Afviste operationer returnerer `REJECTED` (0), mens et ikke-registreret konto ved login returnerer `NOT_REGISTERED` (-1). Anomalier i anmodningen udløser en undtagelse direkte.

## Login-popup'en og den oprindelige anmodning

- `authHix()` binder `authDialog` til RPC. Ved brug af en brugerdefineret popup kaldes `init(dialog)`. Begge metoder returnerer en unregister-funktion.
- `dialog()` returnerer `[result, close]`. Ved vellykket login giver `await result` `[uid, name]`, mens lukning giver `false`. `close()` lukker kun brugerfladen; den allerede indsendte login fortsætter.
- Når `NeedSignin` modtages, deler samtidige anmodninger én popup. Hver anmodning fejler fortsat med sin oprindelige status, og efter vellykket login afgør forretningslogikken, om anmodningen skal gentages. Hvis kontostyringen ikke er initialiseret, vises der ingen popup.
- Når der skiftes site, kaldes `offDialog()` for at lukke popup'en og fjerne bindingen. Derefter kaldes `offEmail()`, `offAccounts()` og `offRpc()` for at frigive de øvrige konfigurationer.
