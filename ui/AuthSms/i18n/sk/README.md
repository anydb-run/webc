# Plugin pre prihlásenie mobilným telefónom a SMS

Samostatný plugin pre mobilný kanál určený pre [Auth](../Auth/), ktorý podľa potreby pridáva prihlásenie SMS, prihlásenie číslom a heslom, odosielanie overovacích kódov, resetovanie hesla a spätné volania pri registrácii.

## Použitie

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametre sa odovzdávajú v danom poradí: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Ak sú súčasne povolené prihlásenie číslom a heslom aj prihlásenie SMS, horné karty podľa potreby dynamicky načítajú [DropChoice](../DropChoice/) na prepínanie medzi podspôsobmi.
- Ak je povolený iba jeden zo spôsobov, zložka `DropChoice` sa nenačíta.
- [InputPhone](../InputPhone/) sa podľa potreby načíta až pri otvorení mobilného formulára prostredníctvom dynamického `import`.
