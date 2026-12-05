# Ľahký obojstranný virtuálny prekryvový kontajner posuvníka

Skryje natívne posuvníky a vykreslí plávajúce ťahacie jazdce na oboch osiach, kompatibilné s Webom aj Lynx `scroll-view`.

## Príklad použitia

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametre a návratové hodnoty

- `dom`: vonkajší hostiteľský uzol s pevnou výškou alebo šírkou
- `axis`: smer posúvania, `'v'`（vertikálne）alebo `'h'`（horizontálne）
- `cls`: dodatočná trieda štýlu
- Navráti `[inner, unmount, sync]`: kontajner obsahu, funkcia na zrušenie a funkcia na prepočítanie rozmerov
