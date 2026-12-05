# Malpeza duflanka virtuala supermetita rulbarilo-kontenilo

Kaŝu la originan rulilon kaj desegnu flotajn tirajn glitilojn laŭ ambaŭ aksoj, kongruajn kun `scroll-view` de Web kaj Lynx.

## Ekzemplo de uzado

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametroj kaj returnvaloroj

- `dom`: ekstera gastiga nodo kun fiksa alto aŭ larĝo
- `axis`：rulado direkto, `'v'` (vertikale) aŭ `'h'` (horizontale)
- cls: Aldona stila klasnomo
- `[inner, unmount, sync]`: enhava-kontenilo, detrua funkcio kaj funkcio por rekalkuli la grandecon
