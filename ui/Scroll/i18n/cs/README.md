# Lehký dvousměrný virtuální překryvný kontejner posuvníků

Skryje nativní posuvníky a vykreslí plovoucí táhací pozicek na svislé i vodorovné ose; kompatibilní s Web a Lynx `scroll-view`.

## Příklad použití

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry a vrácená hodnota

- `dom`: vnější hostitelský uzel s pevnou výškou nebo šířkou
- `axis`: směr posouvání, `'v'` (svislý) nebo `'h'` (vodorovný)
- `cls`: dodatečný třídní identifikátor stylu
- Vrací `[inner, unmount, sync]`: kontejner obsahu, funkce pro odmontování a funkce pro přepočet rozměrů
