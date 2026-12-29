# Plugin for mobil- og SMS-innlogging

Uavhengig mobilkanal-plugin for [Auth](../Auth/) som ved behov injiserer SMS-innlogging, mobilpassord-innlogging, sending av verifikasjonskoder, passordtilbakestilling og registreringscallback.

## Bruk

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrene overføres som posisjonsparametre: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- Når både mobilpassord-innlogging og SMS-innlogging er aktivert samtidig, lastes [DropChoice](../DropChoice/) dynamisk i de øverste fanene etter behov for å skifte mellom undermåter.
- Når bare én metode er aktivert, lastes ikke `DropChoice`.
- [InputPhone](../InputPhone/) lastes bare ved behov via dynamisk `import` når mobilskjemaet åpnes.
