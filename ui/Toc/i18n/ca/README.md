# Navegació per l'índex d'esquema de l'article

Component flotant lateral d'esquema basat en la combinació de `Menu` i `scrollSpy`, que permet escanejar automàticament els títols amb `id` des del contenidor de l'article, destacar-los amb sincronització del desplaçament i hidratar directament el catàleg estàtic en SSG.

## Exemple d'ús

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Renderització i escaneig automàtics en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Índex', spyScan(article_el))

// Hidratació estàtica en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paràmetres i exportacions

- Per defecte, s'exporta `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` és fixat com a matriu `[[id, label, level, el?], ...]`, coherent amb la sortida de `spyScan`, i retorna `[setSource, setTitle, unmount]`; si cal escanejar des d'un contenidor, primer cal cridar `spyScan(container)`
- Exportació anomenada `tocHydrate(root, scroll_view = window, offset = 110)`: pren el control del node `.Menu.Toc` renderitzat estàticament i hi vincula el destacat per desplaçament; retorna la funció de desmuntatge
