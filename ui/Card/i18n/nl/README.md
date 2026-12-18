# Naadloze matglazen kaarten en lijsten

Transparante, glasachtige link-/actiekaarten en een adaptieve rasterlijst; bij het zweven verschijnt rechts een dunne pijl en wordt actieve highlight ondersteund.

## Gebruiksvoorbeeld

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Component met één klik kopiëren', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameters en exports

- Standaard exporteert `Card(dom, item_li, onPick)` een kaartengrid, waarbij elk item `[name, brief, href?]` is, en retourneert `[setList, setActive, unmount]`
- Genaamde export `cardOne(dom, name, brief, href, onTap)`: monteert een enkele kaart en retourneert `unmount()`
