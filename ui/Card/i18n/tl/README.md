# Walang-hangganang frosted glass na card at listahan

Mga link/operation card na may translucent na glass-like texture at adaptive grid listahan; kapag i-hover, lilitaw ang manipis na arrow sa kanan at sinusuportahan ang highlight sa active state.

## Halimbawa ng paggamit

```js
const [setList, setActive, unmount] = Card(
  host,
  [['Copy', 'I-copy ang component sa isang click', '/Copy']],
  ([name]) => console.log(name)
)
```

## Mga parameter at export

- Default export `Card(dom, item_li, onPick)`: I-mount ang card grid, kung saan ang bawat item ay `[name, brief, href?]`, at magbabalik ng `[setList, setActive, unmount]`
- Named export na `cardOne(dom, name, brief, href, onTap)`: i-mount ang isang card at ibalik ang `unmount()`
