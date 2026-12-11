# Sledovanie zvýraznenia kotviacich bodov pri posúvaní

Ľahký čistý JS odposluchávač posúvania, ktorý v reálnom čase vypočítava index aktuálne prečítaného nadpisu v oblasti zobrazenia alebo kontajneri posúvania a automaticky zvýrazňuje položky v bočnom paneli; zároveň poskytuje nástroj na automatické skenovanie nadpisov `spyScan`.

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

- Predvolený export `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`: odpočuje udalosti posúvania v `scroll_view` a pri zmene indexu zodpovedajúceho prvku zavolá `onActive(idx, el)`. Vracia funkciu na vyčistenie `unmount()`
- Názvový export `spyScan(container, sel = 'h2[id], h3[id]')`: preskenuje prvky nadpisov s atribútom `id` v danom kontajneri a vráti `[[id, text, level, el], ...]`
