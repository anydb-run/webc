# Navegació per l'índex d'esquema de l'article

Component flotant lateral d'esquema basat en la combinació de `Menu` i `scrollSpy`, que permet escanejar automàticament els títols amb `id` des del contenidor de l'article, destacar-los amb sincronització del desplaçament i hidratar directament el catàleg estàtic en SSG.

## Exemple d'ús

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Renderització i escaneig automàtics en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Índex', article_el)

// Hidratació estàtica en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paràmetres i exportacions

- Exportació per defecte `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` admet un element contenidor o `[[label, id, level], ...]`, i retorna `[setSource, setTitle, unmount]`
- Exportació anomenada `tocHydrate(root, scroll_view = window, offset = 110)`: pren el control del node `.Menu.Toc` renderitzat estàticament i hi vincula el destacat per desplaçament; retorna la funció de desmuntatge
