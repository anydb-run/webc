# Navigimi në përmbajtjen e artikullit

Përbërës strukturës lundruese në anën e djathtë, i bazuar në kombinimin e `Menu` me `scrollSpy`, që mbështet skanimin automatik të titujve me `id` nga kontejneri i artikullit, veçimin dinamik gjatë rrëshqitjes dhe hidratimin e drejtpërdrejtë të përmbajtjes statike në SSG.

## Shembull përdorimi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Renderim automatik me CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Përmbajtja', article_el)

// Hidratim statik me SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrat dhe eksportet

- Eksporti parazgjedhur `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` pranonë element kontejneri ose `[[label, id, level], ...]`, kthen `[setSource, setTitle, unmount]`
- Eksporti me emër `tocHydrate(root, scroll_view = window, offset = 110)`: merr nën kontroll nyjet `.Menu.Toc` të renderuara statikisht dhe i lidh me veçimin gjatë rrëshqitjes; kthen funksionin e çinstalimit
