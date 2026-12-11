# Side Pannal drathair taobh

Co-phàirt drathair taobh glainneach a' sleamhnachadh a-mach, le sgroladh bho-fhàilte `ui/Scroll`, dùnadh tro mhasg, iuchair-ghoirid Esc, agus dùnadh tro ghluasad sleamhnachaidh air innealan gluasadach.

## Cleachdadh

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Susbaint an drathair'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Paramadairean

- `dom`: an cùis phàrant air a bheil nòd an drathair air a chur
- `side`: an taobh a nì an drathair a' sleamhnachadh a-mach, roghainnean: `'left'` (àbhaisteach), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: call-back dealbhadh susbaint, faodaidh e gnìomh glanadh a thoirt air ais
- `onClose`: call-back a thèid a chur an gnìomh nuair a thèid a dhùnadh

Tilleidh `{ open, close, toggle, isOpen, body, sync, unmount }`.
