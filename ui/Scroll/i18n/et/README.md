# Kerge kahepooleline virtuaalne ülekatte kerimisriba konteiner

Peidab algse kerimisriba ja joonistab nii vertikaal- kui ka horisontaalteljel hõljuvaid lohistatavaid liugureid, ühildudes veebi ja Lynxi `scroll-view`-ga.

## Kasutusnäide

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parameetrid ja tagastusväärtused

- `dom`: väline kõrguse või laiusega kindlaksmääratud emasõlm
- `axis`: kerimissuund, `'v'` (vertikaalne) või `'h'` (horisontaalne)
- `cls`: lisatav stiiliklassi nimi
- Tagastab `[inner, unmount, sync]`: sisukonteiner, hävitamisfunktsioon ja suuruse ümberarvutamise funktsioon
