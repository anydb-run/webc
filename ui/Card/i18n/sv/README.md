# Sömlösa mattglas-kort och listor

Halvtransparenta länkar/åtgärdskort med glasliknande textur samt adaptiva rutnätslistor. Vid hovring visas en tunn pil till höger och aktiverat läge markeras.

## Användningsexempel

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponent för enkel kopiering', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrar och export

- Standardexport `Card(dom, item_li, onPick)`: monterar kortnätet, där varje element är `[name, brief, href?]`, och returnerar `[setList, setActive, unmount]`
- Namngiven export `cardOne(dom, name, brief, href, onTap)`: Monterar ett enskilt kort och returnerar `unmount()`
