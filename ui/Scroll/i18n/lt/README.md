# Lengvas dviejų galų virtualus persidengiantis slinkties juostos konteineris

Paslėpti natyvinį slenkamąjį juostą ir abiem ašimis nubraižyti kilnojamus vilkimo slankiklius, suderinamus su Web ir Lynx `scroll-view`.

## Naudojimo pavyzdys

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrai ir grąžinamosios reikšmės

- `dom`: išorinis talpinantis mazgas su fiksuotu aukščiu arba plotiu
- `axis`：slinkimo kryptis, `'v'` (vertikali) arba `'h'` (horizontali)
- `cls`：pridedama stilių klasės pavadinimas
- Grąžina `[inner, unmount, sync]`: turinio konteinerį, sunaikinimo funkciją ir dydžio perskaičiavimo funkciją
