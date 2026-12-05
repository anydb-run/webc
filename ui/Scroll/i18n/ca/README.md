# Contenedor lleuger de barra de desplaçament virtual superposada per a ambdues direccions

Amaga la barra de desplaçament nativa i dibuixa un control lliscant flotant en ambdós eixos, compatible amb `scroll-view` de Web i Lynx.

## Exemple d'ús

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Paràmetres i valors de retorn

- `dom`: node host exterior amb alçada o amplada fixa
- `axis`: direcció de desplaçament, `'v'` (vertical) o `'h'` (horizontal)
- `cls`: classe d'estil addicional
- Retorna `[inner, unmount, sync]`: contenidor de contingut, funció de destrucció i funció de recàlcul de dimensions
