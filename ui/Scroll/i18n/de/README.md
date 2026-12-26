# Leichtgewichtiger virtueller Overlap-Rollbalken-Container

Versteckt die nativen Rollbalken und zeichnet schwebende, ziehbare Schieber entlang der horizontalen und vertikalen Achse.

## Eckpunkte der Integration

Reservieren Sie dem Host zunächst eine scrollbare Höhe oder Breite und hängen Sie den Kinderinhalt an das zurückgegebene `inner`. Rufen Sie `sync()` auf, um die Scrollleiste zu aktualisieren, nachdem Inhalte asynchron eingefügt oder gelöscht wurden oder ein Übergang von unsichtbar zu sichtbar stattgefunden hat. Räumen Sie beim Unmount zuerst den Kinderinhalt auf und rufen Sie anschließend `unmount()` auf.

## Anwendungsbeispiel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter und Rückgabewerte

- `dom`: übergeordneter Host-Knoten mit fester Höhe oder Breite
- `axis`: Scrollrichtung, `'v'` (vertikal) oder `'h'` (horizontal)
- `cls` ist ein zusätzlicher Stilklassenname. Für vertikale Listen mit unbestimmter Höhe, z. B. Dropdowns, kann `Scroll(container, 'v', 'Fit')` verwendet werden; setzen Sie dazu `max-height` am Wurzelknoten `.Scroll.V.Fit` der Scrollkomponente. Bei wenig Inhalt passt sich die Höhe an den Inhalt an, bei Überschreitung der Obergrenze wird automatisch Platz für die Scrollleiste freigehalten.
- Gibt `[inner, sync, unmount]` zurück: Inhaltscontainer, Funktion zur Neuberechnung der Abmessungen und Zerstörungsfunktion
- Zum Überwachen von Scrollen, Positionierung oder Zurücksetzen verwenden Sie den benannten Export `scrollView(inner)`, um den eigentlichen Scrollknoten abzurufen.
