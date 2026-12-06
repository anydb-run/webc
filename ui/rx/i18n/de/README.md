# Minimaler responsiver Wertcontainer mit abgeleiteten Abonnements

Reaktiver Signalcontainer ohne Abhängigkeiten und rein funktional – kompatibel mit Web und Lynx. Bietet Zustandscontainer, abgeleitete Berechnungen und Bindung von Seiteneffekten.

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

- `val(init)`: Erstellt einen reaktiven Wert und gibt `[get, set, sub]` zurück; bleibt der Wert unverändert, werden Benachrichtigungen über `Object.is` automatisch übersprungen
- `calc(dep_li, fn)`: Leitet aus einer Liste von Abhängigkeitssignalen einen berechneten Wert ab und gibt `[get, unmount, sub]` zurück
- `bind(src, fn)`: Führt den Callback sofort einmal aus und abonniert Änderungen; gibt eine Abbestellfunktion zurück
