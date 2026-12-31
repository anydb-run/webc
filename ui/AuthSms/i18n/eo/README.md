# Poŝtelefona kaj SMS-eniga kromprogramo

Sendependa poŝtelefona kanala kromprogramo por [Auth](../Auth/), kiu laŭbezone enigas SMS-enigon, poŝtelefonan pasvortan enigon, sendadon de kontrolkodoj, pasvortrestarigon kaj registriĝan revenvokon.

## Uzo

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametroj estas transdonataj laŭ pozicio: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Kiam kaj poŝtelefona pasvorta enigo kaj SMS-enigo estas aktivigitaj, la supraj folioj laŭbezone dinamike ŝargas [DropChoice](../DropChoice/) por ebligi ŝanĝon inter submetodoj.
- Kiam nur unu el la metodoj estas aktivigita, `DropChoice` ne estas ŝargata.
- [InputPhone](../InputPhone/) estas laŭbezone ŝargata per dinamika `import` nur kiam la poŝtelefona formularo estas malfermita.
