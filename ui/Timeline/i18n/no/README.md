# Tidslinjenavigasjon for årspakket datokort

Fastklemt årstidslinjenavigasjon for bloggartikkellister og versjonslogger. På skrivebord vises den som flytende glasskort uten ytterlig skygge og med `3px double` valgrute. På mobiler (`<= 860px`) trekkes den automatisk sammen til en horisontal, fastklemt glidebane i kombinasjon med en `Side`-skuff for fullstendig arkivering. Støtter CSR-gjengivelse og statisk hydrering med SSG.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorutgivelse', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Trinnvis hydrering av statisk DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametere og eksport

- Standardeksporten `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Navnbasert eksport `timelineHydrate(root, pop_dom, onPick)`: sentrerer det markerte kortet på mobil og kobler arkivskuffen til utløserknappen, returnerer en avmonteringsfunksjon
