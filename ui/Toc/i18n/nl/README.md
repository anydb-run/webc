# Navigatie via de inhoudsopgave van een artikel

Een zwevende inhoudsopgave aan de rechterkant, gebaseerd op een combinatie van `Menu` en `scrollSpy`. Deze scanst automatisch koppen met een `id` uit de artikelcontainer, koppelt de actieve markering aan het scrollen en ondersteunt directe hydratatie van statische inhoudsopgaven bij SSG.

## Aandachtspunten voor integratie

Montageer eerst de hoofdtekst en geef daarna het resultaat van `spyScan(article)` door aan de inhoudsopgave. Roep na het wisselen van artikel `init(title, src)` aan; de component vervangt dan de oude scroll-listener. Gebruik bij een aangepaste scroll-container dezelfde container voor de inhoudsopgave. Roep bij het verwijderen `unmount()` aan.

## Voorbeeldgebruik

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisch scannen en renderen met CSR
const [init, unmount] = Toc(aside)
init('Inhoudsopgave', spyScan(article_el))

// Hydratatie van statische inhoud bij SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters en exports

- `Toc(dom, scroll_view = window, offset = 110)` retourneert `[init, unmount]`.
- `init(title, src)` werkt de titel en de inhoudsopgave synchroon bij. `src` is een array van de vorm `[[id, label, level, el?], ...]` en komt overeen met de uitvoer van `spyScan`.
- Genaamde export `tocHydrate(root, scroll_view = window, offset = 110)`: neemt de statisch gerenderde `.Menu.Toc`-nodes over en koppelt de scrollgebaseerde actieve markering; retourneert een onmount-functie
