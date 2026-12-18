# Keď RPC vyžaduje prihlásenie, automaticky sa otvorí prihlasovacie okno

Spustením `webc add Auth.hix` nainštalujete [Auth](https://webc.site/zh/ui/Auth) a adaptér RPC. Ak sa na celom webe už volá [init(url) API](https://webc.site/zh/ui/api), stačí inicializovať správu účtov a vybrať spôsob prihlásenia – opakované zväzovanie okna nie je potrebné.

## Samostatné napojenie

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Vrátené hodnoty rozhrania účtu

Adaptér priamo používa [rozhranie účtu Auth](https://webc.site/zh/ui/Auth). Pri napojení generovaného RPC sú výsledky jednotlivých funkcií po úspešnom vykonaní nasledovné.

- `accountLi()` vracia pole `[uid, name, state, method, account?, avatar?]`; pri prázdnom zozname sa vráti `[]`. U účtov tretích strán je `method` identifikátorom platformy a názov platformy prekladá front-end. Voliteľné `avatar` obsahuje adresu avatara.
- `loginEmail(email, password)` a `switchAccount(uid)` vracajú `[uid, name]`. Prihlásenie heslom cez mobil, SMS aj účty tretích strán používajú rovnaký formát.
- `signout(uid)`, `signoutAll()` a `forget(uid)` vracajú `ACCEPTED` (1). Odmietnutie operácie sa vráti ako `REJECTED` (0), pri prihlásení neregistrovaného účtu ako `NOT_REGISTERED` (-1). Výnimka pri žiadosti sa okamžite vyhodí.

## Prihlasovacie okno a pôvodná žiadosť

- `authHix()` viaže `authDialog` k RPC. Pri vlastnom okne zavolajte `init(dialog)`; oba spôsoby vracajú funkciu na odhlásenie.
- `dialog()` vracia `[result, close]`. Po úspešnom prihlásení `await result` vráti `[uid, name]`, po zatvorení `false`. `close()` iba zatvorí rozhranie – už odoslané prihlásenie sa naďalej spracúva.
- Po prijatí `NeedSignin` zdieľajú súbežné žiadosti jedno okno. Každá žiadosť sa naďalej zlyhá v pôvodnom stave; po úspešnom prihlásení rozhoduje obchodná logika, či sa má opakovať. Ak správa účtov nebola inicializovaná, okno sa nezobrazí.
- Pri prepnutí lokality zavolajte `offDialog()` na zatvorenie okna a zrušenie väzby, potom `offEmail()`, `offAccounts()` a `offRpc()` na uvoľnenie ostatných konfigurácií.
