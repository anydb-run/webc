# Selfoon- en SMS-inlogtoevoeging

'n Onafhanklike selfoontoevoeging vir [Auth](../Auth/), wat na gelang van die behoeftes SMS-inlogging, selfoonwagwoordinlogging, die stuur van verifikasiekodes, wagwoordherstel en aanmeldings-terugskakeling insluit.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Die parameters word volgens posisie oorgedra: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Wanneer selfoonwagwoordinlogging en SMS-inlogging albei geaktiveer word, laai die tab bo-aan dinamies [DropChoice](../DropChoice/) na gelang van die behoeftes om submetodes te skakel.
- Wanneer slegs een van die metodes geaktiveer word, word `DropChoice` nie gelaai nie.
- [InputPhone](../InputPhone/) word slegs dinamies deur `import` gelaai wanneer die selfoonvorm oopgemaak word.
