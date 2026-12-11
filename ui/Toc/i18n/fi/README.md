# Sisällysluettelon navigointi

`Menu`-komponentin ja `scrollSpy`-toiminnon yhdistelmään perustuva oikealle kelluva sisällysluettelo, joka skannaa automaattisesti artikkelikontainerista kaikki `id`-attribuutilla varustetut otsikot, synkronoi korostukset vierityksen kanssa ja tukee SSG:n staattisen sisällysluettelon suoraan hydratoimista.

## Käyttöesimerkki

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR:n automaattinen skannaus ja renderöinti
const [setSource, setTitle, unmount] = Toc(aside, 'Sisällysluettelo', article_el)

// SSG:n staattinen hydratoiminen
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrit ja tuonnit

- Oletustuonti `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` voi olla joko kontainerielementti tai `[[label, id, level], ...]`, palauttaa `[setSource, setTitle, unmount]`
- Nimetty tuonti `tocHydrate(root, scroll_view = window, offset = 110)`: ottaa haltuunsa staattisesti renderöidyn `.Menu.Toc`-solmun ja yhdistää siihen vierityskorostukset, palauttaa purkufunktion
