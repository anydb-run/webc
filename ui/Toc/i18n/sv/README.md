# Navigering i artikelns innehållsförteckning

En flytande innehållsförteckning i högerkanten som kombinerar `Menu` och `scrollSpy`. Den kan automatiskt skanna rubriker med `id` i artikelns behållare, synkronisera markeringar vid skrollning och hydrera en statisk innehållsförteckning direkt vid SSG.

## Exempel på användning

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Automatisk skanning och rendering med CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Förteckning', article_el)

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar och export

- Standardexporten `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` accepterar antingen ett behållarelement eller `[[label, id, level], ...]` och returnerar `[setSource, setTitle, unmount]`
- Namngiven export `tocHydrate(root, scroll_view = window, offset = 110)`: tar över statiskt renderade `.Menu.Toc`-noder och binder skrollningsmarkeringar, returnerar en avmonteringsfunktion
