# Raksta satura rādījuma navigācija

Labajā pusē peldošs satura rādījuma komponents, kas balstīts uz `Menu` un `scrollSpy` kombināciju. Tas automātiski skenē raksta konteinerī esošos virsrakstus ar `id`, sinhronizē izcelšanu ritināšanas laikā un atbalsta SSG statiskā satura rādījuma tiešu hidratāciju.

## Pievienošanas pamatprincipi

Vispirms pievienojiet galveno saturu, pēc tam nododiet `spyScan(article)` rezultātu katalogam. Pēc raksta pārslēgšanas izsauciet `init(title, src)`, un komponents aizstās veco ritināšanas klausītāju. Izmantojot pielāgotu ritināšanas konteineru, nododiet to pašu konteineru katalogam. Atinstalēšanas laikā izsauciet `unmount()`.

## Lietošanas piemērs

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR automātiskā skenēšana un renderēšana
const [init, unmount] = Toc(aside)
init('Katalogs', spyScan(article_el))

// SSG statiskā hidratācija
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametri un eksportējamie elementi

- `Toc(dom, scroll_view = window, offset = 110)` atgriež `[init, unmount]`.
- `init(title, src)` sinhronizēti atjaunina virsrakstu un katalogu. `src` ir `[[id, label, level, el?], ...]` masīvs, kas atbilst `spyScan` iznākumam.
- Nosauktais eksports `tocHydrate(root, scroll_view = window, offset = 110)`: pārņem statiski renderēto `.Menu.Toc` mezglu un piesaista ritināšanas izcelšanu; atgriež atinstalēšanas funkciju
