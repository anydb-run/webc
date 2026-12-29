# Modulare Login- und Konto-Shell

`Auth` steuert die Ablaufplanung für Anmelde-, Registrierungs- und Passwort-Reset-Dialoge sowie eingebettete Workflows und enthält selbst keine Implementierung konkreter Kanäle, Drittanbieterplattformen oder Kontolisten. Statusverwaltung, Broadcasts und Protokollkonstanten befinden sich im reinen Skriptmodul [user](../user/). Konkrete Funktionen werden bei Bedarf über `use(...)` registriert:

- [AuthAccount](../AuthAccount/): Multikonto-Liste, Wechsel, Abmeldung und Entfernen
- [AuthMail](../AuthMail/): E-Mail-Passwort-Anmeldung, Registrierung und Passwort-Reset
- [AuthSms](../AuthSms/): Mobil-Passwort-Anmeldung, SMS-Code-Anmeldung, Registrierung und Passwort-Reset
- [AuthOauth](../AuthOauth/): Anmeldung per Drittanbieter-Autorisierung

Sind die Module nicht registriert oder ist der entsprechende Schritt nicht aktiviert, werden `InputPhone`, `DropBar`, `DropChoice`, `ManageList`, `Pop`, `Scroll`, `Avatar`, `TabLine`, `InputCode` und `BoxMd` nicht geladen; während des Ladens wird durchgehend [Load](../Load/) angezeigt.

## Grundlegende Nutzung

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Ist nur eine Login-Methode aktiviert (z. B. nur `AuthMail` registriert), wird oben keine `TabLine`-Umschaltleiste angezeigt.
- Ist bei Registrierung oder Passwort-Reset nur ein Kanal verfügbar, wird nach dem Klick direkt das zugehörige Formular geöffnet und die Kanal-Auswahl übersprungen; bei zwei oder mehr Kanälen erscheint eine dynamische Auswahlseite; sind keine Kanäle verfügbar, wird der Zugangspunkt ausgeblendet.
- Ist `AuthAccount` nicht registriert, wird nach dem Öffnen direkt das Anmeldeformular angezeigt; ein Button zum Zurückkehren zur Kontoliste wird nicht angezeigt.
- Für isolierte Instanzen wird `authBind()` verwendet, das `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` zurückgibt.

## Demo und Funktions-Toggles

Die Demo-Seite bietet fünf Schalter: „Kontoverwaltung", „E-Mail", „Mobil-Passwort", „SMS" und „Drittanbieter-Login". Über `use(...)` werden registrierte Plugins in Echtzeit umgeschaltet, um die Änderungen an der Navigationsleiste, der Kanal-Auswahlseite für Registrierung/Reset und der Kontoliste zu überprüfen.
