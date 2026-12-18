# Nàbhadh loidhne-ama cairtean-dàta airson buidhnean bhliadhnaichean

Liosta de chairtean-dàta air an cuimsicheadh a rèir bliadhna, airson liostaichean artaigil blog agus clàran-leasachaidh. Air an deasg, is e barra-taobh glèidhte a th' ann; air sgrìn chumhang (`<= 860px`) thèid e air ais gu liosta àbhaisteach le leud na duilleige. Tha e a' toirt taic do lìonadh CSR agus uisgeachadh stèidhichte SSG.

## Eisimpleir cleachdaidh

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Bloga',
  [['2026', [['Cur a-mach an einnsean', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Uisgeachadh mean-fhàsach den DOM stèidhichte (cuir an sgrùdadh-sìos tagaichean air bhog)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Prìomhachain agus às-tharraingean

- Toghal àbhaisteach `Timeline(dom, title, group_li, onPick, extraRender)`: a' tilleadh `{ setGroups, setActive, setTitle, unmount }`
- Toghal le ainm `timelineHydrate(root)`: a' toirt uisgeachadh air an roghnachadh-sìos `.TagFilter` a chaidh a thoirt a-mach gu dìreach le SSR gu `ui/TagFilter`, a' falach cairtean nach eil a' freagairt agus bliadhnaichean falamh a rèir `data-tag` nan cairtean, a' tilleadh gnìomh-dì-cheangail.
