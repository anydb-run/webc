# Bara nîşana peyamê ya sivik a ber hev (piştgirî dide rewşa normal û xebatê)

Li goşa jorîn a rast a ekranê, barên erdiza peyamê li ser hev tên nîşandan; mirov dikare wan bi destê xwe birin an jî ew bi xwe ve tên veşartin, û bi Web û Lynx lihevûhatinê heye.

## Mînaka bikaranînê

```js
import { toast, toastErr } from './Toast/_.js'

toast('Guertîn hat tohanîn', 3)
toastErr('Daxwaza torê bi ser neket')
```

## Parametre û Rabezkirin

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Bara agahdariya toast nîşan dide û fonksiyona `close()` ya girtinê vedigerîne; dema `timeout_s = 0` be, bi xweber nayê girtin
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Bara agahdariya toast bi şêweya sor a xeletiyê nîşan dide
- Vegerandina bingehîn wekî `toast` e
