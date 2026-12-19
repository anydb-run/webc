# Gela-gaineko opako alboko nabigazio-menua

Beira-argi likido jarraituko gora-beherako alboko nabigazio-panela (kanpoko itzalik gabe); `var(--nav-top, 68px)` bidez, goiko nabigazio-barrarekin batera leunki ezkutatu eta agertzen da, kokapena arautuz eta ikusgai dagoen eremuaren altuera mugatuz. Tituluen banaketa-lerroa, maila anitzeko sangria (`.L3`) eta uneko egoeraren ezkerreko adierazle urdina ditu integratuta; CSR bidezko errendatze dinamikoa eta SSG bidezko hidratazio progresiboa onartzen ditu.

## Integrazio-gakoak

`[label, href, active, level]` zerrenda bat pasatzeak estekaren portaera jatorria mantentzen du. Webgune barruko nabigazioa behar denean, `onPick(href, index, label)` pasa; hautatutako elementua lehenengo eguneratzen da. Menu estatikoak `menuHydrate` erabiliz zuzenean lotu daitezke. Desmuntatzean, dagokion garbiketa-funkzioa deitu.

## Erabilera-adibidea

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentazioa', [
  ['Hasiera azkarra', '#start', true],
  ['Direktorio-egitura', '#tree', false, 3]
])

// Hidratazio progresiboaren bidezko errendatze estatikoaren DOMa
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametroak eta esportazioak

- `Menu(dom, onPick = null, cls = '')` alboko barra muntatzen du eta `{ root, init, setActive, unmount }` itzultzen du. `cls` erro-nodoaren klase-izenari erantsitzen da.
- `init(title, item_li)` izenburua eta esteka-zerrenda sinkronizatzen ditu. Elementu bakoitza `[label, href, active?, level?]` formakoa da; `level` 2 baino handiagoa denean, `.L3` bezalako indentsio-klaseak erabiltzen dira, eta falta denean, lehen mailako elementu gisa tratatzen da. Izenburua kate hutsa denean, izenburu-lerrora ezkutatzen da.
- `setActive(indexOrHref)` zero-tik hasierako indize edo esteka-helbidearen bidez elementu korrontea eguneratzen du eta ikusgai dagoen posiziora begiztatzen du.
- `onPick(href, index, label)` sartzean, esteka sakatzean elementu korrontea eguneratzen da, jatorrizko navigazioa ekideten da eta deituera exekutatzen da; deituera itzuli ondoren, aplikazioak abisatzea erabakitzen du.
- `menuHydrate(root, onPick = null)` esportazio izendatua: aurretik renderizatutako `.Menu` nodoa zuzenean kudeatzen du eta `[setActive, unmount]` itzultzen du. Nodoak `.MenuList` ez badu, funtzio inerte bat itzultzen du.
