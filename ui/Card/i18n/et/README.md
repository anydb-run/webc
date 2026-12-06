# Sujuvad mattklaasist kaardid ja loendid

Pool-läbipaistva klaasiefektiga lingi- ja toimingukaardid ning adaptiivne ruudustikuloend; hiirega üle sõites ilmub paremal õhuke nool ja toetakse aktiivse oleku esiletõstmist.

## Kasutusnäide

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Komponenti üheklõpsuga kopeerimine', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameetrid ja eksport

- Vaikimisi eksport `Card(dom, item_li, onPick)`: kinnitab kaardiruudustiku, iga kirje on vormis `[name, brief, href?]`, tagastab `[setList, unmount, setActive]`
- Nimetatud eksport `cardOne(dom, name, brief, href, onTap)`: kinnitab ühe kaardi ja tagastab `unmount()`
