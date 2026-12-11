# Side alboko tiraderaren panela

Beira-antzeko irteerako alboko tiraderaren osagaia; `ui/Scroll` birteko errolamendua, maskoraren bidezko ixtea, Esc tekla azkarra eta mugikorreko ukitu-keinuen bidezko ixtea barnean ditu.

## Erabilera

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Tiraderaren edukia'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametroak

- `dom`: tiraderaren nodoa muntatzeko guraso-kontainerra
- `side`: irteerako norabidea; aukerak: `'left'` (lehenetsia), `'right'`, `'top'`, `'bottom'`
- `render(body, close)`: edukia errendatzeko itzulerakoa; garbitze-funtzio bat itzul dezake
- `onClose`: ixtean exekutatzen den itzulerakoa

`{ open, close, toggle, isOpen, body, sync, unmount }` itzultzen du.
