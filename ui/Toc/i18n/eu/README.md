# Artikuluaren aurkibidearen nabigazioa

`Menu` eta `scrollSpy` konbinatuz sortutako eskuineko aurkibide flotatzailea; artikuluaren edukiontzitik `id` duten izenburuak automatikoki eskaneatzeko, irristatzearekin batera nabarmendutzeko eta SSG bidezko aurkibide estatikoak zuzenean hidratatzeko aukera ematen du.

## Erabilera-adibidea

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR bidezko eskaneatze eta errendatze automatikoa
const [setSource, setTitle, unmount] = Toc(aside, 'Aurkibidea', article_el)

// SSG bidezko hidratazio estatikoa
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Toc(dom, title, src, scroll_view = window, offset = 110)`; `src`-k edukiontzi-elementu bat edo `[[label, id, level], ...]` onartzen du, eta `[setSource, setTitle, unmount]` itzultzen du.
- Esportazio izendatua: `tocHydrate(root, scroll_view = window, offset = 110)`; errendatze estatikoaren `.Menu.Toc` nodoa bereganatu eta irristatzearen araberako nabarmenketari lotzen du, eta desmuntatzeko funtzio bat itzultzen du.
