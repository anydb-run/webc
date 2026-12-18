# Nahtlose Karten und Listen mit matter Glasoptik

Karten für Links/Aktionen in transluzenter Glasoptik sowie ein adaptives Grid-Listenlayout; beim Drüberfahren erscheint rechts ein feiner Pfeil und der aktive Zustand wird hervorgehoben.

## Anwendungsbeispiel

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponente per Ein-Klick kopieren', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameter und Exporte

- Standardmäßig wird `Card(dom, item_li, onPick)` exportiert: Rendert ein Kartenraster, wobei jeder Eintrag als `[name, brief, href?]` vorliegt; gibt `[setList, setActive, unmount]` zurück.
- Benannter Export `cardOne(dom, name, brief, href, onTap)`: Mountet eine einzelne Karte und gibt `unmount()` zurück
