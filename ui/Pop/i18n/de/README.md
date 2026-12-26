# Leichte glasartige schwebende Blasen-Hinweiskomponente

Der Tooltip kann oberhalb, unterhalb, links oder rechts des auslösenden Elements positioniert werden. Beim Hovern mit der Maus oder beim Tastaturfokus wird er eingeblendet; verlässt der Zeiger das Element oder wird anderweitig geklickt, wird er ausgeblendet. Möchten Sie den Tooltip sichtbar halten oder mit dessen Inhalt interagieren, rufen Sie `setOpen(true)` auf. Nach Abschluss rufen Sie `setOpen(false)` auf, um die Fixierung aufzuheben.

## Integrationshinweise

Zwei Render-Funktionen sind erforderlich: eine für die Trigger-Zone und eine für den Tooltip-Inhalt. Beide können eine Bereinigungsfunktion zurückgeben. Für die manuelle Steuerung wird `setOpen(true, cls)` zum Öffnen mit zusätzlichem Zustandsstil verwendet, `setOpen(false)` zum Schließen und `unmount()` zur Freigabe beider Bereiche.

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
- `pos`: Öffnungsrichtung, unterstützt `'top'`, `'bottom'`, `'left'`, `'right'`; Standardwert ist `'top'`. Bei `'start'` oder `'end'` folgt der Tooltip automatisch der Schreibrichtung der Seite und wechselt entsprechend die Ausrichtung.
- `cls`: Zusätzliche Klassenbezeichnung, die dem Wurzelknoten hinzugefügt wird
- Gibt `[setOpen, unmount]` zurück: `setOpen(open, extra_cls)` dient dem gesteuerten Ein-/Ausblenden und dem Hinzufügen von Zustandsklassen (z. B. `'Done'`), `unmount()` dient zum Deinstallieren und Bereinigen
