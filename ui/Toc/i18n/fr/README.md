# Navigation par le plan du sommaire de l’article

Composant de sommaire flottant à droite basé sur la combinaison de `Menu` et `scrollSpy`, prenant en charge l’analyse automatique des titres avec `id` depuis le conteneur de l’article, la mise en surbrillance synchronisée au défilement, ainsi que l’hydratation directe d’un sommaire statique en SSG.

## Points clés d'intégration

Montez d'abord le corps du texte, puis transmettez le résultat de `spyScan(article)` au sommaire. Après avoir changé d'article, appelez `init(title, src)` ; le composant remplace alors l'ancien écouteur de défilement. Si vous utilisez un conteneur de défilement personnalisé, transmettez ce même conteneur au sommaire. Lors du démontage, appelez `unmount()`.

## Exemple d’utilisation

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Rendu avec analyse automatique en CSR
const [init, unmount] = Toc(aside)
init('Sommaire', spyScan(article_el))

// Hydratation statique en SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Paramètres et exports

- `Toc(dom, scroll_view = window, offset = 110)` renvoie `[init, unmount]`.
- `init(title, src)` met à jour synchroniquement le titre et le sommaire. `src` est un tableau de la forme `[[id, label, level, el?], ...]`, identique à la sortie de `spyScan`.
- Export nommé `tocHydrate(root, scroll_view = window, offset = 110)` : prend en charge les nœuds `.Menu.Toc` rendus statiquement et lie la mise en surbrillance au défilement, puis renvoie une fonction de désinstallation
