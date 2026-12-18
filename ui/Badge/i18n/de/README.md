# Zähl-Badges und Status-Pill-Stile

Stilreines, gläsernes Mini-Pillen-Badge (`.Badge`), teilt Glasfläche (`--bg-ctl`), Haarlinienrahmen und sanfte Schatten mit `.BtnC`/`.BtnP`; standardmäßig monospace-Ziffernformatierung, mit integrierten Varianten für Standard-, Primär-, Erfolgs- und Warnsemantik.

## Anwendungsbeispiele

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beschreibung der Stilklassen

- `.Badge`: Grundlegendes gläsernes Zähl-Pillen-Badge (`20px` hoch), aktiviert `tabular-nums` monospace-Ziffern
- `.Badge.Main`: Beschriftung mit Primärfarbener Umrandung
- `.Badge.Ok`: Beschriftung mit grüner Umrandung
- `.Badge.Err`: Beschriftung mit roter Umrandung
