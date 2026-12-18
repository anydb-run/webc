# Artikuluaren aurkibidearen nabigazioa

`Menu` eta `scrollSpy` konbinatuz sortutako eskuineko aurkibide flotatzailea; artikuluaren edukiontzitik `id` duten izenburuak automatikoki eskaneatzeko, irristatzearekin batera nabarmendutzeko eta SSG bidezko aurkibide estatikoak zuzenean hidratatzeko aukera ematen du.

## Erabilera-adibidea

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR bidezko eskaneatze eta errendatze automatikoa
const [setSource, setTitle, unmount] = Toc(aside, 'Indizea', spyScan(article_el))

// SSG bidezko hidratazio estatikoa
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroak eta esportazioak

- Esportazio lehenetsiak `Toc(dom, title, src, scroll_view = window, offset = 110)` egiten du: `src` parametroa `[[id, label, level, el?], ...]` array finkoa da, `spyScan`-ren irteerarekin bat datorrena, eta `[setSource, setTitle, unmount]` itzultzen du; edukiontzitik eskaneatu behar bada, lehenik `spyScan(container)` deitu behar da.
- Esportazio izendatua: `tocHydrate(root, scroll_view = window, offset = 110)`; errendatze estatikoaren `.Menu.Toc` nodoa bereganatu eta irristatzearen araberako nabarmenketari lotzen du, eta desmuntatzeko funtzio bat itzultzen du.
