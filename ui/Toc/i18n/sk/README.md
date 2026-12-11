# Navigácia v obsahu článku

Prvok s obsahom po pravej strane, ktorý kombinuje `Menu` a `scrollSpy`. Podporuje automatické skenovanie nadpisov s atribútom `id` v kontajneri článku, synchronizované zvýrazňovanie pri posúvaní a priamu hydrataciu statického obsahu pri SSG.

## Príklad použitia

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Automatické skenovanie a vykreslenie pri CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Obsah', article_el)

// Hydratácia statického obsahu pri SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre a exporty

- Predvolaný export `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` môže byť prvok kontajnera alebo pole `[[label, id, level], ...]`. Vracia `[setSource, setTitle, unmount]`
- Menovaný export `tocHydrate(root, scroll_view = window, offset = 110)`: prevezme staticky vykreslené uzly `.Menu.Toc` a prepojí zvýrazňovanie pri posúvaní. Vracia funkciu na odmontovanie
