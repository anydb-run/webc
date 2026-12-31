# Navigácia v obsahu článku

Prvok s obsahom po pravej strane, ktorý kombinuje `Menu` a `scrollSpy`. Podporuje automatické skenovanie nadpisov s atribútom `id` v kontajneri článku, synchronizované zvýrazňovanie pri posúvaní a priamu hydrataciu statického obsahu pri SSG.

## Kľúčové body integrácie

Najprv namontujte hlavný obsah a potom odovzdajte výsledok `spyScan(article)` do obsahu. Po prepnutí článku zavolajte `init(title, src)`, komponent nahradí staré sledovanie posúvania. Pri použití vlastného kontajnera na posúvanie odovzdajte ten istý kontajner aj obsahu. Pri odmontovaní zavolajte `unmount()`.

## Príklad použitia

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatické skenovanie a vykreslenie pri CSR
const [init, unmount] = Toc(aside)
init('Obsah', spyScan(article_el))

// Hydratácia statického obsahu pri SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre a exporty

- `Toc(dom, scroll_view = window, offset = 110)` vracia `[init, unmount]`.
- `init(title, src)` synchronizovane aktualizuje nadpis aj obsah. `src` je pole `[[id, label, level, el?], ...]`, zhodné s výstupom `spyScan`.
- Menovaný export `tocHydrate(root, scroll_view = window, offset = 110)`: prevezme staticky vykreslené uzly `.Menu.Toc` a prepojí zvýrazňovanie pri posúvaní. Vracia funkciu na odmontovanie
