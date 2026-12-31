# Sledovanie zvýraznenia kotviacich bodov pri posúvaní

Ľahký čistý JS odposluchávač posúvania, ktorý v reálnom čase vypočítava index aktuálne prečítaného nadpisu v oblasti zobrazenia alebo kontajneri posúvania a automaticky zvýrazňuje položky v bočnom paneli; zároveň poskytuje nástroj na automatické skenovanie nadpisov `spyScan`.

## Kľúčové body napojenia

Odovzdajte uzly nadpisov zoradené v poradí čítania a funkciu `onActive(index, el)`. Pri naviazaní sa okamžite synchronizuje aktuálna položka; neskôr sa spätné volanie spustí iba pri zmene aktívnej položky. Po prekonštruovaní hlavného obsahu najprv odpojte staré odpočúvanie a potom znova naviažte pomocou nového zoznamu nadpisov.

## Príklad použitia

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametre a exporty

- Predvolený export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: `target_li` je pevne definované ako pole prvkov, sleduje udalosť posúvania `scroll_view` a pri zmene indexu nájdeného prvku volá spätné volanie `onActive(idx, el)`, vráti úklidovú funkciu `unmount()`
- Názvový export `spyScan(container, sel = 'h2[id], h3[id]')`: preskenuje prvky nadpisov s atribútom `id` v danom kontajneri a vráti `[[id, text, level, el], ...]`
