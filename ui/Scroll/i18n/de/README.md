# Leichter Container für virtuelle Overlap-Scrollleisten auf beiden Enden

Native Scrollleisten ausblenden und schwebende, ziehbare Schieber sowohl horizontal als auch vertikal zeichnen, kompatibel mit Web und Lynx `scroll-view`.

## Anwendungsbeispiel

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter und Rückgabewerte

- `dom`: übergeordneter Host-Knoten mit fester Höhe oder Breite
- `axis`: Scrollrichtung, `'v'` (vertikal) oder `'h'` (horizontal)
- `cls`: Zusätzliche Stilklassen hinzufügen
- Gibt `[inner, unmount, sync]` zurück: Inhaltscontainer, Bereinigungsfunktion und Funktion zum Neuberechnen der Abmessungen
