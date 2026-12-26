# Menu de navigation latéral matiné à fixation au plafond

Panneau de navigation supérieur et latéral en verre liquide sans couture (sans ombre externe), qui se réduit ou s'affiche de manière fluide en synchronisation avec la barre de navigation supérieure via `var(--nav-top, 68px)`, tout en définissant sa position et en limitant la hauteur de la zone visible. Il intègre une ligne de séparation pour les titres, une indentation multiniveau (`.L3`) ainsi qu'une barre d'indication bleue sur la gauche pour l'état actif. Compatible avec le rendu dynamique CSR et l'hydratation progressive SSG.

## Points clés d'intégration

Il suffit de transmettre une liste `[label, href, active, level]` pour conserver le comportement natif des liens. Pour une navigation interne, transmettez `onPick(href, index, label)` ; l'élément sélectionné est mis à jour en priorité. Un menu statique existant peut être lié directement via `menuHydrate`. À la désinstallation, appelez la fonction de nettoyage correspondante.

## Exemple d'utilisation

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Document', [
  ['Prise en main rapide', '#start', true],
  ['Structure du répertoire', '#tree', false, 3]
])

// Rendu statique avec hydratation progressive du DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paramètres et exportations

- `Menu(dom, onPick = null, cls = '')` monte la barre latérale et retourne `{ root, init, setActive, unmount }`. `cls` est ajouté à la classe de l'élément racine.
- `init(title, item_li)` met à jour de manière synchronisée le titre et la liste de liens. Chaque élément est de la forme `[label, href, active?, level?]`. Si `level` est supérieur à 2, des classes d'indentation telles que `.L3` sont utilisées ; en cas d'omission, l'élément est traité comme un élément de premier niveau. Si le titre est une chaîne vide, la barre de titre est masquée.
- `setActive(indexOrHref)` met à jour l'élément courant en fonction de l'index (à partir de zéro) ou de l'adresse du lien, puis fait défiler la page pour le rendre visible.
- Une fois `onPick(href, index, label)` transmis, avant le clic sur un lien, l'élément courant est mis à jour, la navigation native est bloquée et le rappel est appelé ; après son retour, c'est l'application qui décide de la navigation.
- Export nommé `menuHydrate(root, onPick = null)` : prend en charge directement les nœuds `.Menu` pré-rendus et retourne `[setActive, unmount]`. Si le nœud ne contient pas `.MenuList`, des fonctions no-op sont retournées.
