# Kevyt kaksipäinen virtuaalinen päällekkäinen vierityspalkkikontainer

Piilota alkuperäinen vierityspalkki ja piirrä kelluvat, siirrettävät liukusäätimet sekä vaakasuunnassa että pystysuunnassa yhteensopivasti Webin ja Lynxin `scroll-view`-elementin kanssa.

## Käyttöesimerkki

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrit ja palautusarvot

- `dom`：Ylempi, kiinteän korkeuden tai leveyden omaava emopäde
- `axis`: vierityssuunta, `'v'` (pystysuunta) tai `'h'` (vaakasuunta)
- `cls`：Lisätään tyyliluokan nimi
- Palauttaa `[inner, unmount, sync]`: sisällön säiliö, tuhoamistoiminto ja koon uudelleenlaskentafunktio
