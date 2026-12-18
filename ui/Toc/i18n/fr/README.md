# Navigation par le plan du sommaire de l’article

Composant de sommaire flottant à droite basé sur la combinaison de `Menu` et `scrollSpy`, prenant en charge l’analyse automatique des titres avec `id` depuis le conteneur de l’article, la mise en surbrillance synchronisée au défilement, ainsi que l’hydratation directe d’un sommaire statique en SSG.

## Exemple d’utilisation

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Rendu avec analyse automatique en CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Sommaire', spyScan(article_el))

// Hydratation statique en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramètres et exports

- Exportation par défaut de `Toc(dom, title, src, scroll_view = window, offset = 110)` : `src` est une matrice fixe de la forme `[[id, label, level, el?], ...]`, conforme à la sortie de `spyScan`, et renvoie `[setSource, setTitle, unmount]` ; pour un balayage depuis un conteneur, il faut d'abord appeler `spyScan(container)`
- Export nommé `tocHydrate(root, scroll_view = window, offset = 110)` : prend en charge les nœuds `.Menu.Toc` rendus statiquement et lie la mise en surbrillance au défilement, puis renvoie une fonction de désinstallation
