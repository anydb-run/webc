# Raksta satura rādījuma navigācija

Labajā pusē peldošs satura rādījuma komponents, kas balstīts uz `Menu` un `scrollSpy` kombināciju. Tas automātiski skenē raksta konteinerī esošos virsrakstus ar `id`, sinhronizē izcelšanu ritināšanas laikā un atbalsta SSG statiskā satura rādījuma tiešu hidratāciju.

## Lietošanas piemērs

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR automātiskā skenēšana un renderēšana
const [setSource, setTitle, unmount] = Toc(aside, 'Satura rādītājs', spyScan(article_el))

// SSG statiskā hidratācija
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri un eksportējamie elementi

- Noklusējuma eksports `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ir fiksēts kā `[[id, label, level, el?], ...]` masīvs, kas sakrīt ar `spyScan` izvadi, atgriež `[setSource, setTitle, unmount]`; ja nepieciešams skenēt no konteinera, vispirms izsauciet `spyScan(container)`
- Nosauktais eksports `tocHydrate(root, scroll_view = window, offset = 110)`: pārņem statiski renderēto `.Menu.Toc` mezglu un piesaista ritināšanas izcelšanu; atgriež atinstalēšanas funkciju
