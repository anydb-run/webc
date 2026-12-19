# Barre de navigation transparente flottante, épinglée en haut

Barre de navigation transparente, sans bordure, à fentes bilatérales, partageant les jetons de disposition `Lg` `--w-max` et `--pad-x` pour s'aligner horizontalement avec le contenu inférieur ; se replie automatiquement lors du défilement vers le bas du conteneur et réapparaît à flot lors du défilement vers le haut ; exporte `[onNav, navEmit]` basé sur `rx.hook(true)` pour la synchronisation de page entière avec des états externes tels que `--nav-top`.

## Points clés d'intégration

`dom` sert à contenir la navigation, tandis que `scroll_view` est le conteneur qui effectue réellement le défilement. Attachez respectivement les contenus gauche et droit aux deux nœuds retournés. L'optionnel `onState(hidden, floated)` reçoit les états d'affichage/masquage et de survol. Lors de la désinstallation de la page, nettoyez séparément les sous-composants, les abonnements externes et la navigation.

## Exemple d'utilisation

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paramètres et exports

- Export par défaut `Nav(dom, scroll_view, onState)` : monte les fentes gauche et droite et l'écouteur d'affichage/masquage lié au défilement, renvoie `[left, right, unmount]`
- Exports nommés `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)` : lie des nœuds de navigation existants et partage les notifications d'état d'affichage/masquage
