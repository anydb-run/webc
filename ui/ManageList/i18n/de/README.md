# Eine Liste mit Prioritäten und einem Aktionsmenü

Wird nach Priorität von hoch nach niedrig angezeigt; bei gleicher Priorität bleibt die ursprüngliche Reihenfolge erhalten. Geeignet, um das aktuelle Konto oder die wichtigsten Kontaktdaten in die erste Zeile zu setzen. Die ursprüngliche Liste wird nicht verändert.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Auswählen'])
  }
)
```

`render(item, { row, tools, menu, un_li })` wird für jedes Datenelement einmal ausgeführt. Der Hauptinhalt wird an `row` angehängt, das Profilbild oder zusätzliche Schaltflächen an `tools`. Ist der Werkzeugbereich leer, wird er automatisch weggelassen.

`menu([[pick, iconClass?], ...])` verwendet [DropMenu](https://webc.site/zh/ui/DropMenu). Nach der Auswahl wird `pick(trigger)` aufgerufen. Das zurückgegebene `init(title, label_li)` kann den Text direkt aktualisieren. Zusätzliche Event-Listener und Bereinigungsfunktionen für Unterbausteine werden in `un_li` gesammelt; beim Verlassen der Seite wird `unmount()` aufgerufen.

## Parameter und Exporte

`ManageList(dom, item_li, priority, render)` gibt eine Deinitialisierungsfunktion zurück.

- `dom` ist der Ankercontainer, `item_li` das ursprüngliche Datenarray, und `priority(item)` gibt eine numerische Priorität zurück. Die Sortierung erfolgt stabil von hoch nach niedrig; das ursprüngliche Array wird nicht verändert.
- `render(item, context)` erstellt den Inhalt für jedes Datenelement. `context` enthält `row`, `tools`, `menu` und `un_li`. `row` ist der Knoten der Hauptzeile, `tools` der Knoten des Werkzeugbereichs, und `un_li` sammelt Event-Listener sowie Bereinigungsfunktionen für Unterbausteine.
- `menu(action_li)` erstellt ein Aktionsmenü. Jedes Element von `action_li` hat die Form `[pick, iconClass?]`. Es wird die Initialisierungsfunktion `init(title, label_li)` von DropMenu zurückgegeben.
