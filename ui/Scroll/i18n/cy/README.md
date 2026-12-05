# Cynhwysydd ysgafn ar gyfer bariau sgrolio rhithwir uwchlaw ar ddau bennau

cuddio'r sgroliwr gwreiddiol a thynnu sgwâr llwyr ar y ddau echelin fertigol a llorweddol, yn gydnaws â `scroll-view` ar Web a Lynx.

## Enghraifft o ddefnydd

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paramedrau a gwerthoedd dychwelyd

- Nôd gwesteiwr allanol â uchder neu led penodol
- `axis`：cyfeiriad y sgorrio, `'v'` (fertigol) neu `'h'` (llorweddol)
- `cls`：Ychwanegwch enw dosbarth arddulliol
- `inner, unmount, sync`
