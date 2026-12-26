# Läbipaistev hõljuv ülaserva kinnituv navigeerimisriba

Läbipaistev raamita kahepoolsete pesadega navigeerimisriba, mis jagab `Lg` paigutuse märke `--w-max` ja `--pad-x` ning joondab aluse sisu vasakule ja paremale. Toetab automaatset kokku tõmbamist kerimiskonteineri allapoole kerimisel ja ülespoole kerimisel uuesti esile ilmumist ning eksportib `rx.hook(true)` põhineva `[onNav, navEmit]` kogu lehele, et seostada väliseid olekuid, nagu `--nav-top`.

## Liitmise võtmepunktid

`dom` on ette nähtud navigatsiooni paigutamiseks, `scroll_view` on konteiner, milles kerimine tegelikult toimub. Riputage vasak- ja paremkülje sisu vastavalt tagastatud kahele sõlmele. Valikuline `onState(hidden, floated)` võtab vastu nähtavuse ja hõljumise olekud. Lehe vabastamisel puhastage alamkomponendid, välised tellimused ja navigatsioon.

## Kasutusnäide

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parameetrid ja eksport

- Vaikeeksport `Nav(dom, scroll_view, onState)`: kinnitab vasak- ja parempoolsed pesad ning jälgib kerimisel nähtavuse muutumist, tagastades `[left, right, unmount]`
- Nimetatud eksport `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: seob olemasoleva navigeerimise sõlme ning jagab teavet nähtavuse oleku kohta
