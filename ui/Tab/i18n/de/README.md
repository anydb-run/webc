# Tab-Umschaltkomponente (unterstützt nahtlose konkave Ecken und Persistenz)

Plattformübergreifende Tab-Leistenkomponente mit Unterstützung für reines Navigations-Umschalten, funktionsbasierte dynamische Tabs und nahtlose Tab-Ansicht mit konkaven Ecken und Inhaltspanels.

## Anwendungsbeispiel

```js
const [setVal, setLabels, unmount] = Tab(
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
- Gibt `[setVal, setLabels, unmount]` zurück: eine Funktion zum manuellen Umschalten, eine Funktion zur lokalen Aktualisierung des Beschriftungstexts sowie eine Bereinigungsfunktion
