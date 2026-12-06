# Walang-hangganang frosted glass na card at listahan

Mga link/operation card na may translucent na glass-like texture at adaptive grid listahan; kapag i-hover, lilitaw ang manipis na arrow sa kanan at sinusuportahan ang highlight sa active state.

## Halimbawa ng paggamit

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'I-copy ang component sa isang click', '/Copy']],
  ([name]) => console.log(name)
)
```

## Mga parameter at export

- Default na inilalabas ang `Card(dom, item_li, onPick)`: i-mount ang card grid, bawat item ay `[name, brief, href?]`, nagbabalik ng `[setList, unmount, setActive]`
- Named export na `cardOne(dom, name, brief, href, onTap)`: i-mount ang isang card at ibalik ang `unmount()`
