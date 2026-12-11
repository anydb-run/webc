# Sømløse kort og lister i mattglass

Halvgjennomsiktige kort med glassfølelse for lenker/operasjoner og en responsiv rutenettliste; ved hover vises en tynn pil på høyre side, og aktiv tilstand utheves.

## Brukseksempel

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Kopier', 'Kopier komponenten med ett klikk', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametere og eksport

- Standardutgang `Card(dom, item_li, onPick)`: monterer kortnettverket, hvert element er `[name, brief, href?]`, returnerer `[setList, setActive, unmount]`
- Navngitt eksport `cardOne(dom, name, brief, href, onTap)`: Monterer ett enkelt kort og returnerer `unmount()`.
