# Masquer en faisant défiler vers le bas, afficher en faisant défiler vers le haut

# Écoute la direction de défilement du conteneur et déclenche, avec un seuil de débounce, la réduction ou l'affichage de la barre de navigation ou de la barre d'outils flottante.

## Exemple d'utilisation

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Paramètres et valeurs de retour

- # `scroll_view` : élément conteneur dont le défilement est écouté
- # `onChange(hide)` : rappel de changement d'état ; `true` est transmis pour masquer lors du défilement vers le bas, `false` pour afficher lors du défilement vers le haut
- # `offset = 48` : seuil de sécurité supérieur ; l'élément reste toujours affiché si la distance de défilement ne dépasse pas cette valeur
- # `delta = 6` : seuil de pas pour le débounce ; filtre les micro-mouvements afin d'éviter les clignotements fréquents
- # renvoie la fonction de nettoyage `unmount()`, utilisée pour désactiver l'écoute du défilement
