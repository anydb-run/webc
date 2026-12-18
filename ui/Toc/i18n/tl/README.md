# Navigasyon sa Balangkas ng Artikulo

Isang floating na component ng balangkas sa kanang gilid na binubuo ng `Menu` at `scrollSpy`, na sumusuporta sa awtomatikong pag-scan ng mga heading na may `id` mula sa container ng artikulo, pag-highlight na nauugnay sa pag-scroll, at direktang hydration ng static na directory sa SSG.

## Mga Halimbawa ng Paggamit

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Awtomatikong pag-scan at pag-render sa CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Talaan ng Nilalaman', spyScan(article_el))

// Static na hydration sa SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Mga Parameter at Export

- Ang default na export ay `Toc(dom, title, src, scroll_view = window, offset = 110)`: ang `src` ay palaging isang array na `[[id, label, level, el?], ...]`, na katulad ng output ng `spyScan`, at nagre-return ng `[setSource, setTitle, unmount]`; kung kailangang i-scan mula sa isang container, kailangan munang tawagin ang `spyScan(container)`
- Ang named export na `tocHydrate(root, scroll_view = window, offset = 110)`: kinukuha nito ang mga node ng `.Menu.Toc` na na-render nang static at iniuugnay ang pag-highlight sa pag-scroll, at nagbabalik ng function para sa pag-unmount
