# Side alboko tiraderaren panela

Beira-antzeko irteerako alboko tiraderaren osagaia; `ui/Scroll` birteko errolamendua, maskoraren bidezko ixtea, Esc tekla azkarra eta mugikorreko ukitu-keinuen bidezko ixtea barnean ditu.

## Konexio-puntu nagusiak

Pasatu ostalari bat eta `render(body, close)` funtzioa tiradera bat sortzeko, eta deitu `open()` funtzioari erakusteko. `close()` funtzioak tiradera ezkutatzen du eta haren edukia gordetzen du; aukeran, `onClose()` funtzioa ere exekutatzen da. Behin betiko kentzeko, deitu `unmount()` funtzioari; horrek edukia errendatzean itzultzen den garbitze-lojika ere exekutatzen du.

## Erabilera

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Tiraderaren edukia'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Parametroak

- `dom`: tiraderaren nodoa muntatzeko guraso-kontainerra
- `render(body, close)`: edukia errendatzeko itzulerakoa; garbitze-funtzio bat itzul dezake
- `side`: irteerako norabidea; aukerak: `'left'` (lehenetsia), `'right'`, `'top'`, `'bottom'`
- `onClose`: ixtean exekutatzen den itzulerakoa

`{ open, close, toggle, isOpen, body, sync, unmount }` itzultzen du.
