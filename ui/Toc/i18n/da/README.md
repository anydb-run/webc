# Navigationsmenu til artiklens indholdsfortegnelse

En flydende indholdsfortegnelseskompoment i højre side baseret på kombinationen af `Menu` og `scrollSpy`, der understøtter automatisk scanning af overskrifter med `id` i artikelbeholderen, fremhævelse i takt med rulning samt direkte hydrering af SSG-statisk indholdsfortegnelse.

## Integrationspunkter

Monter først brødteksten, og overfør derefter resultatet af `spyScan(article)` til indholdsfortegnelsen. Når du skifter artikel, skal du kalde `init(title, src)`, og komponenten erstatter den gamle rullehændelsesregistrering. Hvis du bruger en brugerdefineret rullebeholder, skal du overføre den samme beholder til indholdsfortegnelsen. Når du afinstallerer, skal du kalde `unmount()`.

## Brugseksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk scanning og gengivning med CSR
const [init, unmount] = Toc(aside)
init('Indholdsfortegnelse', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametre og eksport

- `Toc(dom, scroll_view = window, offset = 110)` returnerer `[init, unmount]`.
- `init(title, src)` opdaterer synkront titlen og indholdsfortegnelsen. `src` er et array i formatet `[[id, label, level, el?], ...]`, som svarer til outputtet fra `spyScan`.
- Navngivet eksport `tocHydrate(root, scroll_view = window, offset = 110)`: Overtager de statisk gengivne `.Menu.Toc`-knuder og binder dem til fremhævelse ved rulning; returnerer en afinstallationsfunktion
