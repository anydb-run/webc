# Artikli sisukorra navigatsioon

Rekkomponendi parempoolsel poolel hõljuv sisukord, mis ühendab `Menu` ja `scrollSpy` ning toetab artikli konteinerist `id`-ga pealkirjade automaatset skaneerimist, kerimisega sünkroniseeritud esiletõstmist ja SSG-staatilise sisukorra otse hüdreerimist.

## Kasutusnäide

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// CSR-i automaatne skaneerimine ja renderdamine
const [setSource, setTitle, unmount] = Toc(aside, 'Sisukord', article_el)

// SSG-staatiline hüdreerimine
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parameetrid ja ekportid

- Vaikimisi ekport `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` toetab konteinerielementi või `[[label, id, level], ...]` ning tagastab `[setSource, setTitle, unmount]`
- Nimetatud ekport `tocHydrate(root, scroll_view = window, offset = 110)`: võtab üle staatiliselt renderdatud `.Menu.Toc` sõlmed ja seob neile kerimiseesiletõstmise, tagastades lahtiseopimise funktsiooni
