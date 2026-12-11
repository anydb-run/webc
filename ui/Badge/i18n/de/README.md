# Zähl-Badges und Status-Pill-Stile

Rein stilisierte, minimalistische Pill-Badges (`.Badge`), standardmäßig mit monospacer Ziffern; integrierte Varianten für Standard, Primärfarbe, Erfolg und Warnung.

## Anwendungsbeispiele

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beschreibung der Stilklassen

- `.Badge`: Grundlegendes graues, abgerundetes Zähl-Pill mit aktivierter monospacer-Zifferndarstellung (`tabular-nums`)
- `.Badge.Main`: Leichte, durchsichtige Status-Etikette in Primärblau
- `.Badge.Ok`: Leichte, durchsichtige positive Etikette in Grün
- `.Badge.Err`: Leichte, durchsichtige Warn-Etikette in Rot
