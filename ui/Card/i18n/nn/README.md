# Problemfrie kort og lister med matt glas

Kort for lenkjer/operasjonar med gjennomskinleg glasutforming og eit responsivt rutenett av lister. Ved sveving kjem ei tynn pil fram på høgre side, og aktivert tilstand blir framheva.

## Bruksempel

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Kopier komponenten med eitt klikk', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrar og eksport

- Standardeksporterer `Card(dom, item_li, onPick)`: festar kortgitteret, kvar post er `[name, brief, href?]`, og returnerer `[setList, setActive, unmount]`
- Namn eksport `cardOne(dom, name, brief, href, onTap)`: Monterer eitt enkelt kort og returnerer `unmount()`
