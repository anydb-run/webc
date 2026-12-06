# Sømløse kort og lister i mattglass

Halvgjennomsiktige kort med glassfølelse for lenker/operasjoner og en responsiv rutenettliste; ved hover vises en tynn pil på høyre side, og aktiv tilstand utheves.

## Brukseksempel

```js
const [setList, unmount] = Card(
  host,
  [['Kopier', 'Kopier komponenten med ett klikk', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametere og eksport

- Standardeksport `Card(dom, item_li, onPick)`: Monterer kortrutenettet, der hvert element er `[name, brief, href?]`, og returnerer `[setList, unmount, setActive]`.
- Navngitt eksport `cardOne(dom, name, brief, href, onTap)`: Monterer ett enkelt kort og returnerer `unmount()`.
