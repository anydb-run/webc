# Komponente für die Ein-Klick-Kopierfunktion (mit Erfolgsanzeige und automatischer Rücksetzung)

Plattformübergreifende Kopiersteuerung, die im Web und in Lynx mit demselben Satz funktionaler Primitiven läuft.

## Anwendungsbeispiel

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeschreibung

- `dom`: Zielknoten zum Anhängen
- `textGet`: Funktion `() => string`, die beim Klick auf „Kopieren“ den zu kopierenden Text liest
- Rückgabewert: `unmount()`-Aufräumfunktion, die Ereignisse und Sprach-Abonnements zerstört
