# Tidslinjenavigasjon for årspakket datokort

Datukortliste gruppert etter år, tilpassa blogginnleggslister og versjonsloggar. På skrivebord er dette eit fast sidemiljø, medan på smale skjermar (`<= 860px`) det går over til ei vanleg liste i full sidebreidd. Støttar CSR-rendering og statisk SSG-hydrering.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorutgivelse', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Stigvis hydrering av statisk DOM (montering av tagg-nedtrekksfilter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametere og eksport

- Standardeksport `Timeline(dom, title, group_li, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Namneksport `timelineHydrate(root)`: hydrerer den direkte SSR-rendera `.TagFilter`-nedtrekksmenyen til `ui/TagFilter`, gøymer kort som ikkje samsvarar med kortet sitt `data-tag` samt tomme årgropper, og returnerer ein avmonteringsfunksjon.
