# Navigimi në përmbajtjen e artikullit

Përbërës strukturës lundruese në anën e djathtë, i bazuar në kombinimin e `Menu` me `scrollSpy`, që mbështet skanimin automatik të titujve me `id` nga kontejneri i artikullit, veçimin dinamik gjatë rrëshqitjes dhe hidratimin e drejtpërdrejtë të përmbajtjes statike në SSG.

## Pikat kyçe të integrimit

Së pari montoni tekstin kryesor, pastaj përcillni rezultatin e `spyScan(article)` te katalogu. Pas ndërrimit të artikullit thirrni `init(title, src)`; komponenti do të zëvendësojë monitorin e vjetër të lëvizjes. Kur përdorni një enë lëvizjeje të personalizuar, përcillni të njëjtën enë te katalogu. Gjatë çmontimit thirrni `unmount()`.

## Shembull përdorimi

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderim automatik me CSR
const [init, unmount] = Toc(aside)
init('Katalogu', spyScan(article_el))

// Hidratim statik me SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrat dhe eksportet

- `Toc(dom, scroll_view = window, offset = 110)` kthen `[init, unmount]`.
- `init(title, src)` përditëson në mënyrë sinkrone titullin dhe katalogun. `src` është një grup `[[id, label, level, el?], ...]`, i njëjtë me daljen e `spyScan`.
- Eksporti me emër `tocHydrate(root, scroll_view = window, offset = 110)`: merr nën kontroll nyjet `.Menu.Toc` të renderuara statikisht dhe i lidh me veçimin gjatë rrëshqitjes; kthen funksionin e çinstalimit
