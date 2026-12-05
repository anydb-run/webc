# Lagani kontejner za virtualne preklopljene trake za pomicanje na oba kraja

Skriva izvorne trake za pomicanje i crta plutajuće klizače za povlačenje po horizontalnoj i vertikalnoj osi, kompatibilno s Webom i Lynx `scroll-view`.

## Primjeri uporabe

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri i povratne vrijednosti

- `dom`: vanjski host čvor s fiksiranom visinom ili širinom
- `axis`: smjer pomicanja, `'v'` (vertikalno) ili `'h'` (horizontalno)
- `cls`: dodatno ime klase stila
- Povratna vrijednost `[inner, unmount, sync]`: kontejner za sadržaj, funkcija uništavanja i funkcija za ponovno izračunavanje dimenzija
