# Modulare Login- und Konto-Shell

`Auth` steuert die Ablaufplanung für Anmelde-, Registrierungs- und Passwort-Reset-Dialoge sowie eingebettete Workflows und enthält selbst keine Implementierung konkreter Kanäle, Drittanbieterplattformen oder Kontolisten. Statusverwaltung, Broadcasts und Protokollkonstanten befinden sich im reinen Skriptmodul [user](../user/). Konkrete Funktionen werden bei Bedarf über `use(...)` registriert:

- [AuthAccount](../AuthAccount/): Multikonto-Liste, Wechsel, Abmeldung und Entfernen
- [AuthMail](../AuthMail/): E-Mail-Passwort-Anmeldung, Registrierung und Passwort-Reset
- [AuthSms](../AuthSms/): Mobil-Passwort-Anmeldung, SMS-Code-Anmeldung, Registrierung und Passwort-Reset
- [AuthOauth](../AuthOauth/): Anmeldung per Drittanbieter-Autorisierung

## Laden und Umschalten

- Beim Öffnen werden Konten und die Ladeoberfläche parallel geladen. Bei einem vorhandenen Konten-Snapshot wird direkt der entsprechende Schritt aufgerufen.
- Die Registerleiste, Untermenüs und Eingabefelder des aktuellen Schritts werden parallel geladen und teilen sich ein [Load](../Load/). Beim Umschalten der Anmeldeart bleibt die bereits geladene Registerleiste bedienbar; nach dem Verlassen des Schritts werden verspätete Ergebnisse ignoriert.
- Ist die Anmeldung über Drittanbieter aktiviert, werden der Autorisierungsbutton und das Anmeldeformular parallel geladen. Sobald das Formular verfügbar ist, kann eingegeben werden; bei einem Ladeausfall des Autorisierungsbuttons kann dieser einzeln neu geladen werden. Ist ausschließlich die Anmeldung über Drittanbieter verfügbar, zeigt sie die Ladeanzeige an.
- Die Ländervorwahl, der Verifizierungscode und der Inhalt der Nutzungsbedingungen werden bei Bedarf geladen. Beim erneuten Umschalten zu einer bereits geladenen Anmeldeart wird der Cache direkt wiederverwendet.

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
