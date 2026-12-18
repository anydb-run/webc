# Automatikusan nyissa meg a bejelentkezőablakot, ha az RPC bejelentkezést igényel.

Futtassa a `webc add Auth.hix` parancsot az [Auth](https://webc.site/zh/ui/Auth) és az RPC-adapter telepítéséhez. Ha az egész webhely már meghívta az [api init(url)](https://webc.site/zh/ui/api) függvényt, elegendő inicializálni a fiókkezelést, és kiválasztani a bejelentkezési módot; az ablakot nem kell újra megkötni.

## Külön csatlakoztatás

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## A fiók interfész visszatérési értéke

Az adapter közvetlenül az [Auth fiók interfészét](https://webc.site/zh/ui/Auth) használja. A csatlakoztatás során létrehozott RPC esetén az alábbiak mutatják az egyes függvények sikeres végrehajtás utáni eredményét.

- A `accountLi()` függvény `[uid, name, state, method, account?, avatar?]` elemekből álló tömböt ad vissza; üres lista esetén `[]` kerül visszaadásra. A külső fiókok `method` értéke a platform azonosítója, a platform nevét pedig a frontend fordítja le. Az opcionális `avatar` az avatar képmásának címe.
- A `loginEmail(email, password)` és a `switchAccount(uid)` függvény `[uid, name]` értéket ad vissza. A mobilos jelszavas, SMS-es és külső fiókos bejelentkezés is ezt a formátumot használja.
- A `signout(uid)`, a `signoutAll()` és a `forget(uid)` függvény `ACCEPTED` (1) értéket ad vissza. A művelet elutasítása esetén `REJECTED` (0), bejelentkezéskor pedig a nem regisztrált fiók esetén `NOT_REGISTERED` (-1) kerül visszaadásra. Kérés kivétel esetén azonnal kivétel kerül kidobásra.

## Bejelentkezőablak és az eredeti kérés

- A `authHix()` függvény a `authDialog` függvényt köti az RPC-hez. Egyéablakos megvalósítás esetén hívja meg az `init(dialog)` függvényt; mindkét mód visszaadja a kijelentkeztető függvényt.
- A `dialog()` függvény `[result, close]` értéket ad vissza. Sikeres bejelentkezés esetén az `await result` értéke `[uid, name]`, bezáráskor pedig `false`. A `close()` csak az ablakot zárja meg; a már benyújtott bejelentkezés továbbra is végrehajtódik.
- `NeedSignin` fogadásakor az egyidejű kérések egy közös ablakot használnak. Minden kérés továbbra is az eredeti állapot szerint sikertelenül zárul; a sikeres bejelentkezés után az alkalmazás döntheti el, hogy megismétli-e a kérést. A fiókkezelés inicializálása nélkül az ablak nem jelenik meg.
- Webhelyváltáskor hívja meg az `offDialog()` függvényt az ablak bezárásához és a kötés megszüntetéséhez, majd az `offEmail()`, `offAccounts()` és `offRpc()` függvényekkel szabadítsa fel a többi konfigurációt.
