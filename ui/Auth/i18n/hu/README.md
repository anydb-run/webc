# Csatolható bejelentkezési és fiókshell

Az `Auth` a bejelentkezés, a regisztráció, a jelszóreset párbeszédablakok és a beágyazott folyamatok irányításáért felel; önmagában nem tartalmaz konkrét csatorna-, harmadik féltől származó platform- vagy fióklista-megvalósítást. Az állapotkezelés, a közvetítés és a protokoll-állandók a [user](../user/) tiszta szkriptmodulban találhatók; a konkrét funkciók a `use(...)` révén igény szerint regisztrálhatók:

- [AuthAccount](../AuthAccount/): többfiókos lista, váltás, kilépés és törlés
- [AuthMail](../AuthMail/): e-mail-jelszavas bejelentkezés, regisztráció és jelszóreset
- [AuthSms](../AuthSms/): mobilos jelszavas bejelentkezés, SMS-kódos bejelentkezés, regisztráció és jelszóreset
- [AuthOauth](../AuthOauth/): harmadik fél fiókjának engedélyezése alapján történő bejelentkezés

## Betöltés és váltás

- Megnyitásnál párhuzamosan olvassuk a fiókot és a betöltési felületet. Ha már van fiókmásolat, közvetlenül a megfelelő lépéshez ugrunk.
- Az aktuális lépés füllelőlapja, almenedzse és bemeneti mezői párhuzamosan töltődnek be, és egy közös [Load](../Load/) elemet használnak. A bejelentkezési módszer váltásakor a már betöltött füllelőlap továbbra is használható, a lépés elhagyása után a késői eredményeket figyelmen kívül hagyjuk.
- Harmadik féltől származó bejelentkezés engedélyezése esetén a jogosítványgomb és a bejelentkező űrlap párhuzamosan töltődik be. Az űrlap használata azonnal lehetséges, a jogosítványgomb betöltési hibája esetén külön ismétlésre van lehetőség. Csak ha kizárólag a harmadik féltől származó bejelentkezés áll rendelkezésre, ez jeleníti meg a betöltési jelzést.
- A mobil előnév, az ellenőrzőkód és a szerződés szövege igény szerint töltődik be. Egy már betöltött bejelentkezési módszerre való újrafelváltásakor a gyorsítótárolt adatok közvetlenül újra felhasználhatók.

## Alapvető használat

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Ha csak egyetlen bejelentkezési mód van engedélyezve (pl. csak az `AuthMail` regisztrálva), a tetején nem jelenik meg a `TabLine` fülváltó sáv.
- Ha a regisztráció vagy a jelszóresetnél csak egy elérhető csatorna van, a kattintás után közvetlenül a megfelelő űrlapra lép, kihagyva a csatornaválasztó oldalt; két vagy több csatorna esetén dinamikus választási oldal jelenik meg; ha nincs elérhető csatorna, a bejárat el van rejtve.
- Ha nincs regisztrálva az `AuthAccount`, a megnyitás után közvetlenül a bejelentkezési űrlapra lép, nincs visszatérő gomb a fióklistához.
- Egyedi izolált példányhoz az `authBind()` használandó; visszatérési értéke: `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demó és funkciónyelv kapcsolók

A demóoldalon öt kapcsoló található: „Fiókkezelés", „E-mail", „Mobilos jelszó", „SMS" és „Harmadik féltől származó bejelentkezés"; ezek valós időben hívják a `use(...)` függvényt a regisztrált pluginok váltásához, a navigációs sáv, a regisztrációs/jelszóreset csatornaválasztó oldal és a fióklista változásainak ellenőrzésére.
