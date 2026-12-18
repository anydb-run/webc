# Navigering i artikelns innehållsförteckning

En flytande innehållsförteckning i högerkanten som kombinerar `Menu` och `scrollSpy`. Den kan automatiskt skanna rubriker med `id` i artikelns behållare, synkronisera markeringar vid skrollning och hydrera en statisk innehållsförteckning direkt vid SSG.

## Exempel på användning

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk skanning och rendering med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Innehållsförteckning', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar och export

- Standardexport `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` är alltid en `[[id, label, level, el?], ...]`-array, matchar `spyScan`-utmatningen, returnerar `[setSource, setTitle, unmount]`; om skanning från en behållare krävs, anropa först `spyScan(container)`
- Namngiven export `tocHydrate(root, scroll_view = window, offset = 110)`: tar över statiskt renderade `.Menu.Toc`-noder och binder skrollningsmarkeringar, returnerar en avmonteringsfunktion
