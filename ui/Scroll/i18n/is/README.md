# Léttur tvíhliða sýndarofanpökkunarhlutur fyrir rúllulistur

Fela innbyggða rúllulistann og teikna sveiflandi dráttarhnep á bæði láréttan og lóðréttan ás, samhæft við `scroll-view` í Web og Lynx.

## Notkunardæmi

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Stiklar og endurgildi

- `dom`: Ytri geymsluhnútur með föstu hæð eða breidd
- `axis`: Skrunstefna, `'v'` (lodrétt) eða `'h'` (lárétt)
- `cls`: Auka stílaflokkur
- Skila `[inner, unmount, sync]`: Innihaldshólfi, eyðslufall og stærðaráfrakan
