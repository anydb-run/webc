# Navigatie via de inhoudsopgave van een artikel

Een zwevende inhoudsopgave aan de rechterkant, gebaseerd op een combinatie van `Menu` en `scrollSpy`. Deze scanst automatisch koppen met een `id` uit de artikelcontainer, koppelt de actieve markering aan het scrollen en ondersteunt directe hydratatie van statische inhoudsopgaven bij SSG.

## Voorbeeldgebruik

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisch scannen en renderen met CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Inhoudsopgave', spyScan(article_el))

// Hydratatie van statische inhoud bij SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters en exports

- Standaard exporteert `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` is een vaste array van het type `[[id, label, level, el?], ...]`, identiek aan de output van `spyScan`, en retourneert `[setSource, setTitle, unmount]`; als scannen vanuit een container nodig is, roep dan eerst `spyScan(container)` aan.
- Genaamde export `tocHydrate(root, scroll_view = window, offset = 110)`: neemt de statisch gerenderde `.Menu.Toc`-nodes over en koppelt de scrollgebaseerde actieve markering; retourneert een onmount-functie
