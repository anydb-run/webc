# Plugin zur Verwaltung mehrerer Konten

Eigenständiges Plugin für eine Kontoliste und den Kontowechsel, das auf [Auth](../Auth/) aufbaut. Sind keine Nutzer registriert, werden [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) und [Scroll](../Scroll/) nicht geladen.

## Verwendung

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Der optionale Parameter `renderAvatar(dom, avatar)` dient zur benutzerdefinierten Darstellung von Avataren. Wird er weggelassen, wird standardmäßig [Avatar](../Avatar/) verwendet.
- Die Aktion zum erneuten Anmelden bereits abgemeldeter Konten in der Liste wird dynamisch durch die aktuell registrierten Kanäle und Drittanbieter-Plugins bestimmt.
- Wenn dieses Plugin nicht registriert ist, wechselt `Auth` direkt zum Anmeldeformular, ohne die Kontoliste oder die Schaltfläche „Zurück zur Liste" anzuzeigen.
