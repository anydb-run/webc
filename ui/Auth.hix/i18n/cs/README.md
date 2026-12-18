# RPC automaticky otevře přihlašovací okno, je-li vyžadováno přihlášení

Spusťte `webc add Auth.hix` a nainstalujte [Auth](https://webc.site/zh/ui/Auth) a adaptér RPC. Pokud celá stránka již volá [api.init(url)](https://webc.site/zh/ui/api), stačí inicializovat správu účtů a zvolit způsob přihlášení; opakované navázání vazby na vyskakovací okno není nutné.

## Samostatné připojení

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Návratové hodnoty rozhraní účtu

Adaptér přímo používá [rozhraní účtu Auth](https://webc.site/zh/ui/Auth). Při připojení generovaného RPC jsou níže uvedeny výsledky jednotlivých funkcí po úspěšném provedení.

- `accountLi()` vrací pole `[uid, name, state, method, account?, avatar?]`; prázdný seznam vrací `[]`. U účtů třetích stran je `method` identifikátor platformy, název platformy se překládá na frontu. Volitelný `avatar` je adresa avataru.
- `loginEmail(email, password)` a `switchAccount(uid)` vrací `[uid, name]`. Stejný formát používá i přihlášení přes telefon s heslem, SMS a účty třetích stran.
- `signout(uid)`, `signoutAll()` a `forget(uid)` vrací `ACCEPTED` (1). Odmítnutí operace vrací `REJECTED` (0), neregistrovaný účet při přihlášení vrací `NOT_REGISTERED` (-1). Výjimka v požadavku se vyvolá přímo.

## Přihlašovací vyskakovací okno a původní požadavek

- `authHix()` naváže `authDialog` na RPC. Při vlastním vyskakovacím okně zavolejte `init(dialog)`; oba způsoby vrací funkci pro odhlášení.
- `dialog()` vrací `[result, close]`. Po úspěšném přihlášení `await result` vrátí `[uid, name]`, po zavření `false`. `close()` pouze zavře rozhraní, již odeslané přihlášení pokračuje dál.
- Po obdržení `NeedSignin` sdílí souběžné požadavky jedno vyskakovací okno. Každý požadavek stále selže s původním stavem; po úspěšném přihlášení rozhodne obchodní logika, zda se požadavek opakovat. Pokud správa účtů nebyla inicializována, vyskakovací okno se nezobrazí.
- Při přepnutí webu zavolejte `offDialog()`, které zavře vyskakovací okno a odhlásí vazbu, a poté `offEmail()`, `offAccounts()` a `offRpc()` k uvolnění ostatních konfigurací.
