# Navigasjon i artikkeloversikt

En flytende oversiktskomponent på høyre side, basert på kombinasjonen av `Menu` og `scrollSpy`. Støtter automatisk skanning av overskrifter med `id` i artikkelbeholderen, synkronisert markering ved rulling og direkte hydrering av statisk SSG-oversikt.

## Brukseksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Automatisk skanning og gjengivelse med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Innhold', article_el)

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametere og eksport

- Standardeksporten `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` godtar et beholderelement eller `[[label, id, level], ...]`, og returnerer `[setSource, setTitle, unmount]`
- Navngitt eksport `tocHydrate(root, scroll_view = window, offset = 110)`: Tar over statisk gjengivde `.Menu.Toc`-noder og knytter dem til rullingsmarkering. Returnerer en opprydningsfunksjon.
