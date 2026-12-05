# Kontejner lehtë i rrjedhësit virtual me shtresim me dy krahë

Fsheh rrjedhësinat natyrale dhe vizaton sllajderët e tërheqjes me çal në të dy boshtet; i përputhshëm me Web dhe Lynx `scroll-view`.

## Shembull përdorimi

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrat dhe vlerat e kthyera

- `dom`: nylli pritës jashtëm me lartësi ose gjerësi të fiksuar
- `axis`: drejtimi i rrjedhjes, `'v'` (vertikale) ose `'h'` (orizontale)
- `cls`: emri shtesë i klasës së stileve
- Kthen `[inner, unmount, sync]`: kontejneri i përmbajtjes, funksioni i demontimit dhe funksioni i rilkompjutimit të masave
