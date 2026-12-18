# Deschiderea automată a ferestrei de login când RPC necesită autentificare

Executați `webc add Auth.hix` pentru a instala [Auth](https://webc.site/zh/ui/Auth) și adaptorul RPC. Când [api init(url)](https://webc.site/zh/ui/api) a fost deja apelat la nivel de site, este suficient să inițializați gestionarea conturilor și să selectați metoda de login, fără a reface legarea ferestrei pop-up.

## Conectare separată

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Valoarea returnată de interfața de cont

Adaptorul utilizează direct [interfața de cont a Auth](https://webc.site/zh/ui/Auth). La conectarea la RPC-ul generat, iată rezultatele fiecărei funcții după succes.

- `accountLi()` returnează un tablou format din `[uid, name, state, method, account?, avatar?]`; o listă goală returnează `[]`. Pentru conturile terțe, `method` este ID-ul platformei, iar numele platformei este tradus de frontend. `avatar` opțional reprezintă adresa imaginii de profil.
- `loginEmail(email, password)` și `switchAccount(uid)` returnează `[uid, name]`. Login-ul prin parolă mobilă, SMS și conturi terțe utilizează, de asemenea, acest format.
- `signout(uid)`, `signoutAll()` și `forget(uid)` returnează `ACCEPTED` (1). Dacă operațiunea este respinsă, se returnează `REJECTED` (0); dacă contul nu este înregistrat în timpul login-ului, se returnează `NOT_REGISTERED` (-1). Excepția cererii este aruncată direct.

## Fereastra pop-up de login și cererea originală

- `authHix()` leagă `authDialog` de RPC. Pentru o fereastră pop-up personalizată, apelați `init(dialog)`; ambele metode returnează funcția de deconectare.
- `dialog()` returnează `[result, close]`. La login reușit, `await result` obține `[uid, name]`; la închidere, se obține `false`. `close()` închide doar interfața, iar login-ul deja trimis continuă să se execute.
- Când se primește `NeedSignin`, cererile concurente partajează aceeași fereastră pop-up. Fiecare cerere eșuează totuși în starea sa originală; după login reușit, logica de business decide dacă se reîncearcă. Dacă gestionarea conturilor nu este inițializată, fereastra pop-up nu se deschide.
- Când se schimbă site-ul, apelați `offDialog()` pentru a închide fereastra pop-up și a anula legătura, apoi apelați `offEmail()`, `offAccounts()` și `offRpc()` pentru a elibera celelalte configurații.
