# Kartat dhe listat me xham mat pa kufi

Karta lidhjesh/veprimeve me teksturë xhami gjysmëtransparente dhe lista me rrjetë të përshtatshme; gjatë mbajtjes së treguesit mbi to, në anën e djathtë shfaqet një shigjetë e hollë dhe mbështetet dallimi i gjendjes së aktivizuar。

## Shembull përdorimi

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Kopjoje komponentin me një klikim', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrat dhe eksportet

- Eksporti parazgjedhur `Card(dom, item_li, onPick)`: ngarkon rrjetën e kartave; çdo element është `[name, brief, href?]` dhe kthen `[setList, unmount, setActive]`
- Eksporti me emërtim `cardOne(dom, name, brief, href, onTap)`: ngarkon një kartë të vetme dhe kthen `unmount()`
