# Plugin voor inloggen en registreren via e-mail

Onafhankelijke e-mailkanaalplugin voor [Auth](../Auth/) die op aanvraag inloggen met e-mail en wachtwoord, het versturen van verificatiecodes, het resetten van wachtwoorden en registratie-callbacks injecteert.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- De parameters worden per positie doorgegeven: `(login, send?, reset?, signup?)`.
- Wanneer `send` of `signup` wegelaten wordt, wordt de registratie-invoer verborgen; wanneer `login`, `send` of `reset` wegelaten wordt, wordt de invoer voor het resetten van het wachtwoord verborgen.
- Het e-mailinvoerveldcomponent [Input](../Input/) wordt alleen geladen via een dynamische `import` wanneer het e-mailformulier wordt geopend.
- Door `off()` aan te roepen, kan de plugin op elk moment worden gederegistreerd; de Auth-interface werkt de navigatiebalk en de registratie-/reset-invoer direct bij.
