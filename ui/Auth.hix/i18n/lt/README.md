# Kai RPC reikalauja prisijungimo – automatiškai atidaryti prisijungimo langą

Paleiskite `webc add Auth.hix`, kad įdiegtumėte [Auth](https://webc.site/zh/ui/Auth) ir RPC adapterį. Kai visoje svetainėje jau iškviečiama [api init(url)](https://webc.site/zh/ui/api), tereikia inicijuoti paskyrų valdymą ir pasirinkti prisijungimo būdą – pakartotinai susieti iššokamąjį langą nereikia.

## Atskiras prijungimas

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Paskyrų sąsajos grąžinamosios vertės

Adapteris tiesiogiai naudoja [Auth paskyrų sąsają](https://webc.site/zh/ui/Auth). Prijungiant sugeneruotą RPC, toliau pateikiami kiekvienos funkcijos rezultatai sėkmės atveju.

- `accountLi()` grąžina masyvą `[uid, name, state, method, account?, avatar?]`, o tuščiam sąrašui – `[]`. Trečiųjų šalių paskyrų `method` yra platformos ID, o platformos pavadinimą verčia front-endas. Pasirenkamasis `avatar` yra avataro adresas.
- `loginEmail(email, password)` ir `switchAccount(uid)` grąžina `[uid, name]`. Mobiliojo telefono slaptažodis, SMS žinutė ir prisijungimas per trečiąsias šalis taip pat naudoja šį formatą.
- `signout(uid)`, `signoutAll()` ir `forget(uid)` grąžina `ACCEPTED` (1). Atmetus operaciją, grąžinama `REJECTED` (0), o prisijungiant neregistruotai paskyrai – `NOT_REGISTERED` (-1). Kilus klaidai, ji tiesiogiai išmetama.

## Prisijungimo iššokamasis langas ir pradinė užklausa

- `authHix()` susieja `authDialog` su RPC. Kuriant pasirinktinį iššokamąjį langą, iškviečiama `init(dialog)`; abiem atvejais grąžinama atsijungimo funkcija.
- `dialog()` grąžina `[result, close]`. Sėkmingai prisijungus `await result` grąžina `[uid, name]`, o uždarius – `false`. `close()` tik uždaro sąsają, tačiau jau išsiųstas prisijungimas toliau vykdomas.
- Gavus `NeedSignin`, vienu iššokamuoju langu dalijasi vienu metu vykdomos užklausos. Kiekviena užklausa vis tiek nesėkmingai baigiasi pradinėje būsenoje, o sėkmingai prisijungus verslo logika nusprendžia, ar bandyti iš naujo. Jei paskyrų valdymas neinicijuotas, iššokamasis langas nerodomas.
- Keičiant svetainę, iškviečiama `offDialog()`, kad uždarytų iššokamąjį langą ir atšauktų susiejimą, o tada – `offEmail()`, `offAccounts()` ir `offRpc()`, kad atlaisvintų kitus konfigūracijos elementus.
