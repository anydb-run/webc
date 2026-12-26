# VirtualList Virtuelle Liste

In Kombination mit `Scroll` werden lange Listen nur im sichtbaren Bereich gerendert. Zeilenumbrüche und gleich hohe Gitterzeilen werden unterstützt. Die Demo umfasst zehntausend Datensätze.

`VirtualList(view, list, estimate, render, grid = false)` gibt `{ init, reveal, unmount }` zurück.

- `view` übernimmt `scrollView(inner)`; `list` ist das Element für die Einträge, in der Regel `inner` selbst.
- `estimate` ist die geschätzte Zeilenhöhe in Pixeln, ohne Gitterabstand. Für ein mehrspaltiges Gitter `grid = true` übergeben.
- `render(start, end)` aktualisiert die direkten Kindknoten synchron; der Bereich enthält den Start, nicht den Endpunkt. Beim Klick den lokalen Index um `start` verschieben.
- `init(count)` setzt die Scrollposition nach Datenänderung zurück. Bei höchstens 32 Einträgen werden alle direkt gerendert.
- `reveal(index, block)` scrollt zum angegebenen Eintrag; standardmäßig nur die nötige Distanz, alternativ `'center'` übergeben zum Zentrieren.
- `unmount()` entfernt die Listener und stellt die Platzhalterformate wieder her; die Kindknoten der Liste werden vom Aufrufer verwaltet.
