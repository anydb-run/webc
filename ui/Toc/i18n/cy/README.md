# Nwyddiant cynllun yr erthygl

Cydran nwyddiant sy'n arnofio ar y dde, wedi'i seilio ar gyfuniad o `Menu` a `scrollSpy`, sy'n cefnogi sganio awtomatig o deitlau ag `id` o fewn cynhwysydd yr erthygl, uwchlawdio cysylltiedig wrth sgrolio, a hydradiad uniongyrchol o gynllun statig SSG.

## Pwyntiau allweddol cysylltu

Yn gyntaf, mowntiwch y prif destun, yna trosglwyddwch ganlyniad `spyScan(article)` i'r tabl cynnwys. Ar ôl newid erthygl, galwch `init(title, src)`; bydd y cydran yn disodli'r hen arsylwr sgrolio. Wrth ddefnyddio cynhwysydd sgrolio addasol, trosglwyddwch yr un cynhwysydd i'r tabl cynnwys. Wrth ddad-fowntio, galwch `unmount()`.

## Enghraifft ddefnydd

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Sganio a rhwymeddio awtomatig CSR
const [init, unmount] = Toc(aside)
init('Tabl Cynnwys', spyScan(article_el))

// Hydradiad statig SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramedrau ac allbynnau

- Mae `Toc(dom, scroll_view = window, offset = 110)` yn dychwelyd `[init, unmount]`.
- Mae `init(title, src)` yn diweddaru'r teitl a'r tabl cynnwys ar yr un pryd. Mae `src` yn araead `[[id, label, level, el?], ...]` sy'n cyfateb i allbwn `spyScan`.
- Allbwn enwedig `tocHydrate(root, scroll_view = window, offset = 110)`: mae'n ymgymryd â nodau `.Menu.Toc` a rwybwyd yn statig ac yn eu cysylltu â'u uwchlawdio wrth sgrolio, gan ddychwelyd ffwythiant dadgysylltu
