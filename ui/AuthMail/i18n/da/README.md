# E-mail-logind og registreringsplugin

Selvstændigt e-mail-kanalplugin til [Auth](../Auth/), der efter behov injicerer e-mail-kodelogin, udsendelse af verificeringskoder, kodeordsnulstilling og registreringscallback.

## Anvendelse

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrene overføres positionelt: `(login, send?, reset?, signup?)`.
- Udelader du `send` eller `signup`, skjules registreringsindgangen; udelader du `login`, `send` eller `reset`, skjules nulstillingsindgangen for kodeord.
- E-mail-inputfeltkomponenten [Input](../Input/) indlæses efter behov via dynamisk `import` – først når e-mail-formularet åbnes.
- Kald `off()` for til enhver tid at frakoble pluginnet. Auth-grænfladen opdaterer navigationen samt registrerings- og nulstillingsindgange i realtid.
