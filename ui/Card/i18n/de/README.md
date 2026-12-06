# Nahtlose Karten und Listen mit matter Glasoptik

Karten für Links/Aktionen in transluzenter Glasoptik sowie ein adaptives Grid-Listenlayout; beim Drüberfahren erscheint rechts ein feiner Pfeil und der aktive Zustand wird hervorgehoben.

## Anwendungsbeispiel

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponente per Ein-Klick kopieren', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameter und Exporte

- Standardexport `Card(dom, item_li, onPick)`: Mountet ein Karten-Grid, jeder Eintrag ist `[name, brief, href?]`, gibt `[setList, unmount, setActive]` zurück
- Benannter Export `cardOne(dom, name, brief, href, onTap)`: Mountet eine einzelne Karte und gibt `unmount()` zurück
