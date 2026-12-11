# Nàbhadh loidhne-ama cairtean-dàta airson buidhnean bhliadhnaichean

Nàbhadh loidhne-ama bhliadhnaichean a ghlùaiseas suas airson liostaichean artaigilean bloga agus clàran-leasachaidh; air deasg, thèid a shealltainn mar chairtean glainne leaghichte gun sgàil a-muigh le frèam taghte `3px double`, agus air gluasadain (`<= 860px`) thèid a chruinneachadh gu fèin-obrachail gu slighe sleamhnachaidh chòmhnard a ghlùaiseas suas, còmhla ri drathair-clàraidh iomlan `Side`. Tha e a' toirt taic do theannachadh CSR agus uisgeachadh staitigeach SSG.

## Eisimpleir cleachdaidh

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Bloga',
  [['2026', [['Cur a-mach an einnsean', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// DOM staitigeach le uisgeachadh mean-fhàsach
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Prìomhachain agus às-tharraingean

- Tha an às-tharraing bhunaiteach `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)` a' tilleadh `{ setGroups, setActive, setTitle, unmount }`
- Tha an às-tharraing ainmichte `timelineHydrate(root, pop_dom, onPick)` a' meadhanachadh a' chairt soilleir air gluasadain agus a' ceangal an drathair-clàraidh ris a' phutain triger; a' tilleadh gnìomh-dì-cheangail
