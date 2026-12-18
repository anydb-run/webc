# Fshih kur rrëshqet poshtë, shfaq kur rrëshqet lart

Monitoron drejtimin e rrëshqitjes së kontejnerit dhe, me një prag debouncing, aktivizon fshehjen ose shfaqjen e shiritit të navigimit ose të shiritit të mjeteve pezullues.

## Shembull përdorimi

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrat dhe vlerat e kthyera

- `scroll_view`: elementi i kontejnerit që monitoron rrëshqitjen
- `onChange(hide)`: funksioni i kthimit kur ndryshon gjendja; përcjell `true` kur fshihet duke rrëshqitur poshtë dhe `false` kur shfaqet duke rrëshqitur lart
- `offset = 48`: pragu i sigurisë në majë; shfaqet gjithmonë kur largësia e rrëshqitjes nuk e tejkalon këtë vlerë
- `delta = 6`: pragu i hapit për debouncing; filtron lëkundjet e vogla për të shmangur ndezjen e shpeshë
- Kthen funksionin e pastrimit `unmount()`, i cili përdoret për të çlidhur monitorimin e rrëshqitjes
