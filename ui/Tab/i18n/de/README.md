# Tab-Umschaltkomponente (unterstützt nahtlose konkave Ecken und Persistenz)

Plattformübergreifende Tab-Leisten-Komponente, die reine Navigationsumschaltung, benutzerdefiniertes Tab-Rendering sowie nahtlose Tab-Views mit abgeschrägten Ecken und Inhaltspanels unterstützt.

Wenn nur eine kurze Unterstreichungs-Tabzeile benötigt wird, [TabLine](https://webc.site/zh/ui/TabLine) verwenden. Beide teilen den Auswahlzustand und die Tastatursteuerung. Die Pfeiltasten nach links und rechts wechseln zyklisch, `Home` und `End` springen an den Anfang bzw. ans Ende.

## Wichtige Punkte zur Anbindung

Jeder Eintrag muss mindestens einen Wert und eine Beschriftung bereitstellen. Für benutzerdefinierte Inhalte `renderPanel(panel)` und `labelRender(button)` übergeben. `setVal(value)` löst standardmäßig bei einer Wertänderung `onChange(value)` aus; nur die Ansicht synchronisieren mit `setVal(value, false)`. Beim Abrüfen `unmount()` aufrufen.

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
- Der sechste Parameter `lazy` ist standardmäßig `false`. Wird `true` übergeben, wird `renderPanel` erst beim ersten Auswählen eines Panels ausgeführt; beim Wechseln und Zurückkehren bleiben eingegebene Inhalte erhalten. Für asynchrones Laden kann der Panel-Callback die Bereinigungsfunktion von [lazyMount](../lazyMount/) direkt zurückgeben.
- Gibt `[setVal, setLabels, unmount]` zurück: Funktion zum manuellen Umschalten, Funktion `setLabels([label, ...])` zum Aktualisieren des Tab-Texts anhand der Position sowie Cleanup-Funktion.
