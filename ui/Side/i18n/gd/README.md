# Side Pannal drathair taobh

Co-phàirt drathair taobh glainneach a' sleamhnachadh a-mach, le sgroladh bho-fhàilte `ui/Scroll`, dùnadh tro mhasg, iuchair-ghoirid Esc, agus dùnadh tro ghluasad sleamhnachaidh air innealan gluasadach.

## Prìomh phuingean ceangail

Thoir a-steach an t-òstair agus `render(body, close)` gus an drathair a chruthachadh, agus gairm `open()` airson a shealltainn. Bidh `close()` a’ falach an drathair agus a’ gleidheadh an t-susbaint, agus thèid `onClose()` roghnach a chur an gnìomh an uair sin. Gus a thoirt air falbh gu bràth, gairm `unmount()`, a chuireas an gnìomh cuideachd an loidsig glanaidh a thill an gnìomh rèiteachaidh susbaint.

## Cleachdadh

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Susbaint an drathair'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramadairean

- `dom`: an cùis phàrant air a bheil nòd an drathair air a chur
- `render(body, close)`: call-back dealbhadh susbaint, faodaidh e gnìomh glanadh a thoirt air ais
- `side`: an taobh a nì an drathair a' sleamhnachadh a-mach, roghainnean: `'left'` (àbhaisteach), `'right'`, `'top'`, `'bottom'`
- `onClose`: call-back a thèid a chur an gnìomh nuair a thèid a dhùnadh

Tilleidh `{ open, close, toggle, isOpen, body, sync, unmount }`.
