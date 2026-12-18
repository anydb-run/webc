# Leichtgewichtiger virtueller Overlap-Rollbalken-Container

Versteckt die nativen Rollbalken und zeichnet schwebende, ziehbare Schieber entlang der horizontalen und vertikalen Achse.

## Anwendungsbeispiel

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameter und Rückgabewerte

- `dom`: übergeordneter Host-Knoten mit fester Höhe oder Breite
- `axis`: Scrollrichtung, `'v'` (vertikal) oder `'h'` (horizontal)
- `cls`: Zusätzliche Stilklassen hinzufügen
- Gibt `[inner, sync, unmount]` zurück: Inhaltscontainer, Funktion zur Neuberechnung der Abmessungen und Zerstörungsfunktion
