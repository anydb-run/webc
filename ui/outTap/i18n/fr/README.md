# Écouteur de clic à l'extérieur

Écoute les événements de clic de la page ; déclenche le rappel lorsque la cible du clic n'est pas à l'intérieur du nœud racine spécifié. Applicable aux surcouches et à la fermeture des menus déroulants.

## Points clés d'intégration

Transmettez le nœud racine à protéger et `fn(event)`. Les clics sur le nœud racine et ses descendants sont ignorés. Lorsque la couche contextuelle se ferme, appelez la fonction de désabonnement retournée ; lors de sa réouverture, rétablissez la liaison pour éviter qu'une couche déjà masquée ne continue de répondre aux clics.

## Exemple d'utilisation

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Paramètres et valeur de retour

- `root` : nœud de conteneur de référence ; les clics à l'intérieur ne déclenchent pas le rappel
- `fn(event)` : fonction de rappel déclenchée lors d'un clic dans la zone externe
- Retourne une fonction de nettoyage servant à retirer l'écouteur de clic global
