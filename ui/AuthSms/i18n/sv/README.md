# Plugin för inloggning med mobil och SMS

En fristående mobilkanalplugin för [Auth](../Auth/) som vid behov injicerar SMS-inloggning, inloggning med mobil lösenord, skickande av verifieringskoder, återställning av lösenord och callback för registrering.

## Användning

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- Parametrarna skickas in i ordning: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- När både inloggning med mobil lösenord och SMS-inloggning är aktiverade laddas [DropChoice](../DropChoice/) dynamiskt i fliken högst upp för att växla mellan de underliggande alternativen.
- När endast ett av alternativen är aktiverat laddas inte `DropChoice`.
- [InputPhone](../InputPhone/) laddas endast vid behov via dynamisk `import` när mobilformuläret öppnas.
