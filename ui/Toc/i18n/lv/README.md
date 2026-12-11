# Raksta satura rādījuma navigācija

Labajā pusē peldošs satura rādījuma komponents, kas balstīts uz `Menu` un `scrollSpy` kombināciju. Tas automātiski skenē raksta konteinerī esošos virsrakstus ar `id`, sinhronizē izcelšanu ritināšanas laikā un atbalsta SSG statiskā satura rādījuma tiešu hidratāciju.

## Lietošanas piemērs

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR automātiskā skenēšana un renderēšana
const [setSource, setTitle, unmount] = Toc(aside, 'Saturs', article_el)

// SSG statiskā hidratācija
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri un eksportējamie elementi

- Noklusējuma eksports `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` var būt konteinera elements vai `[[label, id, level], ...]`; tiek atgriezts `[setSource, setTitle, unmount]`
- Nosauktais eksports `tocHydrate(root, scroll_view = window, offset = 110)`: pārņem statiski renderēto `.Menu.Toc` mezglu un piesaista ritināšanas izcelšanu; atgriež atinstalēšanas funkciju
