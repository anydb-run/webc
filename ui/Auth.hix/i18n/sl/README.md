# Ko RPC zahteva prijavo, se samodejno odpre prijavno okno

Za namestitev [Auth](https://webc.site/zh/ui/Auth) in RPC adapterja izvedite `webc add Auth.hix`. Ko je za celotno mesto že poklican [init(url) za api](https://webc.site/zh/ui/api), je treba le inicializirati upravljanje računov in izbrati način prijave; ponovno povezovanje pojavnega okna ni potrebno.

## Samostojna integracija

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Vračane vrednosti vmesnika za račune

Adapter neposredno uporablja [vmesnik za račune Auth](https://webc.site/zh/ui/Auth). Pri integraciji generiranega RPC-ja so spodaj navedeni rezultati po uspešnem klicu posameznih funkcij.

- `accountLi()` vrne polje `[uid, name, state, method, account?, avatar?]`; za prazen seznam se vrne `[]`. Pri računih tretjih oseb je `method` ID platforme, ime platforme pa prevede sprednji del. Izbirni `avatar` je naslov profilne fotografije.
- `loginEmail(email, password)` in `switchAccount(uid)` vrneta `[uid, name]`. Prijava z geslom za mobilni telefon, SMS in prijava prek tretjih oseb uporabljata isto obliko.
- `signout(uid)`, `signoutAll()` in `forget(uid)` vrneta `ACCEPTED` (1). Ob zavrnitvi operacije se vrne `REJECTED` (0); če račun ob prijavi še ni registriran, se vrne `NOT_REGISTERED` (-1). Ob izjemi zahtevka se ta neposredno sproži.

## Prijavno pojavno okno in prvotni zahtevek

- `authHix()` veže `authDialog` na RPC. Pri lastnem pojavnem oknu pokličite `init(dialog)`; obe metodi vrneta funkcijo za odjavo.
- `dialog()` vrne `[result, close]`. Ob uspešni prijavi se s `await result` dobi `[uid, name]`, ob zaprtju pa `false`. `close()` samo zapre vmesnik; že oddana prijava se nadaljuje.
- Ob prejemu `NeedSignin` sočasni zahtevki uporabljajo skupaj eno pojavno okno. Vsak zahtevek še vedno konča s prvotnim stanjem neuspeha; po uspešni prijavi odloči poslovna logika, ali se zahtevek ponovi. Če upravljanje računov še ni inicializirano, se pojavno okno ne prikaže.
- Ob preklopu med mesti pokličite `offDialog()`, da zaprete pojavno okno in prekinete vezavo, nato pa `offEmail()`, `offAccounts()` in `offRpc()`, da sprostite preostale nastavitve.
