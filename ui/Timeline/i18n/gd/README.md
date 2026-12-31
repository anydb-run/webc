# Nàbhadh loidhne-ama cairtean-dàta airson buidhnean bhliadhnaichean

Liosta de chairtean-dàta air an cuimsicheadh a rèir bliadhna, airson liostaichean artaigil blog agus clàran-leasachaidh. Air an deasg, is e barra-taobh glèidhte a th' ann; air sgrìn chumhang (`<= 860px`) thèid e air ais gu liosta àbhaisteach le leud na duilleige. Tha e a' toirt taic do lìonadh CSR agus uisgeachadh stèidhichte SSG.

## Prìomh phuingean inntrigidh

Is e liosta ghrupoichte an tùs dàta aig an loidhne-tìme. Nuair a phasas tu `onPick(href, name)`, bidh an aplacaid a' làimhseachadh an t-ath-sheòladh. Bidh `init(title, group_li)` a' ùrachadh an tiotal, na grùpaichean bliadhna agus an àireamh iomlan gu co-sheirm. Bidh `setActive(indexOrHref)` a' ùrachadh an eileamaid a tha an-dràsta a-mhàin. Air duilleagan stèidhichte, 's e `timelineHydrate(root)` a-mhàin a dh'fheumas a ghairm gus an sgrùdadh le tagaichean a ghabhail os làimh.

## Eisimpleir cleachdaidh

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Foilseachadh einnsean', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Uisgeachadh mean-fhàsach den DOM stèidhichte (cuir an sgrùdadh-sìos tagaichean air bhog)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Prìomhachain agus às-tharraingean

- `Timeline(dom, onPick = null, extraRender = null)` a' tilleadh `[init, setActive, unmount]`。
- `init(title, group_li)` ùraichidh e an tiotal, na buidhnean agus an àireamh. Tha gach buidheann na `[bliadhna, liosta nan artaigil]`, agus tha gach artaigil na `[tiotal, ceann-latha, ceangal, co-dhiù a tha e taghte, ceann-latha ISO]`; tha an ceangal na shreang fhalamh mar bhun-roghainn, tha 'taghte' na cheàrr mar bhun-roghainn, agus nuair a thèid an ceann-latha ISO fhàgail a-mach, cleachdar an teacsa ceann-latha a tha air a thaisbeanadh.
- `setActive(indexOrHref)` ùraichidh an nì a tha ri làimh a rèir innleagaidh a thòisicheas air nòim no seòladh ceangail. Aon uair 's gu bheil `onPick(href, name)` air a chur a-steach, cosnaidh briogadh air cairt an t-siubhal tùsail agus nì e gairm air ais; às deidh dhan ghairm-airis tilleadh, bidh an aplacaid a' co-dhùnadh an t-siubhail.
- `extraRender(act)` a gheibh nod an raon gnìomh aig a' chiad mhùinteadh; faodaidh buidhnean no co-phàirtean a bhith air an cur ris, agus a thilleas gnìomh glanachaidh。
- Eis-putadh ainmichte `timelineHydrate(root)`: beothaichidh e an tùsa `.TagFilter` a chaidh a dhèanamh le SSR gu `ui/TagFilter`, falaichidh e cairtean nach freag a rè `data-tag` a' chairt is bliadhnaichean falamh, is tilleidh e fo-ghnìomh an dheidhinn.
