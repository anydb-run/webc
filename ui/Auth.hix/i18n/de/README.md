# RPC öffnet das Login-Fenster automatisch, wenn eine Anmeldung erforderlich ist

Führen Sie `webc add Auth.hix` aus, um [Auth](https://webc.site/zh/ui/Auth) und den RPC-Adapter zu installieren. Falls standweit bereits [api init(url)](https://webc.site/zh/ui/api) aufgerufen wurde, genügt es, die Kontoverwaltung zu initialisieren und die Anmeldemethode zu wählen – das Pop-up muss nicht erneut gebunden werden.

## Eigenständige Integration

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Rückgabewerte der Konto-APIs

Der Adapter nutzt die [Konto-APIs von Auth](https://webc.site/zh/ui/Auth) direkt. Bei der Anbindung eines generierten RPC sind die Ergebnisse nach erfolgreicher Ausführung der jeweiligen Funktionen wie folgt:

- `accountLi()` gibt ein Array `[uid, name, state, method, account?, avatar?]` zurück; bei leerer Liste wird `[]` zurückgegeben. Bei Drittanbieterkonten ist `method` die Plattform-ID; der Plattformname wird clientseitig übersetzt. Das optionale `avatar` ist die URL des Profilbilds.
- `loginEmail(email, password)` und `switchAccount(uid)` geben `[uid, name]` zurück. Auch die Anmeldung per Mobilnummer-Passwort, SMS oder Drittanbieter verwendet dieses Format.
- `signout(uid)`, `signoutAll()` und `forget(uid)` geben `ACCEPTED` (1) zurück. Bei abgelehnter Aktion wird `REJECTED` (0) zurückgegeben, bei nicht registriertem Konto `NOT_REGISTERED` (-1). Ausnahmen werden direkt geworfen.

## Login-Pop-up und ursprüngliche Anfrage

- `authHix()` bindet `authDialog` an den RPC. Bei einem benutzerdefinierten Pop-up wird `init(dialog)` aufgerufen; beide Wege liefern eine Abmeldefunktion zurück.
- `dialog()` gibt `[result, close]` zurück. Bei erfolgreicher Anmeldung liefert `await result` `[uid, name]`, bei Schließung `false`. `close()` schließt nur die Oberfläche; bereits abgeschickte Anmeldevorgänge werden weiterhin ausgeführt.
- Bei Erhalt von `NeedSignin` nutzen gleichzeitige Anfragen ein gemeinsames Pop-up. Jede Anfrage schlägt weiterhin mit ihrem ursprünglichen Status fehl; nach erfolgreicher Anmeldung entscheidet die Fachlogik, ob ein erneuter Versuch unternommen wird. Solange die Kontoverwaltung nicht initialisiert ist, wird kein Pop-up angezeigt.
- Beim Wechseln des Standorts wird `offDialog()` aufgerufen, um das Pop-up zu schließen und die Bindung zu lösen. Anschließend werden `offEmail()`, `offAccounts()` und `offRpc()` aufgerufen, um die übrigen Konfigurationen freizugeben.
