# Plugin for innlogging med mobiltelefon og SMS

Ein frittståande plugin for mobilkanalar retta mot [Auth](../Auth/), som ved behov set inn SMS-innlogging, innlogging med mobilpassord, sending av verifikasjonskodar, tilbakestilling av passord og tilbakekall ved registrering.

## Bruk

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrane blir sende inn i posisjonsorden: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Når både innlogging med mobilpassord og SMS-innlogging er aktiverte, lastar fanene øvst dynamisk [DropChoice](../DropChoice/) etter behov, slik at ein kan byte mellom undermåtane.
- Når berre éin av måtane er aktivert, blir ikkje `DropChoice` lasta.
- [InputPhone](../InputPhone/) blir berre lasta ved behov med dynamisk `import` når mobilskjemaet blir opna.
