# Plugin für E-Mail-Anmeldung und -Registrierung

Eigenständiges E-Mail-Kanalsplugin für [Auth](../Auth/), das bei Bedarf E-Mail-Passwort-Anmeldung, Senden von Bestätigungs-Codes, Passwortwiederherstellung und Registrierungs-Callbacks bereitstellt.

## Verwendung

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- Die Parameter werden positionsbasiert übergeben: `(login, send?, reset?, signup?)`.
- Wird `send` oder `signup` weggelassen, wird der Registrierungszugriff ausgeblendet; werden `login`, `send` oder `reset` weggelassen, wird der Zugriff zur Passwortwiederherstellung ausgeblendet.
- Die E-Mail-Eingabefeld-Komponente [Input](../Input/) wird erst beim Öffnen des E-Mail-Formulars per dynamischem `import` bedarfsweise geladen.
- Ein Aufruf von `off()` entfernt das Plugin jederzeit; die Auth-Oberfläche aktualisiert die Navigationsleiste sowie die Registrierungs- und Wiederherstellungszugriffe in Echtzeit.
