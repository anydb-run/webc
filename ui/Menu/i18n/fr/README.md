# Menu de navigation latéral matiné à fixation au plafond

Panneau de navigation supérieur et latéral en verre liquide sans couture (sans ombre externe), qui se réduit ou s'affiche de manière fluide en synchronisation avec la barre de navigation supérieure via `var(--nav-top, 68px)`, tout en définissant sa position et en limitant la hauteur de la zone visible. Il intègre une ligne de séparation pour les titres, une indentation multiniveau (`.L3`) ainsi qu'une barre d'indication bleue sur la gauche pour l'état actif. Compatible avec le rendu dynamique CSR et l'hydratation progressive SSG.

## Exemple d'utilisation

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentation',
  [
    ['Prise en main rapide', '#start', true],
    ['Structure du répertoire', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Rendu statique avec hydratation progressive du DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramètres et exportations

- Exportation par défaut `Menu(dom, title, item_li, onPick)` : les éléments sont définis sous la forme `[label, href, active, level]` ; renvoie `{ setItems, setActive, setTitle, unmount }`
- Exportation nommée `menuHydrate(root, onPick)` : prend directement en charge le nœud `.Menu` pré-rendu ; renvoie `[setActive, unmount]`
