# Comhpháirt éadrom do shliotáin scrollaithe fíorúla dhá chríoch a chur os cionn a chéile

Scrolbhair nádúrtha a cheilt agus sleamhnáin shnámhacha tarraingthe a tharraingt ar an dá ais ingearach agus cothrománach, ar chomhoiriúnacht le `scroll-view` ar Web agus Lynx.

## Sampla úsáide

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paraiméadair agus luachanna ar ais

- nóid ósta an fhréamhchreathaigh le hard nó leithead socraithe
- `axis` treo scrolláid, `'v'` (ingearach) nó `'h'` (cothrománach)
- `cls`：ainm rang stíle breise
- Tabhair `[inner, unmount, sync]` ar ais: coimeádán an tsoláthair, feidhm scriosta agus feidhm ath-ríofa toiseach
