# Problemfri matglas-kort og -lister

Halvtransparente kort med glaseffekt til links/aktioner samt en responsiv gitterliste, der viser en tynd pil i højre side ved hover og understøtter fremhævelse i aktiveret tilstand.

## Brugseksempel

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Kopier komponent med ét klik', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametre og eksport

- Standardeksport `Card(dom, item_li, onPick)`: Monterer kortgitteret, hvor hvert element er `[name, brief, href?]`, og returnerer `[setList, unmount, setActive]`
- Navngivet eksport `cardOne(dom, name, brief, href, onTap)`: Monterer et enkelt kort og returnerer `unmount()`
