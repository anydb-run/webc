# Mezu-ohol arin pilaketua (egoera arrunta eta akats-egoera onartzen dituena)

Pantailaren goiko eskuineko izkinan eskuz itxi edo berez desagertu daitezkeen mezu-ohol flotatzaileak pilatuz bistaratzen ditu, Web eta Lynx-ekin bateragarria.

## Erabilera-adibidea

```js
import { toast, toastErr } from './Toast/_.js'

toast('Aldaketak gorde egin dira', 3)
toastErr('Sareko eskaerak huts egin du')
```

## Parametroak eta esportazioak

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：mezu-ohola erakusten du eta ixteko `close()` funtzioa itzultzen du; `timeout_s = 0` denean, ez da automatikoki ixten
- `toastErr(msg_or_render, timeout_s = 5, dom)`：akats-estilo gorriko mezu-ohola erakusten du
- Esportazio lehenetsia `toast`-aren berdina da
