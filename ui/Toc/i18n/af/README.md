# Navigasie deur die artikel-inhoudsopgawe

'n Regs-vloeiende inhoudsopgawekomponent wat `Menu` en `scrollSpy` kombineer. Dit ondersteun outomatiese skandering van opskrifte met `id` binne die artikelbak, skakel die hoogligting tydens rol aan, en kan die statiese inhoudsopgawe direk hidreer met SSG.

## Integrasiepunte

Monteer eers die hoofinhoud en gee dan die resultaat van `spyScan(article)` aan die inhoudsopgawe. Nadat jy na 'n ander artikel oorgeskakel het, roep `init(title, src)` aan; die komponent vervang die ou rol-luisteraar. Wanneer jy 'n pasgemaakte rolhouer gebruik, gee dieselfde houer aan die inhoudsopgawe. Roep `unmount()` aan wanneer jy dit ontskoppel.

## Voorbeeldgebruik

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Outomatiese skandering en weergawe met CSR
const [init, unmount] = Toc(aside)
init('Inhoudsopgawe', spyScan(article_el))

// Statiese hidrasie met SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters en uitvoere

- `Toc(dom, scroll_view = window, offset = 110)` gee `[init, unmount]` terug.
- `init(title, src)` werk die titel en inhoudsopgawe sinchronies by. `src` is 'n `[[id, label, level, el?], ...]`-skikking wat ooreenstem met die uitvoer van `spyScan`.
- Die benoemde uitvoer `tocHydrate(root, scroll_view = window, offset = 110)`: neem beheer oor die staties weergegee `.Menu.Toc`-knope, skakel rolgebaseerde hoogligting in, en lewer die dekonstruksiefunksie terug
