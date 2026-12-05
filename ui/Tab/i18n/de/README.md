# Komponent zum Umschalten von Registerkarten (unterstützt optionale Panels und lokale Persistenz)

Plattformübergreifende Komponentenleiste für Registerkarten, die sowohl reines Umschalten von Navigationskarten als auch eine Registerkartenansicht mit Inhaltspanels unterstützt.

## Anwendungsbeispiel

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parameter und Rückgabewerte

- `dom`: Das zu befestigende Host-Element
- `item_li`: Konfigurationsarray für Labels `[[val, label, renderPanel?], ...]`, wobei `label` ein String oder eine Funktion sein kann
- `active_val`: Standardausgewählter Wert
- onChange(val): Rückruf bei Änderung des ausgewählten Elements
- `store_key`: Optionaler Name des Schlüssels für die persistente Speicherung in `localStorage`
- Gibt `[setVal, unmount]` zurück: Funktion zum aktiven Umschalten und Bereinigungsfunktion
