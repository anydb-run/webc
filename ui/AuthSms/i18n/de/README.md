# Plugin für die Anmeldung per Handy und SMS

Eigenständiges Plugin für den Handy-Kanal, das für [Auth](../Auth/) SMS-Anmeldung, Anmeldung per Handypasswort, Code-Versand, Passwortzurücksetzung und Registrierungscallbacks auf Wunsch bereitstellt.

## Verwendung

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parameter werden positionsbasiert übergeben: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Sind sowohl die Anmeldung per Handypasswort als auch die SMS-Anmeldung aktiviert, werden die oberen Registerkarten bei Bedarf dynamisch geladen und [DropChoice](../DropChoice/) stellt die Umschaltung zwischen den Unter-Optionen bereit.
- Ist nur eine der beiden Methoden aktiviert, wird `DropChoice` nicht geladen.
- [InputPhone](../InputPhone/) wird erst beim Öffnen des Handy-Formulars per dynamischem `import` bei Bedarf geladen.
