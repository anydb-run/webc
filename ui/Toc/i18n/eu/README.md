# Artikuluaren aurkibidearen nabigazioa

`Menu` eta `scrollSpy` konbinatuz sortutako eskuineko aurkibide flotatzailea; artikuluaren edukiontzitik `id` duten izenburuak automatikoki eskaneatzeko, irristatzearekin batera nabarmendutzeko eta SSG bidezko aurkibide estatikoak zuzenean hidratatzeko aukera ematen du.

## Sarbide-gakoak

Lehenik muntatu gorputza, eta gero `spyScan(article)`-ren emaitza pasatu edukiguneari. Artikulua aldatzean, deitu `init(title, src)`; osagaiak lehengo korritze-entzulea ordezkatuko du. Korritze-edukiontzi pertsonalizatua erabiltzean, edukiontzi bera pasatu edukiguneari. Desmuntatzean, deitu `unmount()`.

## Erabilera-adibidea

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR bidezko eskaneatze eta errendatze automatikoa
const [init, unmount] = Toc(aside)
init('Edukigunea', spyScan(article_el))

// SSG bidezko hidratazio estatikoa
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametroak eta esportazioak

- `Toc(dom, scroll_view = window, offset = 110)`-k `[init, unmount]` itzultzen du.
- `init(title, src)`-k titulua eta edukigunea sinkronikoki eguneratzen ditu. `src` `[[id, label, level, el?], ...]` array bat da, `spyScan`-en irteeraren berdina.
- Esportazio izendatua: `tocHydrate(root, scroll_view = window, offset = 110)`; errendatze estatikoaren `.Menu.Toc` nodoa bereganatu eta irristatzearen araberako nabarmenketari lotzen du, eta desmuntatzeko funtzio bat itzultzen du.
