# E-postinnlogging- og registreringsplugin

En selvstendig e-postkanalplugin for [Auth](../Auth/) som ved behov injiserer innlogging med e-post og passord, sending av verifikasjonskoder, tilbakestilling av passord og tilbakekall for registrering.

## Bruk

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Parametrene overføres i rekkefølge: `(login, send?, reset?, signup?)`.
- Hvis `send` eller `signup` utelates, skjules registreringsinngangen; hvis `login`, `send` eller `reset` utelates, skjules inngangen for tilbakestilling av passord.
- Komponenten for e-postinnmatingsfeltet [Input](../Input/) lastes bare ved behov via dynamisk `import` når e-postskjemaet åpnes.
- Ved å kalle `off()` kan du når som helst avregistrere denne pluginen; Auth-grensesnittet oppdaterer navigasjonslinjen og inngangene for registrering og tilbakestilling i sanntid.
