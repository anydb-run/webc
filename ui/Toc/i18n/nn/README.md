# Navigasjon i innhaldsoversikt

Ein flytande innhaldsoversikt på høgre side, bygd på kombinasjonen av `Menu` og `scrollSpy`, som støttar automatisk skanning av overskrifter med `id` i artikkelbeholderen, rullingssynkronisert framheving og direkte hydrering av statisk SSG-innhaldsoversikt.

## Brukareksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk skanning og vising med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Innhaldsliste', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar og eksportar

- Standardeksporten er `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` er alltid ei `[[id, label, level, el?], ...]`-array, i samsvar med utdata frå `spyScan`, og returnerer `[setSource, setTitle, unmount]`; dersom ein må skanne ein behaldar, må ein først kalle `spyScan(container)`
- Namneksporten `tocHydrate(root, scroll_view = window, offset = 110)` tek over dei statisk rendera `.Menu.Toc`-nodane og knytar dei til framheving ved rulling, returnerer ein avinstalleringsfunksjon
