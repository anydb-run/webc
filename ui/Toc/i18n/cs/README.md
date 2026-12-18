# Navigace v obsahu článku

Komponenta plovoucího obsahu na pravé straně založená na kombinaci `Menu` a `scrollSpy`. Automaticky skenuje nadpisy s atributem `id` v kontejneru článku, synchronizuje zvýraznění při posouvání a umožňuje přímou hydrataci statického obsahu při SSG.

## Příklad použití

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatické skenování a vykreslení při CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Obsah', spyScan(article_el))

// Hydratace statického obsahu při SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametry a exporty

- Výchozí export `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` je pevně definován jako pole `[[id, label, level, el?], ...]`, které odpovídá výstupu `spyScan`, a vrací `[setSource, setTitle, unmount]`; při skenování z kontejneru je nejprve nutné zavolat `spyScan(container)`
- Názevovaný export `tocHydrate(root, scroll_view = window, offset = 110)`: Přebírá staticky vykreslené uzly `.Menu.Toc`, naváže zvýraznění při posouvání a vrací funkci pro odinstalaci.
