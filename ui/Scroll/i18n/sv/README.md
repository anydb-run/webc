# Lättviktsbehållare för virtuella, överlagrade rullningslister i båda riktningarna

Döljer de inbyggda rullningslisterna och ritar flytande dra-och-släpp-hanter på både vertikal och horisontell axel. Kompatibel med `scroll-view` i både Web och Lynx.

## Exempel på användning

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrar och returvärden

- `dom`: Den yttre värdnoden med fast höjd eller bredd
- `axis`: Rullningsriktning, `'v'` (vertikal) eller `'h'` (horisontell)
- `cls`: Ytterligare stilklass
- Returnerar `[inner, unmount, sync]`: innehållsbehållare, avmonteringsfunktion och storleksberäkningsfunktion
