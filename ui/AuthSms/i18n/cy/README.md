# Ategyn mewngofnodi ffôn symudol a thestunau

Ategyn sianel ffôn symudol annibynnol ar gyfer [Auth](../Auth/), sy'n mewnosod yn ôl angen mewngofnodi drwy destun, mewngofnodi â phassword ffôn, anfon codau cadarnhau, ailosod password a chylchdroi cofrestru.

## Defnydd

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Caiff y paramedrau eu pasio yn ôl eu safle: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Pan fydd mewngofnodi â phassword ffôn a mewngofnodi drwy destun wedi'u galluogi ar yr un pryd, bydd y tabiau uchaf yn llwytho [DropChoice](../DropChoice/) yn ddeinamig ac yn ôl angen i ddarparu newid rhwng y dulliau is.
- Pan fydd dim ond un o'r dulliau wedi'i alluogi, ni fydd `DropChoice` yn cael ei lwytho.
- Dim ond pan fydd ffurflen y ffôn symudol yn cael ei hagor y caiff [InputPhone](../InputPhone/) ei lwytho yn ôl angen drwy `import` deinamig.
