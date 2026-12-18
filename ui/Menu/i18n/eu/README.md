# Gela-gaineko opako alboko nabigazio-menua

Beira-argi likido jarraituko gora-beherako alboko nabigazio-panela (kanpoko itzalik gabe); `var(--nav-top, 68px)` bidez, goiko nabigazio-barrarekin batera leunki ezkutatu eta agertzen da, kokapena arautuz eta ikusgai dagoen eremuaren altuera mugatuz. Tituluen banaketa-lerroa, maila anitzeko sangria (`.L3`) eta uneko egoeraren ezkerreko adierazle urdina ditu integratuta; CSR bidezko errendatze dinamikoa eta SSG bidezko hidratazio progresiboa onartzen ditu.

## Erabilera-adibidea

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentazioa',
  [
    ['Hasiera azkarra', '#start', true],
    ['Direktorio-egitura', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Hidratazio progresiboaren bidezko errendatze estatikoaren DOMa
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametroak eta esportazioak

- Lehenetsitako esportazioa: `Menu(dom, title, item_li, onPick)`; elementuek `[label, href, active, level]` formatua dute, eta `{ setItems, setActive, setTitle, unmount }` itzultzen du
- Esportazio izendatua: `menuHydrate(root, onPick)`; aurrez errendatutako `.Menu` nodoa zuzenean bereganatzen du, eta `[setActive, unmount]` itzultzen du
