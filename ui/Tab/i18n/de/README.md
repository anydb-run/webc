# Tab-Umschaltkomponente (unterstützt nahtlose konkave Ecken und Persistenz)

Plattformübergreifende Tab-Leisten-Komponente, die reine Navigationsumschaltung, benutzerdefiniertes Tab-Rendering sowie nahtlose Tab-Views mit abgeschrägten Ecken und Inhaltspanels unterstützt.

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
- `item_li`: Konfigurationsarray für Tabs `[[val, label, renderPanel?, labelRender?], ...]`, wobei `label` zwingend ein String ist und `labelRender(btn)` dazu dient, benutzerdefinierte Inhalte innerhalb des Buttons zu mounten.
- `active_val`: Standardausgewählter Wert
- onChange(val): Rückruf bei Änderung des ausgewählten Elements
- `store_key`: Optionaler Name des Schlüssels für die persistente Speicherung in `localStorage`
- Gibt `[setVal, setLabels, unmount]` zurück: Funktion zum manuellen Umschalten, Funktion `setLabels([label, ...])` zum Aktualisieren des Tab-Texts anhand der Position sowie Cleanup-Funktion.
