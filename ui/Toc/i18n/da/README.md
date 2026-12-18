# Navigationsmenu til artiklens indholdsfortegnelse

En flydende indholdsfortegnelseskompoment i højre side baseret på kombinationen af `Menu` og `scrollSpy`, der understøtter automatisk scanning af overskrifter med `id` i artikelbeholderen, fremhævelse i takt med rulning samt direkte hydrering af SSG-statisk indholdsfortegnelse.

## Brugseksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk scanning og gengivning med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Indhold', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre og eksport

- Standardudførslen `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` er fast en `[[id, label, level, el?], ...]`-array, som matcher `spyScan`-outputtet, og returnerer `[setSource, setTitle, unmount]`; ved scanning fra en beholder skal `spyScan(container)` kaldes først.
- Navngivet eksport `tocHydrate(root, scroll_view = window, offset = 110)`: Overtager de statisk gengivne `.Menu.Toc`-knuder og binder dem til fremhævelse ved rulning; returnerer en afinstallationsfunktion
