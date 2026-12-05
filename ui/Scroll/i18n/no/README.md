# Lettviktig beholder for virtuell overlayrullefelt i begge ender

Skjuler native rullefelt og tegner flytende dra-og-slipp-glider i både horisontal og vertikal akse, kompatibel med Web og Lynx `scroll-view`.

## Brukseksempel

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametere og returverdier

- `dom`: Ytre vertsnod med fast høyde eller fast bredde
- `axis`: Rulletretning, `'v'` (vertikal) eller `'h'` (horisontal)
- `cls`: Ekstra stilklasse
- Returnerer `[inner, unmount, sync]`: Innholdskontainer, destruksjonsfunksjon og funksjon for dimensjonsberegning
