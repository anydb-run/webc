# Side Panel tŵr ochr

Uned tŵr ochr sliwio arddull gwydr, sy'n cynnwys `ui/Scroll` ar gyfer sgrolio rhithwir, cau trwy mask, allwedd fflyd Esc a chau trwy symudiad sliwio ar ddyfeisiau symudol.

## Defnydd

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Cynnwys y tŵr'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramedrau

- `dom`: y cynhwysydd rhiant lle mae'r nod tŵr yn cael ei glymu
- `side`: y cyfeiriad sliwio, gyda dewis o `'left'` (rhagosodedig), `'right'`, `'top'` neu `'bottom'`
- `render(body, close)`: galwad ôl i renderio'r cynnwys, a all ddychwelyd ffwythiant glanhau
- `onClose`: galwad ôl a ysgogir pryd caiff ei chau

Dychwelir `{ open, close, toggle, isOpen, body, sync, unmount }`.
