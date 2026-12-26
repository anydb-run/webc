# Minimaler responsiver Wertcontainer mit abgeleiteten Abonnements

Ein zustandsloser, reiner Funktions-Container für reaktive Signale, der Zustandsverwaltung, abgeleitete Berechnungen und die Bindung von Seiteneffekten bereitstellt.

## Anwendungsbeispiele

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exportierte Schnittstellen

- `hook(replay = false)` gibt `[on, emit]` zurück. Derselbe Callback wird bei wiederholter Anmeldung nur einmal registriert. Ist `replay` aktiviert, erhalten neue Abonnenten sofort die Parameter der letzten Auslösung.
- `val(init)`: Erstellt einen reaktiven Wert und gibt `[get, set, sub]` zurück; bleibt der Wert unverändert, werden Benachrichtigungen über `Object.is` automatisch übersprungen
- `calc(dep_li, fn)`: Leitet aus einer Liste von Abhängigkeitssignalen einen berechneten Wert ab und gibt `[get, unmount, sub]` zurück
- `bind(src, fn)`: Führt den Callback sofort einmal aus und abonniert Änderungen; gibt eine Abbestellfunktion zurück

## Registrierung und Abmeldung optionaler Callbacks

`setter(apply)` erstellt eine Registrierungsfunktion für eine Option oder eine Gruppe gemeinsam auszutauschender Callbacks, beispielsweise `let onError` und `const setOnError = setter((fn) => (onError = fn))`. Der Aufruf von `setOnError(fn)` gibt die Abmeldungsfunktion für diese Registrierung zurück. Bei wiederholter Festlegung derselben Funktion wird die neue Registrierung durch die alte Abmeldungsfunktion nicht entfernt. `setOnError(null)` entfernt den Callback. Bei der Registrierung mit mehreren Parametern empfängt `apply` alle Parameter in der ursprünglichen Reihenfolge; bei der Abmeldung wird die gesamte Gruppe entfernt.

## Optionen für einzelne Aufrufe

`optionsNew(define, defaults)` erstellt für jeden Aufruf eigenständige Optionen. `define(update)` gibt eine Gruppe benannter Einstellungsmethoden zurück; `update` aktualisiert die aktuelle Instanz und gibt sie zurück. Siehe [Markdown-Rendering](https://webc.site/zh/ui/markdown) für die Verwendung.

## Broadcast über mehrere Tabs

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` verwendet den nativen `BroadcastChannel` des Browsers. `post(data)` sendet Nachrichten an andere Instanzen desselben Kanals mit gleichem Namen und gleicher Herkunft. Die eigene Instanz empfängt die von ihr gesendeten Nachrichten nicht. `on(fn)` gibt eine Entkopplungsfunktion zurück; `close()` schließt den Kanal.
