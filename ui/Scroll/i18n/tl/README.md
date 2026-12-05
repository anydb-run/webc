# Magaan na Dual-End Virtual Overlay Scrollbar Container

Itago ang native na scrollbar at gumuhit ng floating na drag slider sa vertical at horizontal na axis, compatible sa Web at Lynx `scroll-view`.

## Mga Halimbawang Pagamit

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Mga Parametro at Return Value

- `dom`: Panlabas na may fixed na taas o lapad na host node
- `axis`: Direksyon ng pag-scroll, `'v'` (berikal) o `'h'` (pahalang)
- `cls`: Dagdag na class ng istilo
- Ibinabalik ang `[inner, unmount, sync]`: content container, destroy function, at size recalculation function
