# Naadloze matglazen kaarten en lijsten

Transparante, glasachtige link-/actiekaarten en een adaptieve rasterlijst; bij het zweven verschijnt rechts een dunne pijl en wordt actieve highlight ondersteund.

## Gebruiksvoorbeeld

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Component met één klik kopiëren', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameters en exports

- Standaard export `Card(dom, item_li, onPick)`: monteert het kaartennetwerk; elk item is `[name, brief, href?]` en retourneert `[setList, unmount, setActive]`
- Genaamde export `cardOne(dom, name, brief, href, onTap)`: monteert een enkele kaart en retourneert `unmount()`
