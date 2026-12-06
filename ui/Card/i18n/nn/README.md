# Problemfrie kort og lister med matt glas

Kort for lenkjer/operasjonar med gjennomskinleg glasutforming og eit responsivt rutenett av lister. Ved sveving kjem ei tynn pil fram på høgre side, og aktivert tilstand blir framheva.

## Bruksempel

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Kopier komponenten med eitt klikk', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrar og eksport

- Standardeksport `Card(dom, item_li, onPick)`: Monterer rutenettet med kort, der kvart element er `[name, brief, href?]`, og returnerer `[setList, unmount, setActive]`
- Namn eksport `cardOne(dom, name, brief, href, onTap)`: Monterer eitt enkelt kort og returnerer `unmount()`
