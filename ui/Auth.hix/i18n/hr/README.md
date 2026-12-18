# Kada RPC zahtijeva prijavu, automatski se otvara prozor za prijavu

Pokrenite `webc add Auth.hix` kako biste instalirali [Auth](https://webc.site/zh/ui/Auth) i RPC adapter. Kada cijelo web-mjesto već poziva [api init(url)](https://webc.site/zh/ui/api), dovoljno je inicijalizirati upravljanje računima i odabrati način prijave; ponovno povezivanje prozora nije potrebno.

## Odvojeno povezivanje

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Vrijednosti koje vraća sučelje za račune

Adapter izravno koristi [Authovo sučelje za račune](https://webc.site/zh/ui/Auth). Pri povezivanju generiranog RPC-a, sljedeći su rezultati nakon uspješnog izvršenja svake funkcije.

- `accountLi()` vraća niz sastavljen od `[uid, name, state, method, account?, avatar?]`, a prazan popis vraća `[]`. Kod računa treće strane `method` je ID platforme, a naziv platforme prevodi frontend. Opcioni `avatar` je adresa profilne slike.
- `loginEmail(email, password)` i `switchAccount(uid)` vraćaju `[uid, name]`. Isto se oblikovanje koristi za prijavu lozinkom putem mobitela, SMS-om i prijavu putem računa treće strane.
- `signout(uid)`, `signoutAll()` i `forget(uid)` vraćaju `ACCEPTED` (1). Ako je radnja odbijena, vraća se `REJECTED` (0); ako račun nije registriran tijekom prijave, vraća se `NOT_REGISTERED` (-1). U slučaju iznimke zahtjev izbacuje iznimku izravno.

## Prozor za prijavu i izvorni zahtjev

- `authHix()` povezuje `authDialog` s RPC-om. Pri prilagodbi prozora pozovite `init(dialog)`; oba načina vraćaju funkciju za odjave.
- `dialog()` vraća `[result, close]`. Nakon uspješne prijave `await result` daje `[uid, name]`, a pri zatvaranju `false`. `close()` samo zatvara sučelje; već predana prijava nastavlja se izvršavati.
- Kada se primi `NeedSignin`, istodobni zahtjevi dijele jedan prozor. Svaki zahtjev i dalje završava s izvornim statusom neuspjeha, a nakon uspješne prijave poslovna logika odlučuje hoće li se ponoviti. Ako upravljanje računima nije inicijalizirano, prozor se ne prikazuje.
- Prelasku na drugo web-mjesto pozovite `offDialog()` kako biste zatvorili prozor i prekinuli povezivanje, a zatim pozovite `offEmail()`, `offAccounts()` i `offRpc()` kako biste oslobodili ostale postavke.
