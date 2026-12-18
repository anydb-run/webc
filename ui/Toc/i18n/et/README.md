# Artikli sisukorra navigatsioon

Rekkomponendi parempoolsel poolel hõljuv sisukord, mis ühendab `Menu` ja `scrollSpy` ning toetab artikli konteinerist `id`-ga pealkirjade automaatset skaneerimist, kerimisega sünkroniseeritud esiletõstmist ja SSG-staatilise sisukorra otse hüdreerimist.

## Kasutusnäide

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-i automaatne skaneerimine ja renderdamine
const [setSource, setTitle, unmount] = Toc(aside, 'Sisukord', spyScan(article_el))

// SSG-staatiline hüdreerimine
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameetrid ja ekportid

- Vaikeeksport `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` on fikseeritud kujul `[[id, label, level, el?], ...]` massiiv, mis vastab `spyScan` väljundile ning tagastab `[setSource, setTitle, unmount]`; kui on vaja skaneerida konteinerist, tuleb esmalt kutsuda `spyScan(container)`
- Nimetatud ekport `tocHydrate(root, scroll_view = window, offset = 110)`: võtab üle staatiliselt renderdatud `.Menu.Toc` sõlmed ja seob neile kerimiseesiletõstmise, tagastades lahtiseopimise funktsiooni
