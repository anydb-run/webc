# Navigering i artikelns innehållsförteckning

En flytande innehållsförteckning i högerkanten som kombinerar `Menu` och `scrollSpy`. Den kan automatiskt skanna rubriker med `id` i artikelns behållare, synkronisera markeringar vid skrollning och hydrera en statisk innehållsförteckning direkt vid SSG.

## Viktiga punkter för anslutning

Montera först brödtexten och skicka sedan resultatet från `spyScan(article)` till innehållsförteckningen. När du byter artikel, anropa `init(title, src)` så kommer komponenten att ersätta den gamla rullningsavlyssningen. Om du använder en anpassad rullningsbehållare, skicka samma behållare till innehållsförteckningen. Vid avmontering, anropa `unmount()`.

## Exempel på användning

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Automatisk skanning och rendering med CSR
const [init, unmount] = Toc(aside)
init('Innehållsförteckning', spyScan(article_el))

// Statisk hydrering med SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Parametrar och export

- `Toc(dom, scroll_view = window, offset = 110)` returnerar `[init, unmount]`.
- `init(title, src)` uppdaterar synkront titeln och innehållsförteckningen. `src` är en array i formatet `[[id, label, level, el?], ...]` och matchar utdatan från `spyScan`.
- Namngiven export `tocHydrate(root, scroll_view = window, offset = 110)`: tar över statiskt renderade `.Menu.Toc`-noder och binder skrollningsmarkeringar, returnerar en avmonteringsfunktion
