# Plugin voor inloggen met mobiel en sms

Onafhankelijke plugin voor het [Auth](../Auth/)-kanaal via mobiel, die naar behoefte inloggen via sms, inloggen met mobielwachtwoord, het verzenden van verificatiecodes, het resetten van wachtwoorden en callbacks voor registratie injecteert.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameters worden op basis van hun positie doorgegeven: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Wanneer zowel inloggen met mobielwachtwoord als inloggen via sms zijn ingeschakeld, worden de bovenste tabbladen dynamisch geladen met [DropChoice](../DropChoice/), zodat gebruikers kunnen wisselen tussen de submethoden.
- Wanneer slechts één van de methoden is ingeschakeld, wordt `DropChoice` niet geladen.
- [InputPhone](../InputPhone/) wordt pas dynamisch via `import` geladen wanneer het mobiele formulier wordt geopend.
