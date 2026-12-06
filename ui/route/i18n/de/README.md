# Leichtgewichtiges History-API-SPA-Routing

Ein reines JS-SPA-Routing-Tool auf Basis der Browser-History-API (nur für Web-Endpunkte, nicht für Lynx). Interzips automatisch relative Links im selben Ursprung und unterstützt die Vor-/Zurück-Navigation.

## Verwendung

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## Exportierte Schnittstellen

- `pathNorm(pathname)`: Überflüssige Schrägstriche am Anfang und Ende des Pfads entfernen und normalisieren
- `routeInit(onRoute, skip_li)`: Überwacht `popstate` und Klicks auf interne `<a>`-Links (überspringt standardmäßig statische Pfad-Präfixe wie `/doc/`, `/ls/` usw.) und gibt `[go, unmount]` zurück
