# Sisällysluettelon navigointi

`Menu`-komponentin ja `scrollSpy`-toiminnon yhdistelmään perustuva oikealle kelluva sisällysluettelo, joka skannaa automaattisesti artikkelikontainerista kaikki `id`-attribuutilla varustetut otsikot, synkronoi korostukset vierityksen kanssa ja tukee SSG:n staattisen sisällysluettelon suoraan hydratoimista.

## Käyttöesimerkki

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR:n automaattinen skannaus ja renderöinti
const [setSource, setTitle, unmount] = Toc(aside, 'Sisällysluettelo', spyScan(article_el))

// SSG:n staattinen hydratoiminen
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrit ja tuonnit

- Oletusexportti `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` on kiinteästi `[[id, label, level, el?], ...]`-taulukko, joka on yhtenevä `spyScan`-funktion tulosteen kanssa, ja palauttaa `[setSource, setTitle, unmount]`; jos skannaus on tehtävä säiliöstä, kutsu ensin `spyScan(container)`
- Nimetty tuonti `tocHydrate(root, scroll_view = window, offset = 110)`: ottaa haltuunsa staattisesti renderöidyn `.Menu.Toc`-solmun ja yhdistää siihen vierityskorostukset, palauttaa purkufunktion
