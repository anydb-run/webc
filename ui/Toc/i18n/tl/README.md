# Navigasyon sa Balangkas ng Artikulo

Isang floating na component ng balangkas sa kanang gilid na binubuo ng `Menu` at `scrollSpy`, na sumusuporta sa awtomatikong pag-scan ng mga heading na may `id` mula sa container ng artikulo, pag-highlight na nauugnay sa pag-scroll, at direktang hydration ng static na directory sa SSG.

## Mga Pangunahing Punto sa Pag-integrate

I-mount muna ang pangunahing nilalaman, pagkatapos ay ipasa sa directory ang resulta ng `spyScan(article)`. Pagkatapos lumipat ng artikulo, tawagin ang `init(title, src)`; papalitan ng component ang lumang scroll listener. Kapag gumagamit ng custom na scroll container, ipasa ang parehong container sa directory. Kapag nag-a-unmount, tawagin ang `unmount()`.

## Mga Halimbawa ng Paggamit

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Awtomatikong pag-scan at pag-render sa CSR
const [init, unmount] = Toc(aside)
init('Directory', spyScan(article_el))

// Static na hydration sa SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Mga Parameter at Export

- Ang `Toc(dom, scroll_view = window, offset = 110)` ay nagbabalik ng `[init, unmount]`.
- Sabay na ina-update ng `init(title, src)` ang pamagat at directory. Ang `src` ay isang array na `[[id, label, level, el?], ...]`, na tumutugma sa output ng `spyScan`.
- Ang named export na `tocHydrate(root, scroll_view = window, offset = 110)`: kinukuha nito ang mga node ng `.Menu.Toc` na na-render nang static at iniuugnay ang pag-highlight sa pag-scroll, at nagbabalik ng function para sa pag-unmount
