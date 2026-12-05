# Container ușor pentru suprapunerea barelor de derulare pe ambele capete

Ascundeți bara de derulare nativă și desenați un cursor flotant, tratabil, pe ambele axe, orizontală și verticală, compatibil cu `scroll-view` din Web și Lynx.

## Exemplu de utilizare

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri și valori returnate

- Nod gazdă exterior cu înălțime sau lățime fixă
- `axis`：direcția de derulare, `'v'` (verticală) sau `'h'` (orizontală)
- `cls`：numele clasei de stil suplimentare
- Returnează `[inner, unmount, sync]`：container de conținut, funcție de demontare și funcție de recalculare a dimensiunilor
