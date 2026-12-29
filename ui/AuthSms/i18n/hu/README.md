# Mobiltelefonos és SMS-alapú bejelentkezési bővítmény

Az [Auth](../Auth/) modulhoz készült önálló mobilcsatorna-bővítmény, amely igény szerint beépíti az SMS-alapú bejelentkezést, a mobilos jelszavas bejelentkezést, az ellenőrző kód küldését, a jelszó visszaállítását és a regisztrációs visszahívást.

## Használat

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- A paramétereket pozíció szerint kell átadni: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Amikor egyszerre engedélyezett a mobilos jelszavas és az SMS-alapú bejelentkezés, a felső fülön igény szerint dinamikusan betöltődik az [DropChoice](../DropChoice/), amely lehetővé teszi az albejelentkezési módok közötti váltást.
- Ha csak az egyik mód engedélyezett, a `DropChoice` nem töltődik be.
- Az [InputPhone](../InputPhone/) csak a mobilos űrlap megnyitásakor töltődik be dinamikus `import` segítségével, igény szerint.
