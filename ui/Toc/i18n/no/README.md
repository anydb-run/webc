# Navigasjon i artikkeloversikt

En flytende oversiktskomponent på høyre side, basert på kombinasjonen av `Menu` og `scrollSpy`. Støtter automatisk skanning av overskrifter med `id` i artikkelbeholderen, synkronisert markering ved rulling og direkte hydrering av statisk SSG-oversikt.

## Viktige punkter for integrering

Monter først hovedteksten, og overfør deretter resultatet av `spyScan(article)` til innholdsfortegnelsen. Når du bytter artikkel, kaller du `init(title, src)`, og komponenten erstatter den gamle rullelytteren. Hvis du bruker en tilpasset rullebeholder, overfører du den samme beholderen til innholdsfortegnelsen. Ved avmontering kaller du `unmount()`.

## Brukseksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk skanning og gjengivelse med CSR
const [init, unmount] = Toc(aside)
init('Innholdsfortegnelse', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametere og eksport

- `Toc(dom, scroll_view = window, offset = 110)` returnerer `[init, unmount]`.
- `init(title, src)` oppdaterer tittelen og innholdsfortegnelsen synkront. `src` er en array i formatet `[[id, label, level, el?], ...]`, i samsvar med utdataene fra `spyScan`.
- Navngitt eksport `tocHydrate(root, scroll_view = window, offset = 110)`: Tar over statisk gjengivde `.Menu.Toc`-noder og knytter dem til rullingsmarkering. Returnerer en opprydningsfunksjon.
