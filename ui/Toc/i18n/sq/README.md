# Navigimi në përmbajtjen e artikullit

Përbërës strukturës lundruese në anën e djathtë, i bazuar në kombinimin e `Menu` me `scrollSpy`, që mbështet skanimin automatik të titujve me `id` nga kontejneri i artikullit, veçimin dinamik gjatë rrëshqitjes dhe hidratimin e drejtpërdrejtë të përmbajtjes statike në SSG.

## Shembull përdorimi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderim automatik me CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Përmbajtja', spyScan(article_el))

// Hidratim statik me SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrat dhe eksportet

- Eksporti parazgjedhës `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` është fiksuar si një listë `[[id, label, level, el?], ...]`, e njëjtë me daljen e `spyScan`, kthen `[setSource, setTitle, unmount]`; kur kërkohet skanimi nga një enë, fillimisht duhet thirrur `spyScan(container)`
- Eksporti me emër `tocHydrate(root, scroll_view = window, offset = 110)`: merr nën kontroll nyjet `.Menu.Toc` të renderuara statikisht dhe i lidh me veçimin gjatë rrëshqitjes; kthen funksionin e çinstalimit
