# Leichte glasartige schwebende Blasen-Hinweiskomponente

Montiert schwebende Hinweistaschen in den vier Richtungen (oben, unten, links, rechts) um das auslösende Element; bei Schweben, Fokus oder gesteuerter Aktivierung erscheinen sie sanft.

## Anwendungsbeispiel

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parameter und Rückgabewerte

- `dom`: Anhangsknoten (Host-Element)
- `triggerRender(trig)`: Rendert den Inhalt des Auslöserbereichs und kann optional eine Bereinigungsfunktion zurückgeben
- `popRender(tip)`: Rendert den Inhalt der Hinweistasche und kann optional eine Bereinigungsfunktion zurückgeben
- `pos`: Anzeigerichtung, unterstützt `'top'`, `'bottom'`, `'left'`, `'right'`, Standard ist `'top'`
- `cls`: Zusätzliche Klassenbezeichnung, die dem Wurzelknoten hinzugefügt wird
- Gibt `[setOpen, unmount]` zurück: `setOpen(open, extra_cls)` dient dem gesteuerten Ein-/Ausblenden und dem Hinzufügen von Zustandsklassen (z. B. `'Done'`), `unmount()` dient zum Deinstallieren und Bereinigen
