# Slinkimo inkarų pažymėjimo stebėjimas

Lengvas grynojo JS slinkimo stebėtojas, realiuoju laiku apskaičiuojantis šiuo metu peržiūrimo pavadinimo indeksą naršyklės lange ar slenkamame konteineryje ir automatiškai pažymintis šoninės juostos turinį; taip pat pateikiamas automatinio pavadinimų nuskaitymo įrankis `spyScan`.

## Naudojimo pavyzdys

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrai ir eksportai

- Numatytasis eksportas `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: stebi `scroll_view` slinkimo įvykius; kai pasikeičia atitinkamo elemento indeksas, iškviečiama `onActive(idx, el)`; grąžinama valymo funkcija `unmount()`
- Vardinis eksportas `spyScan(container, sel = 'h2[id], h3[id]')`: nuskaito konteineryje esančius pavadinimų elementus su `id` ir grąžina `[[id, text, level, el], ...]`
