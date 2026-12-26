# Aftalning í hringi

Svartur hringbogur minnkar með tímanum, og í miðju hningjar sýnast eftirstandandi sekúndur. Hægt er að staðsetja við texta hnapps eða nota sjálfstæð.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` Returnar starfsfall og upplausnarfall. Köllun á sér stað strax við upphaf, uppfærsla á sekúndu, og við lok köllun með `0` en feldur hringurinn.
- `init(seconds, end?)` Tekur við heildar sekúndum og valfrjálsum loksstimpli (ms). Þegar loksstimpli er útvistað, ræst frá núnu. Við endurheimt á núverandi aftalningu sendir frumlegri heildar sekúndur og loksstimpli, og hringbogur heldur áfram á núverandi stöðu.
- Afturköllun á `init` skiptir út fyrir síðasta tíma. `init(0)` endar strax, `unmount()` hreinsar tímatölu og fjarlægir hringinn.
