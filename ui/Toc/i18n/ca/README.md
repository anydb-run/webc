# Navegació per l'índex d'esquema de l'article

Component flotant lateral d'esquema basat en la combinació de `Menu` i `scrollSpy`, que permet escanejar automàticament els títols amb `id` des del contenidor de l'article, destacar-los amb sincronització del desplaçament i hidratar directament el catàleg estàtic en SSG.

## Punts clau d'integració

Primer munta el cos principal i, a continuació, passa el resultat de `spyScan(article)` al directori. En canviar d'article, crida `init(title, src)` perquè el component substitueixi l'escolta de desplaçament antiga. Si utilitzes un contenidor de desplaçament personalitzat, passa el mateix contenidor al directori. En desmuntar, crida `unmount()`.

## Exemple d'ús

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderització i escaneig automàtics en CSR
const [init, unmount] = Toc(aside)
init('Directori', spyScan(article_el))

// Hidratació estàtica en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paràmetres i exportacions

- `Toc(dom, scroll_view = window, offset = 110)` retorna `[init, unmount]`.
- `init(title, src)` actualitza de manera síncrona el títol i el directori. `src` és una matriu `[[id, label, level, el?], ...]` coincident amb la sortida de `spyScan`.
- Exportació anomenada `tocHydrate(root, scroll_view = window, offset = 110)`: pren el control del node `.Menu.Toc` renderitzat estàticament i hi vincula el destacat per desplaçament; retorna la funció de desmuntatge
