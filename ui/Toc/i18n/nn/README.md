# Navigasjon i innhaldsoversikt

Ein flytande innhaldsoversikt på høgre side, bygd på kombinasjonen av `Menu` og `scrollSpy`, som støttar automatisk skanning av overskrifter med `id` i artikkelbeholderen, rullingssynkronisert framheving og direkte hydrering av statisk SSG-innhaldsoversikt.

## Viktige punkt for integrering

Monter først hovudteksten, og send deretter resultatet frå `spyScan(article)` til innhaldsfortegninga. Når du byter artikkel, kallar du `init(title, src)`, og komponenten erstattar den gamle rullehøyraren. Dersom du bruker ein tilpassa rullebeholder, sender du den same behaldaren til innhaldsfortegninga. Når du avmonterer, kallar du `unmount()`.

## Brukareksempel

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk skanning og vising med CSR
const [init, unmount] = Toc(aside)
init('Innhaldsfortegning', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar og eksportar

- `Toc(dom, scroll_view = window, offset = 110)` returnerer `[init, unmount]`.
- `init(title, src)` oppdaterer tittelen og innhaldsfortegninga synkront. `src` er eit array i formatet `[[id, label, level, el?], ...]`, og svarar til utdataet frå `spyScan`.
- Namneksporten `tocHydrate(root, scroll_view = window, offset = 110)` tek over dei statisk rendera `.Menu.Toc`-nodane og knytar dei til framheving ved rulling, returnerer ein avinstalleringsfunksjon
