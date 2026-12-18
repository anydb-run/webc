# Sujuvad mattklaasist kaardid ja loendid

Pool-läbipaistva klaasiefektiga lingi- ja toimingukaardid ning adaptiivne ruudustikuloend; hiirega üle sõites ilmub paremal õhuke nool ja toetakse aktiivse oleku esiletõstmist.

## Kasutusnäide

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Komponenti üheklõpsuga kopeerimine', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parameetrid ja eksport

- Vaikeeksport `Card(dom, item_li, onPick)`: kinnitab kaardivõre, iga element on `[name, brief, href?]`, tagastab `[setList, setActive, unmount]`
- Nimetatud eksport `cardOne(dom, name, brief, href, onTap)`: kinnitab ühe kaardi ja tagastab `unmount()`
