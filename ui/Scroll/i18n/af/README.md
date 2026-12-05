# Ligte dubbele-kant virtuele oorlaag-rolbalkhouer

Verberg die oorspronklike rolbalk en teken zwevende sleepgleuwe op beide die horisontale en vertikale as, versoenbaar met Web en Lynx se `scroll-view`.

## Voorbeeldgebruik

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en teruggawes

- `dom`: Buiteste gasheerknooppunt met vaste hoogte of breedte
- `axis`: Rolrigting, `'v'` (vertikaal) of `'h'` (horisontaal)
- Voeg ’n stylklasnaam by
- `[inner, unmount, sync]`: die inhoudskontainer, vernietigingsfunksie en herberekeningsfunksie vir afmetings
