# Lichtgewichtige virtuele overlay-scrollbalkcontainer met dubbele uiteinden

Verbergt de inbuilt scrollbalk en tekent zwevende sleepregelaars op zowel de verticale als de horizontale as; compatibel met Web en Lynx `scroll-view`.

## Gebruiksvoorbeeld

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameters en retourwaarden

- `dom`: buitenste hostknoop met vaste hoogte of breedte
- `axis`: scrollrichting, `'v'` (verticaal) of `'h'` (horizontaal)
- `cls`: extra stijlklassenamen
- Geeft `[inner, unmount, sync]` terug: inhoudscontainer, destructiefunctie en functie voor het herberekenen van afmetingen
