# När RPC kräver inloggning, öppna inloggningsfönstret automatiskt

Kör `webc add Auth.hix` för att installera [Auth](https://webc.site/zh/ui/Auth) och RPC-adaptern. När [api:s init(url)](https://webc.site/zh/ui/api) redan har anropats på hela webbplatsen behöver du bara initiera kontohanteringen och välja inloggningsmetod – det är inte nödvändigt att binda popup-fönstret igen.

## Fristående anslutning

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Kontogränssnittets återvärdemärken

Adaptern använder [Auths kontogränssnitt](https://webc.site/zh/ui/Auth) direkt. När den genererade RPC:n ansluts är följande de olika funktionernas resultat efter lyckat anrop.

- `accountLi()` returnerar en array bestående av `[uid, name, state, method, account?, avatar?]`. En tom lista returneras som `[]`. För tredjepartskonton är `method` plattformens ID, och plattformsnamnet översätts i frontend. Den valfria `avatar` är adressen till profilbilden.
- `loginEmail(email, password)` och `switchAccount(uid)` returnerar `[uid, name]`. Mobil lösenkod, SMS och tredjepartsinloggning använder också detta format.
- `signout(uid)`, `signoutAll()` och `forget(uid)` returnerar `ACCEPTED` (1). Vid nekad åtgärd returneras `REJECTED` (0), och om kontot inte är registrerat vid inloggning returneras `NOT_REGISTERED` (-1). Vid undantag i anropet kastas det direkt.

## Inloggningspopup och ursprungligt anrop

- `authHix()` binder `authDialog` till RPC. Vid anpassad popup anropas `init(dialog)`. Båda sätten returnerar en avregistreringsfunktion.
- `dialog()` returnerar `[result, close]`. Vid lyckad inloggning ger `await result` `[uid, name]`, och vid stängning returneras `false`. `close()` stänger endast gränssnittet; redan inskickad inloggning fortsätter att exekveras.
- När `NeedSignin` tas emot delar samtidiga anrop ett gemensamt popup-fönster. Varje anrop misslyckas fortfarande med sitt ursprungliga tillstånd, och efter lyckad inloggning avgör affärslogiken om anropet ska göras om. Om kontohanteringen inte har initierats visas inget popup-fönster.
- När webbplatsen växlas anropas `offDialog()` för att stänga popup-fönstret och avbryta bindningen. Anropa därefter `offEmail()`, `offAccounts()` och `offRpc()` för att frigöra övriga konfigurationer.
