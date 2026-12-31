# Stiùireadh clàr-innse artaigil

Co-phàirt clàr-innse snàmh air an taobh dheis stèidhichte air cothlamadh `Menu` agus `scrollSpy`, a' toirt taic do sgrùdadh fèin-obrachail air tiotalan le `id` bho chomharrachairean an artaigil, soilleachadh co-òrdanaichte le sgroladh, agus hydrachadh dìreach air clàr-innse staitigeach SSG.

## Prìomh phuingean ceangail

An toiseach, cuir a' phrìomh-theacsa ris, agus an uair sin cuir toradh `spyScan(article)` chun a' chlàr-innse. An dèidh tionndadh artaigil, gairm `init(title, src)`; cuiridh am pàirt an t-seann èisteachd sgrolaidh na àite. Nuair a chleachdas tu soitheach sgrolaidh gnàthaichte, cuir an aon soitheach chun a' chlàr-innse. Nuair a chuireas tu às dha, gairm `unmount()`.

## Eisimpleir cleachdaidh

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Sgrùdadh is rèiteachadh fèin-obrachail CSR
const [init, unmount] = Toc(aside)
init('Clàr-innse', spyScan(article_el))

// Hydrachadh staitigeach SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramadairean agus às-tharraingean

- `Toc(dom, scroll_view = window, offset = 110)` a' tilleadh `[init, unmount]`.
- `init(title, src)` ag ùrachadh an tiotal agus a' chlàr-innse gu co-aimsireil. 'S e `src` array `[[id, label, level, el?], ...]`, co-ionann ri toradh `spyScan`.
- Às-tharraing ainmichte `tocHydrate(root, scroll_view = window, offset = 110)`：gabh os làimh nód `.Menu.Toc` a chaidh a rèiteachadh gu staitigeach agus ceangail soilleachadh sgroladh ris, agus till an gnìomh dì-cheangail
