# Side Panel tŵr ochr

Uned tŵr ochr sliwio arddull gwydr, sy'n cynnwys `ui/Scroll` ar gyfer sgrolio rhithwir, cau trwy mask, allwedd fflyd Esc a chau trwy symudiad sliwio ar ddyfeisiau symudol.

## Pwyntiau cysylltu

Cyflwynwch y gwesteiwr a `render(body, close)` i greu'r drôr, yna galwch `open()` i'w ddangos. Mae `close()` yn cuddio'r drôr ac yn cadw'r cynnwys; mae'r `onClose()` dewisol yn cael ei weithredu ar yr un pryd. I'w ddileu'n llwyr, galwch `unmount()`, sydd hefyd yn gweithredu'r logeg glanhau a ddychwelir gan ffwythiant rhedeg y cynnwys.

## Defnydd

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Cynnwys y tŵr'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramedrau

- `dom`: y cynhwysydd rhiant lle mae'r nod tŵr yn cael ei glymu
- `render(body, close)`: galwad ôl i renderio'r cynnwys, a all ddychwelyd ffwythiant glanhau
- `side`: y cyfeiriad sliwio, gyda dewis o `'left'` (rhagosodedig), `'right'`, `'top'` neu `'bottom'`
- `onClose`: galwad ôl a ysgogir pryd caiff ei chau

Dychwelir `{ open, close, toggle, isOpen, body, sync, unmount }`.
