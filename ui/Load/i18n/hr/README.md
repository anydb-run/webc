# Animacija učitavanja u čistom CSS-u

Lagana komponenta kružne animacije učitavanja, implementirana isključivo stilovima na temelju dizajnerskih tokena `Lg`, zadano koristi suzdržane neutralne sive tonove (koje je moguće nadjačati pomoću `--c-load`), automatski se prilagođava postavkama smanjenog pokreta i nema nikakvih JS izvoza tijekom izvođenja.

## Primjer upotrebe

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Opis stilskih klasa

- `.Load`: zadani kružni pokazatelj učitavanja dimenzija `24x24px`
- `.Load.Sm`: kompaktni pokazatelj dimenzija `16x16px` za upotrebu u retku ili gumbu
- `.Load.Big`: uočljiv pokazatelj učitavanja dimenzija `36x36px`
- `.LoadBox`: centrirani spremnik za rezervaciju prostora (zadana minimalna visina `120px`), često se koristi kao privremeno mjesto prije postavljanja asinkronog sadržaja
