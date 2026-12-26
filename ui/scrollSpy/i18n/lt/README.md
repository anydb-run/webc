# Slinkimo inkarų pažymėjimo stebėjimas

Lengvas grynojo JS slinkimo stebėtojas, realiuoju laiku apskaičiuojantis šiuo metu peržiūrimo pavadinimo indeksą naršyklės lange ar slenkamame konteineryje ir automatiškai pažymintis šoninės juostos turinį; taip pat pateikiamas automatinio pavadinimų nuskaitymo įrankis `spyScan`.

## Prieigos pagrindai

Perduodami pavadinimų mazgai, išdėstyti skaitymo tvarka, ir `onActive(index, el)`. Susiejimo metu nedelsiant sinchronizuojamas dabartinis elementas, o vėliau funkcija iškviečiama tik pasikeitus sutampančiam elementui. Perkūrus pagrindinį tekstą, pirmiausia atšaukiami seni klausymosi registravimai, o tada nauju pavadinimų sąrašu atliekamas naujas susiejimas.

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

- Numatytasis eksportas `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` yra fiksuotas elementų masyvas, stebimas `scroll_view` slinkimo įvykis, o pasikeitus atitinkančio elemento indeksui, iškviečiamas `onActive(idx, el)` funkcijos kviuvinys; grąžinamas valymo funkcija `unmount()`
- Vardinis eksportas `spyScan(container, sel = 'h2[id], h3[id]')`: nuskaito konteineryje esančius pavadinimų elementus su `id` ir grąžina `[[id, text, level, el], ...]`
