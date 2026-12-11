# Kusikiliza nje ya elementi

Kusikiliza tukio la kubofya kwenye ukurasa; inapoamsha kazi ya kurudisha matokeo inapobofya nje ya nodi ya mizizi iliyowekwa, inafaa kwa kufumba tabaka linaloelea na menyu zinazoshuka.

## Mfano wa matumizi

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Vigezo na thamani zinazorudishwa

- `root`：Nodi ya chombo cha mipaka; kubofya ndani yake hakutazua kazi ya kurudisha matokeo
- `fn(event)`：Kazi ya kurudisha matokeo inayoamshwa inapobofya eneo la nje
- Inarudisha kazi ya kusafisha, inayotumiwa kuondoa usikilizaji wa jumla wa kubofya
