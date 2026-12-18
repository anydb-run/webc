# Navigácia v obsahu článku

Prvok s obsahom po pravej strane, ktorý kombinuje `Menu` a `scrollSpy`. Podporuje automatické skenovanie nadpisov s atribútom `id` v kontajneri článku, synchronizované zvýrazňovanie pri posúvaní a priamu hydrataciu statického obsahu pri SSG.

## Príklad použitia

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatické skenovanie a vykreslenie pri CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Obsah', spyScan(article_el))

// Hydratácia statického obsahu pri SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre a exporty

- Predvolený export `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` je pevne definovaný ako pole `[[id, label, level, el?], ...]`, zhodujúci sa s výstupom `spyScan`, funkcia vracia `[setSource, setTitle, unmount]`; ak je potrebné skenovať z kontajnera, najprv zavolajte `spyScan(container)`
- Menovaný export `tocHydrate(root, scroll_view = window, offset = 110)`: prevezme staticky vykreslené uzly `.Menu.Toc` a prepojí zvýrazňovanie pri posúvaní. Vracia funkciu na odmontovanie
