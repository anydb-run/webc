# Navigasjon i innhaldsoversikt

Ein flytande innhaldsoversikt på høgre side, bygd på kombinasjonen av `Menu` og `scrollSpy`, som støttar automatisk skanning av overskrifter med `id` i artikkelbeholderen, rullingssynkronisert framheving og direkte hydrering av statisk SSG-innhaldsoversikt.

## Brukareksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Automatisk skanning og vising med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Innhaldsoversikt', article_el)

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar og eksportar

- Standardeksporten `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` tek imot ein behaldarelement eller `[[label, id, level], ...]`, returnerer `[setSource, setTitle, unmount]`
- Namneksporten `tocHydrate(root, scroll_view = window, offset = 110)` tek over dei statisk rendera `.Menu.Toc`-nodane og knytar dei til framheving ved rulling, returnerer ein avinstalleringsfunksjon
