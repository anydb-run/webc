# Plugin för e-postinloggning och registrering

Ett fristående plugin för e-postkanalen i [Auth](../Auth/), som vid behov injicerar inloggning med e-post och lösenord, skickande av verifieringskoder, lösenordsåterställning och registreringscallbacks.

## Användning

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrarna skickas i ordning: `(login, send?, reset?, signup?)`.
- Om `send` eller `signup` utelämnas döljs registreringsalternativet; om `login`, `send` eller `reset` utelämnas döljs alternativet för lösenordsåterställning.
- E-postinmatningskomponenten [Input](../Input/) laddas endast vid behov via dynamisk `import` när e-postformuläret öppnas.
- Anropa `off()` för att när som helst avregistrera pluginet; Auth-gränssnittet uppdaterar då navigeringsfältet samt alternativen för registrering/återställning i realtid.
