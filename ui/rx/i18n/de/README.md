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

- `hook(replay = false)`：Erstellt einen modularen, auf `Set` basierenden Abonnement-Bus `[on, emit]`；wenn `replay` aktiviert ist, erhalten nachfolgende Abonnenten sofort die Parameter des zuletzt ausgelösten Ereignisses
- `val(init)`: Erstellt einen reaktiven Wert und gibt `[get, set, sub]` zurück; bleibt der Wert unverändert, werden Benachrichtigungen über `Object.is` automatisch übersprungen
- `calc(dep_li, fn)`: Leitet aus einer Liste von Abhängigkeitssignalen einen berechneten Wert ab und gibt `[get, unmount, sub]` zurück
- `bind(src, fn)`: Führt den Callback sofort einmal aus und abonniert Änderungen; gibt eine Abbestellfunktion zurück
