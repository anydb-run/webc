# Tidslinjenavigering med årspakka datokort

Ei liste over datokort grupperte etter år for blogginnleggslister og versjonsloggar. På skrivebord er det eit fast sidepanel; på smale skjermar (`<= 860px`) vert det til ei vanleg liste med full sidebreidd. Støttar CSR-rensing og statisk SSG-hydrering.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorutgjeving', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Stigvis hydrering av statisk DOM (monterer nedtrekksfilter for taggar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrar og eksport

- Standardeksport `Timeline(dom, title, group_li, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Namn­eksport `timelineHydrate(root)`: hydrerer den SSR-leverte `.TagFilter`-nedtrekksmenyen til `ui/TagFilter`, gøymer kort som ikkje samsvarar med `data-tag` og tomme årgroppar, og returnerer ein avmonteringsfunksjon
