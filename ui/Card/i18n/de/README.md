# Nahtlose Karten und Listen mit matter Glasoptik

Karten für Links/Aktionen in transluzenter Glasoptik sowie ein adaptives Grid-Listenlayout; beim Drüberfahren erscheint rechts ein feiner Pfeil und der aktive Zustand wird hervorgehoben.

## Wichtige Punkte zur Anbindung

Rufen Sie `Card(dom)` zum Mounten auf. Bei der Anzeige von normalen Links mit `init(item_li, index?)` übernimmt der Browser die Weiterleitung. Wenn Sie `onPick(item, index)` übergeben, wechselt der Klick zunächst die ausgewählte Position und übergibt anschließend das ursprüngliche Element sowie den Index an den Callback, damit die Anwendung die Navigation selbst steuert. Mit `setActive(-1)` wird die Hervorhebung entfernt; beim Verlassen der Seite rufen Sie `unmount()` auf.

## Anwendungsbeispiel

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Ein-Klick-Kopierkomponente', '/Copy']], 0)
```

## Parameter und Exporte

- `Card(dom, onPick?)` gibt `[init, setActive, unmount]` zurück. Jedes Element hat die Form `[name, brief, href?]`. Wenn bei `init` der Index weggelassen wird, bleibt die noch gültige Auswahlposition erhalten.
- Benannter Export `cardOne(dom, name, brief, href, onTap)`: Mountet eine einzelne Karte und gibt `unmount()` zurück
- `.Card > .Name` verwendet ein horizontales Flex-Layout mit Umbruch, damit Statusbadges neben dem Titel nebeneinander angeordnet werden können
- `.Card.Draft`: Entwurfsvariante mit gestrichenem, dünnem Rahmen in Amber und hellem, warmem Glas-Hintergrund – dient in der Entwicklungsumgebung zur Unterscheidung unveröffentlichter Einträge
