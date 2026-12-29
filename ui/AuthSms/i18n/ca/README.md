# Plugin d'inici de sessió amb mòbil i SMS

Plugin independent de canal mòbil destinat a [Auth](../Auth/), que injecta segons calgui l'inici de sessió per SMS, l'inici de sessió amb contrasenya de mòbil, l'enviament de codis de verificació, el restabliment de contrasenya i les callbacks de registre.

## Ús

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Els paràmetres es passen per posició: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Quan s'activen simultàniament l'inici de sessió amb contrasenya de mòbil i el d'SMS, les pestanyes superiors carregaran dinàmicament [DropChoice](../DropChoice/) segons calgui per permetre canviar entre els mètodes secundaris.
- Quan només s'activa un d'aquests mètodes, no es carregarà `DropChoice`.
- [InputPhone](../InputPhone/) només es carrega dinàmicament mitjançant `import` quan s'obre el formulari de telèfon.
