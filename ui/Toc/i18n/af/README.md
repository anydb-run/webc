# Navigasie deur die artikel-inhoudsopgawe

'n Regs-vloeiende inhoudsopgawekomponent wat `Menu` en `scrollSpy` kombineer. Dit ondersteun outomatiese skandering van opskrifte met `id` binne die artikelbak, skakel die hoogligting tydens rol aan, en kan die statiese inhoudsopgawe direk hidreer met SSG.

## Voorbeeldgebruik

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Outomatiese skandering en weergawe met CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Inhoudsoplysing', spyScan(article_el))

// Statiese hidrasie met SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameters en uitvoere

- Standaarduitvoer `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` is vasgestel as `[[id, label, level, el?], ...]`-array, ooreenstemmend met die uitvoer van `spyScan`, en gee `[setSource, setTitle, unmount]` terug; wanneer dit vanuit die houer gescan moet word, moet `spyScan(container)` eers aangeroep word.
- Die benoemde uitvoer `tocHydrate(root, scroll_view = window, offset = 110)`: neem beheer oor die staties weergegee `.Menu.Toc`-knope, skakel rolgebaseerde hoogligting in, en lewer die dekonstruksiefunksie terug
