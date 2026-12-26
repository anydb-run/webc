# Artikli sisukorra navigatsioon

Rekkomponendi parempoolsel poolel hõljuv sisukord, mis ühendab `Menu` ja `scrollSpy` ning toetab artikli konteinerist `id`-ga pealkirjade automaatset skaneerimist, kerimisega sünkroniseeritud esiletõstmist ja SSG-staatilise sisukorra otse hüdreerimist.

## Integreerimise põhipunktid

Esmalt ühenda põhitekst ja seejärel edasta `spyScan(article)` tulemus sisukorrale. Artikli vahetamisel kutsu välja `init(title, src)`; komponent asendab vana kerimiskuulaja. Kohandatud kerimiskonteineri kasutamisel edasta sama konteiner sisukorrale. Eemaldamisel kutsu välja `unmount()`.

## Kasutusnäide

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-i automaatne skaneerimine ja renderdamine
const [init, unmount] = Toc(aside)
init('Sisukord', spyScan(article_el))

// SSG-staatiline hüdreerimine
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameetrid ja ekportid

- `Toc(dom, scroll_view = window, offset = 110)` tagastab `[init, unmount]`.
- `init(title, src)` uuendab sünkroonselt pealkirja ja sisukorda. `src` on massiiv kujul `[[id, label, level, el?], ...]`, mis vastab `spyScan` väljundile.
- Nimetatud ekport `tocHydrate(root, scroll_view = window, offset = 110)`: võtab üle staatiliselt renderdatud `.Menu.Toc` sõlmed ja seob neile kerimiseesiletõstmise, tagastades lahtiseopimise funktsiooni
