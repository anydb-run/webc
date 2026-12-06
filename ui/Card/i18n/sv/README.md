# Sömlösa mattglas-kort och listor

Halvtransparenta länkar/åtgärdskort med glasliknande textur samt adaptiva rutnätslistor. Vid hovring visas en tunn pil till höger och aktiverat läge markeras.

## Användningsexempel

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponent för enkel kopiering', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrar och export

- Standardexport `Card(dom, item_li, onPick)`: Monterar ett kortrutnät där varje element är `[name, brief, href?]` och returnerar `[setList, unmount, setActive]`
- Namngiven export `cardOne(dom, name, brief, href, onTap)`: Monterar ett enskilt kort och returnerar `unmount()`
