# Stiùireadh clàr-innse artaigil

Co-phàirt clàr-innse snàmh air an taobh dheis stèidhichte air cothlamadh `Menu` agus `scrollSpy`, a' toirt taic do sgrùdadh fèin-obrachail air tiotalan le `id` bho chomharrachairean an artaigil, soilleachadh co-òrdanaichte le sgroladh, agus hydrachadh dìreach air clàr-innse staitigeach SSG.

## Eisimpleir cleachdaidh

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Sgrùdadh is rèiteachadh fèin-obrachail CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Clàr-innse', article_el)

// Hydrachadh staitigeach SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramadairean agus às-tharraingean

- Às-tharraing bhunaiteach `Toc(dom, title, src, scroll_view = window, offset = 110)`：tha `src` a' toirt taic do eileamaid chomharrachaidh no `[[label, id, level], ...]`, agus a' tilleadh `[setSource, setTitle, unmount]`
- Às-tharraing ainmichte `tocHydrate(root, scroll_view = window, offset = 110)`：gabh os làimh nód `.Menu.Toc` a chaidh a rèiteachadh gu staitigeach agus ceangail soilleachadh sgroladh ris, agus till an gnìomh dì-cheangail
