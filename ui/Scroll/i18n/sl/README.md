# Lahkotna dvokončna posoda za virtualne prekrivajoče se drsne vrstice

Skrije izvorne drsne vrstice in na vodoravni ter navpični osi nariše lebdeče drsne ključe, združljivo s spletnim in Lynxovim `scroll-view`.

## Primer uporabe

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri in vračane vrednosti

- `dom`: zunanji gostiteljski vozel z določeno višino ali širino
- `axis`：smer pomika, `'v'` (navpično) ali `'h'` (vodoravno)
- cls: dodatno ime razreda sloga
- Vrne `[inner, unmount, sync]`: vsebinsko ogrodje, funkcijo za uničenje in funkcijo za preračun velikosti
