# Tidslinjenavigering med årspakka datokort

Ei fastlåst tidslinje for navigering mellom år, retta mot blogginnlegg og versjonsloggar. På skrivebordet visst som flytande glas-kort utan ytreskugge og med ei vald ramme på `3px double`. På mobil (`<= 860px`) samlast automatisk til ei vassrett fastlåst glidebana med ei `Side`-skuff for fullt arkiv. Støttar CSR-avspeling og SSG-statisk hydrering.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogg',
  [['2026', [['Motorutgjeving', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Stigvis hydrering av statisk DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Parametrar og eksport

- Standardeksporten `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: returnerer `{ setGroups, setActive, setTitle, unmount }`
- Namneksport `timelineHydrate(root, pop_dom, onPick)`: sentrerer det framheva kortet på mobil og festar arkivskuffa på utløysarknappen, returnerer ein avinstallasjonsfunksjon
