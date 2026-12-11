# Kartat dhe listat me xham mat pa kufi

Karta lidhjesh/veprimeve me teksturë xhami gjysmëtransparente dhe lista me rrjetë të përshtatshme; gjatë mbajtjes së treguesit mbi to, në anën e djathtë shfaqet një shigjetë e hollë dhe mbështetet dallimi i gjendjes së aktivizuar。

## Shembull përdorimi

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'Kopjoje komponentin me një klikim', '/Copy']],
  ([name]) => console.log(name)
)
```

## Parametrat dhe eksportet

- Default export `Card(dom, item_li, onPick)`: mounts a card grid, where each item is `[name, brief, href?]`, and returns `[setList, setActive, unmount]`
- Eksporti me emërtim `cardOne(dom, name, brief, href, onTap)`: ngarkon një kartë të vetme dhe kthen `unmount()`
