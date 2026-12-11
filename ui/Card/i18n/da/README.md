# Problemfri matglas-kort og -lister

Halvtransparente kort med glaseffekt til links/aktioner samt en responsiv gitterliste, der viser en tynd pil i højre side ved hover og understøtter fremhævelse i aktiveret tilstand.

## Brugseksempel

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Kopier komponent med ét klik', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametre og eksport

- Standardudførsel af `Card(dom, item_li, onPick)`: monterer kortgitteret, hvor hvert element er `[name, brief, href?]`, og returnerer `[setList, setActive, unmount]`
- Navngivet eksport `cardOne(dom, name, brief, href, onTap)`: Monterer et enkelt kort og returnerer `unmount()`
