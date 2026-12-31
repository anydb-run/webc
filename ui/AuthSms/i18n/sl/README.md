# Vtičnik za prijavo z mobilnim telefonom in SMS-om

Samostojni vtičnik za mobilne kanale, namenjen [Auth](../Auth/), ki po potrebi doda prijavo z SMS-om, prijavo z geslom za mobilni telefon, pošiljanje potrditvenih kod, ponastavitev gesla in povratne klice ob registraciji.

## Uporaba

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametri se prenašajo po položaju: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Če sta hkrati omogočeni prijava z geslom za mobilni telefon in prijava z SMS-om, se zavihki na vrhu po potrebi dinamično naložijo, [DropChoice](../DropChoice/) pa omogoča preklop med podnačinoma.
- Če je omogočen le en način, se `DropChoice` ne naloži.
- [InputPhone](../InputPhone/) se dinamično naloži po potrebi z `import` šele ob odprtju obrazca za mobilni telefon.
