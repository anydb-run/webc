# Mobiliojo telefono ir SMS prisijungimo papildinys

Nepriklausomas mobiliojo telefono kanalo papildinys, skirtas [Auth](../Auth/), pagal poreikį integruojantis SMS prisijungimą, prisijungimą mobiliojo telefono slaptažodžiu, patvirtinimo kodų siuntimą, slaptažodžio atkūrimą ir registracijos grįžtamuosius skambučius.

## Naudojimas

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrai perduodami pagal poziciją: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kai vienu metu įjungiami prisijungimas mobiliojo telefono slaptažodžiu ir SMS prisijungimas, viršutinėje skirtukų juostoje pagal poreikį dinamiškai įkeliamas [DropChoice](../DropChoice/), leidžiantis perjungti papildomus metodus.
- Įjungus tik vieną iš šių metodų, `DropChoice` neįkeliamas.
- [InputPhone](../InputPhone/) įkeliamas pagal poreikį dinamiškai per `import` tik atidarius mobiliojo telefono formą.
