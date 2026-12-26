# Sisällysluettelon navigointi

`Menu`-komponentin ja `scrollSpy`-toiminnon yhdistelmään perustuva oikealle kelluva sisällysluettelo, joka skannaa automaattisesti artikkelikontainerista kaikki `id`-attribuutilla varustetut otsikot, synkronoi korostukset vierityksen kanssa ja tukee SSG:n staattisen sisällysluettelon suoraan hydratoimista.

## Integroinnin pääkohdat

Kiinnitä ensin leipäteksti ja välitä sitten `spyScan(article)`-funktion tulos sisällysluettelolle. Kun artikkeli vaihdetaan, kutsu `init(title, src)`-funktiota; komponentti korvaa vanhan vierityskuuntelijan. Jos käytät mukautettua vierityssäiliötä, välitä sama säiliö sisällysluettelolle. Poistettaessa kutsu `unmount()`-funktiota.

## Käyttöesimerkki

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR:n automaattinen skannaus ja renderöinti
const [init, unmount] = Toc(aside)
init('Sisällysluettelo', spyScan(article_el))

// SSG:n staattinen hydratoiminen
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrit ja tuonnit

- `Toc(dom, scroll_view = window, offset = 110)` palauttaa `[init, unmount]`.
- `init(title, src)` päivittää otsikon ja sisällysluettelon synkronisesti. `src` on `[[id, label, level, el?], ...]`-taulukko, joka vastaa `spyScan`-funktion tulosta.
- Nimetty tuonti `tocHydrate(root, scroll_view = window, offset = 110)`: ottaa haltuunsa staattisesti renderöidyn `.Menu.Toc`-solmun ja yhdistää siihen vierityskorostukset, palauttaa purkufunktion
