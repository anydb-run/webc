# Nwyddiant cynllun yr erthygl

Cydran nwyddiant sy'n arnofio ar y dde, wedi'i seilio ar gyfuniad o `Menu` a `scrollSpy`, sy'n cefnogi sganio awtomatig o deitlau ag `id` o fewn cynhwysydd yr erthygl, uwchlawdio cysylltiedig wrth sgrolio, a hydradiad uniongyrchol o gynllun statig SSG.

## Enghraifft ddefnydd

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Sganio a rhwymeddio awtomatig CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Cynnwys', article_el)

// Hydradiad statig SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramedrau ac allbynnau

- Allbwn rhagosodedig `Toc(dom, title, src, scroll_view = window, offset = 110)`: mae `src` yn cefnogi elfen gynhwysydd neu `[[label, id, level], ...]`, ac yn dychwelyd `[setSource, setTitle, unmount]`
- Allbwn enwedig `tocHydrate(root, scroll_view = window, offset = 110)`: mae'n ymgymryd â nodau `.Menu.Toc` a rwybwyd yn statig ac yn eu cysylltu â'u uwchlawdio wrth sgrolio, gan ddychwelyd ffwythiant dadgysylltu
