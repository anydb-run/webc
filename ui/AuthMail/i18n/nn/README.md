# Plugin for e-postinnlogging og -registrering

Eit frittståande e-postkanalplugin for [Auth](../Auth/) som ved behov legg til e-post- og passordinnlogging, sending av verifikasjonskodar, tilbakestilling av passord og registreringskall.

## Bruk

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrane blir gjevne inn i rekkjefølgje: `(login, send?, reset?, signup?)`.
- Når `send` eller `signup` blir utelatte, blir registreringsinngangen skjult; når `login`, `send` eller `reset` blir utelatte, blir inngangen for tilbakestilling av passord skjult.
- E-postinndatafeltet [Input](../Input/) blir berre lasta ved behov med dynamisk `import` når e-postskjemaet blir opna.
- Ved å kalle `off()` kan du når som helst avregistrere pluginet, og Auth-grensesnittet oppdaterer navigeringslinja og inngangane for registrering og tilbakestilling i sanntid.
