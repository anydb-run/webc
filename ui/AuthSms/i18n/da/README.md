# Plugin til login med mobiltelefon og SMS

Et selvstændigt plugin til mobilkanaler for [Auth](../Auth/), som efter behov injicerer SMS-login, login med mobiladgangskode, afsendelse af bekræftelseskode, nulstilling af adgangskode og tilbagekald ved registrering.

## Brug

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrene overføres i den angivne rækkefølge: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Når både login med mobiladgangskode og SMS-login er aktiveret, indlæses [DropChoice](../DropChoice/) dynamisk i fanerne øverst efter behov, så man kan skifte mellem de underordnede metoder.
- Hvis kun én af metoderne er aktiveret, indlæses `DropChoice` ikke.
- [InputPhone](../InputPhone/) indlæses kun efter behov via dynamisk `import`, når formularen til mobiltelefon åbnes.
